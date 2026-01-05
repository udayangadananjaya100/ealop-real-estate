const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { readData, writeData } = require('../utils/fileDb');
const { authenticate, isAdmin } = require('../middleware/auth');

const router = express.Router();

/**
 * @route   POST /api/contact
 * @desc    Submit a contact form inquiry
 * @access  Public
 */
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, subject, propertyType, message, propertyId } = req.body;

        // Validation
        if (!name || !email || !message) {
            return res.status(400).json({
                error: 'Validation Error',
                message: 'Name, email, and message are required'
            });
        }

        // Simple email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                error: 'Validation Error',
                message: 'Please provide a valid email address'
            });
        }

        const inquiries = readData('inquiries.json');

        const newInquiry = {
            id: uuidv4(),
            name,
            email: email.toLowerCase(),
            phone: phone || null,
            subject: subject || 'General Inquiry',
            propertyType: propertyType || null,
            propertyId: propertyId || null,
            message,
            status: 'new', // new, read, replied, closed
            priority: 'normal', // low, normal, high
            notes: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        inquiries.push(newInquiry);
        writeData('inquiries.json', inquiries);

        // In production, you would send email notification here
        console.log('📧 New inquiry received:', {
            from: name,
            email: email,
            subject: subject
        });

        res.status(201).json({
            success: true,
            message: 'Thank you for your inquiry! We will get back to you within 24 hours.',
            inquiryId: newInquiry.id
        });

    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({
            error: 'Server Error',
            message: 'Failed to submit inquiry. Please try again.'
        });
    }
});

/**
 * @route   GET /api/contact
 * @desc    Get all inquiries (Admin only)
 * @access  Admin
 */
router.get('/', authenticate, isAdmin, (req, res) => {
    try {
        let inquiries = readData('inquiries.json');

        // Filter by status
        const { status, priority, search } = req.query;

        if (status) {
            inquiries = inquiries.filter(i => i.status === status);
        }

        if (priority) {
            inquiries = inquiries.filter(i => i.priority === priority);
        }

        if (search) {
            const searchLower = search.toLowerCase();
            inquiries = inquiries.filter(i =>
                i.name.toLowerCase().includes(searchLower) ||
                i.email.toLowerCase().includes(searchLower) ||
                i.subject?.toLowerCase().includes(searchLower) ||
                i.message.toLowerCase().includes(searchLower)
            );
        }

        // Sort by date (newest first)
        inquiries.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        // Stats
        const allInquiries = readData('inquiries.json');
        const stats = {
            total: allInquiries.length,
            new: allInquiries.filter(i => i.status === 'new').length,
            read: allInquiries.filter(i => i.status === 'read').length,
            replied: allInquiries.filter(i => i.status === 'replied').length,
            closed: allInquiries.filter(i => i.status === 'closed').length
        };

        res.json({
            success: true,
            count: inquiries.length,
            stats,
            inquiries
        });

    } catch (error) {
        console.error('Get inquiries error:', error);
        res.status(500).json({
            error: 'Server Error',
            message: 'Failed to fetch inquiries'
        });
    }
});

/**
 * @route   GET /api/contact/:id
 * @desc    Get single inquiry
 * @access  Admin
 */
router.get('/:id', authenticate, isAdmin, (req, res) => {
    try {
        const inquiries = readData('inquiries.json');
        const inquiry = inquiries.find(i => i.id === req.params.id);

        if (!inquiry) {
            return res.status(404).json({
                error: 'Not Found',
                message: 'Inquiry not found'
            });
        }

        res.json({
            success: true,
            inquiry
        });

    } catch (error) {
        console.error('Get inquiry error:', error);
        res.status(500).json({
            error: 'Server Error',
            message: 'Failed to fetch inquiry'
        });
    }
});

/**
 * @route   PUT /api/contact/:id
 * @desc    Update inquiry status
 * @access  Admin
 */
router.put('/:id', authenticate, isAdmin, (req, res) => {
    try {
        const inquiries = readData('inquiries.json');
        const index = inquiries.findIndex(i => i.id === req.params.id);

        if (index === -1) {
            return res.status(404).json({
                error: 'Not Found',
                message: 'Inquiry not found'
            });
        }

        const { status, priority, note } = req.body;

        if (status) inquiries[index].status = status;
        if (priority) inquiries[index].priority = priority;

        if (note) {
            inquiries[index].notes.push({
                text: note,
                addedBy: req.user.id,
                addedAt: new Date().toISOString()
            });
        }

        inquiries[index].updatedAt = new Date().toISOString();
        inquiries[index].updatedBy = req.user.id;

        writeData('inquiries.json', inquiries);

        res.json({
            success: true,
            message: 'Inquiry updated successfully',
            inquiry: inquiries[index]
        });

    } catch (error) {
        console.error('Update inquiry error:', error);
        res.status(500).json({
            error: 'Server Error',
            message: 'Failed to update inquiry'
        });
    }
});

/**
 * @route   DELETE /api/contact/:id
 * @desc    Delete an inquiry
 * @access  Admin
 */
router.delete('/:id', authenticate, isAdmin, (req, res) => {
    try {
        const inquiries = readData('inquiries.json');
        const filteredInquiries = inquiries.filter(i => i.id !== req.params.id);

        if (filteredInquiries.length === inquiries.length) {
            return res.status(404).json({
                error: 'Not Found',
                message: 'Inquiry not found'
            });
        }

        writeData('inquiries.json', filteredInquiries);

        res.json({
            success: true,
            message: 'Inquiry deleted successfully'
        });

    } catch (error) {
        console.error('Delete inquiry error:', error);
        res.status(500).json({
            error: 'Server Error',
            message: 'Failed to delete inquiry'
        });
    }
});

module.exports = router;
