const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { readData, writeData, findById, updateById, deleteById } = require('../utils/fileDb');
const { authenticate, isAdmin, optionalAuth } = require('../middleware/auth');
const { calculateROI, calculateAcquisitionCost } = require('../utils/roiCalculator');

const router = express.Router();

/**
 * @route   GET /api/properties
 * @desc    Get all properties with filtering, sorting, pagination
 * @access  Public
 */
router.get('/', optionalAuth, (req, res) => {
    try {
        let properties = readData('properties.json');

        // Filtering
        const { type, district, minPrice, maxPrice, status, featured, search } = req.query;

        if (type && type !== 'all') {
            properties = properties.filter(p => p.type === type);
        }

        if (district && district !== 'all') {
            properties = properties.filter(p => p.district === district);
        }

        if (minPrice) {
            properties = properties.filter(p => p.price >= parseInt(minPrice));
        }

        if (maxPrice) {
            properties = properties.filter(p => p.price <= parseInt(maxPrice));
        }

        if (status) {
            properties = properties.filter(p => p.status === status);
        }

        if (featured === 'true') {
            properties = properties.filter(p => p.featured === true);
        }

        if (search) {
            const searchLower = search.toLowerCase();
            properties = properties.filter(p =>
                p.title.toLowerCase().includes(searchLower) ||
                p.location.toLowerCase().includes(searchLower) ||
                p.type.toLowerCase().includes(searchLower) ||
                p.description?.toLowerCase().includes(searchLower)
            );
        }

        // Sorting
        const { sortBy = 'featured', order = 'desc' } = req.query;

        properties.sort((a, b) => {
            let comparison = 0;

            switch (sortBy) {
                case 'price':
                    comparison = a.price - b.price;
                    break;
                case 'area':
                    comparison = a.area - b.area;
                    break;
                case 'roi':
                    comparison = (a.roi?.yearlyReturn || 0) - (b.roi?.yearlyReturn || 0);
                    break;
                case 'date':
                    comparison = new Date(a.createdAt) - new Date(b.createdAt);
                    break;
                case 'featured':
                default:
                    comparison = (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
            }

            return order === 'desc' ? -comparison : comparison;
        });

        // Pagination
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 12;
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;

        const paginatedProperties = properties.slice(startIndex, endIndex);

        res.json({
            success: true,
            count: properties.length,
            page,
            pages: Math.ceil(properties.length / limit),
            properties: paginatedProperties
        });

    } catch (error) {
        console.error('Get properties error:', error);
        res.status(500).json({
            error: 'Server Error',
            message: 'Failed to fetch properties'
        });
    }
});

/**
 * @route   GET /api/properties/stats
 * @desc    Get property statistics
 * @access  Public
 */
router.get('/stats', (req, res) => {
    try {
        const properties = readData('properties.json');

        const stats = {
            total: properties.length,
            byType: {},
            byDistrict: {},
            totalValue: 0,
            averagePrice: 0,
            averageROI: 0
        };

        let roiCount = 0;
        let roiSum = 0;

        properties.forEach(p => {
            // Count by type
            stats.byType[p.type] = (stats.byType[p.type] || 0) + 1;

            // Count by district
            stats.byDistrict[p.district] = (stats.byDistrict[p.district] || 0) + 1;

            // Sum prices
            if (p.priceType === 'sale') {
                stats.totalValue += p.price;
            }

            // Sum ROI
            if (p.roi?.yearlyReturn) {
                roiSum += p.roi.yearlyReturn;
                roiCount++;
            }
        });

        stats.averagePrice = stats.total > 0 ? Math.round(stats.totalValue / stats.total) : 0;
        stats.averageROI = roiCount > 0 ? (roiSum / roiCount).toFixed(2) : 0;

        res.json({
            success: true,
            stats
        });

    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({
            error: 'Server Error',
            message: 'Failed to fetch statistics'
        });
    }
});

/**
 * @route   GET /api/properties/:id
 * @desc    Get single property by ID
 * @access  Public
 */
router.get('/:id', optionalAuth, (req, res) => {
    try {
        const property = findById('properties.json', req.params.id);

        if (!property) {
            return res.status(404).json({
                error: 'Not Found',
                message: 'Property not found'
            });
        }

        res.json({
            success: true,
            property
        });

    } catch (error) {
        console.error('Get property error:', error);
        res.status(500).json({
            error: 'Server Error',
            message: 'Failed to fetch property'
        });
    }
});

/**
 * @route   POST /api/properties/:id/roi
 * @desc    Calculate ROI for a property
 * @access  Public
 */
router.post('/:id/roi', (req, res) => {
    try {
        const property = findById('properties.json', req.params.id);

        if (!property) {
            return res.status(404).json({
                error: 'Not Found',
                message: 'Property not found'
            });
        }

        const { monthlyRent, monthlyExpenses } = req.body;

        const roi = calculateROI({
            purchasePrice: property.price,
            monthlyRent: monthlyRent || property.roi?.expectedRent || 0,
            monthlyExpenses: monthlyExpenses || 0
        });

        const acquisitionCost = calculateAcquisitionCost(property.price);

        res.json({
            success: true,
            propertyId: property.id,
            propertyTitle: property.title,
            roi,
            acquisitionCost
        });

    } catch (error) {
        console.error('Calculate ROI error:', error);
        res.status(500).json({
            error: 'Server Error',
            message: error.message || 'Failed to calculate ROI'
        });
    }
});

/**
 * @route   POST /api/properties
 * @desc    Create a new property
 * @access  Admin
 */
router.post('/', authenticate, isAdmin, (req, res) => {
    try {
        const {
            title, type, location, district, price, priceType,
            area, landArea, description, features, logistics,
            zoning, roi, coordinates, yearBuilt, floors, featured
        } = req.body;

        // Validation
        if (!title || !type || !location || !price) {
            return res.status(400).json({
                error: 'Validation Error',
                message: 'Title, type, location, and price are required'
            });
        }

        const properties = readData('properties.json');

        const newProperty = {
            id: uuidv4(),
            title,
            type,
            location,
            district: district || 'Other',
            price: parseInt(price),
            priceType: priceType || 'sale',
            area: parseInt(area) || 0,
            landArea: landArea ? parseInt(landArea) : null,
            description: description || '',
            features: features || [],
            logistics: logistics || { roadWidth: 0, containerAccess: false, heavyVehicleAccess: false },
            zoning: zoning || 'Commercial',
            roi: roi || { expectedRent: 0, occupancyRate: 0, yearlyReturn: 0 },
            images: [],
            coordinates: coordinates || [6.9271, 79.8612], // Default: Colombo
            yearBuilt: yearBuilt || new Date().getFullYear(),
            floors: floors || 1,
            status: 'available',
            featured: featured || false,
            createdBy: req.user.id,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        properties.push(newProperty);
        writeData('properties.json', properties);

        res.status(201).json({
            success: true,
            message: 'Property created successfully',
            property: newProperty
        });

    } catch (error) {
        console.error('Create property error:', error);
        res.status(500).json({
            error: 'Server Error',
            message: 'Failed to create property'
        });
    }
});

/**
 * @route   PUT /api/properties/:id
 * @desc    Update a property
 * @access  Admin
 */
router.put('/:id', authenticate, isAdmin, (req, res) => {
    try {
        const property = findById('properties.json', req.params.id);

        if (!property) {
            return res.status(404).json({
                error: 'Not Found',
                message: 'Property not found'
            });
        }

        const updatedProperty = updateById('properties.json', req.params.id, {
            ...req.body,
            updatedBy: req.user.id
        });

        res.json({
            success: true,
            message: 'Property updated successfully',
            property: updatedProperty
        });

    } catch (error) {
        console.error('Update property error:', error);
        res.status(500).json({
            error: 'Server Error',
            message: 'Failed to update property'
        });
    }
});

/**
 * @route   DELETE /api/properties/:id
 * @desc    Delete a property
 * @access  Admin
 */
router.delete('/:id', authenticate, isAdmin, (req, res) => {
    try {
        const deleted = deleteById('properties.json', req.params.id);

        if (!deleted) {
            return res.status(404).json({
                error: 'Not Found',
                message: 'Property not found'
            });
        }

        res.json({
            success: true,
            message: 'Property deleted successfully'
        });

    } catch (error) {
        console.error('Delete property error:', error);
        res.status(500).json({
            error: 'Server Error',
            message: 'Failed to delete property'
        });
    }
});

module.exports = router;
