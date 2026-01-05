/**
 * ROI Calculator Utility
 * Calculates investment metrics for commercial properties
 */

/**
 * Calculate basic ROI metrics
 * @param {Object} params - Investment parameters
 * @returns {Object} - Calculated metrics
 */
function calculateROI(params) {
    const {
        purchasePrice,
        monthlyRent,
        monthlyExpenses = 0,
        taxRate = 0.15,
        appreciationRate = 0.05
    } = params;

    // Validate inputs
    if (!purchasePrice || purchasePrice <= 0) {
        throw new Error('Purchase price must be greater than 0');
    }

    // Calculate annual figures
    const annualGrossRent = monthlyRent * 12;
    const annualExpenses = monthlyExpenses * 12;
    const annualNetRent = annualGrossRent - annualExpenses;
    const annualTax = annualNetRent * taxRate;
    const annualNetIncome = annualNetRent - annualTax;

    // Calculate ROI metrics
    const grossYield = (annualGrossRent / purchasePrice) * 100;
    const netYield = (annualNetIncome / purchasePrice) * 100;
    const paybackPeriod = purchasePrice / annualNetIncome;
    const cashOnCashReturn = (annualNetIncome / purchasePrice) * 100;

    // 5-year projection
    const projections = [];
    let propertyValue = purchasePrice;
    let cumulativeIncome = 0;

    for (let year = 1; year <= 5; year++) {
        propertyValue = propertyValue * (1 + appreciationRate);
        cumulativeIncome += annualNetIncome;

        projections.push({
            year,
            propertyValue: Math.round(propertyValue),
            annualIncome: Math.round(annualNetIncome),
            cumulativeIncome: Math.round(cumulativeIncome),
            totalReturn: Math.round(propertyValue - purchasePrice + cumulativeIncome),
            roiPercent: ((propertyValue - purchasePrice + cumulativeIncome) / purchasePrice * 100).toFixed(2)
        });
    }

    return {
        summary: {
            purchasePrice,
            monthlyRent,
            annualGrossRent: Math.round(annualGrossRent),
            annualNetIncome: Math.round(annualNetIncome),
            grossYield: grossYield.toFixed(2),
            netYield: netYield.toFixed(2),
            paybackYears: paybackPeriod.toFixed(1),
            cashOnCashReturn: cashOnCashReturn.toFixed(2)
        },
        projections,
        analysis: {
            rating: getRating(netYield),
            recommendation: getRecommendation(netYield, paybackPeriod)
        }
    };
}

/**
 * Get investment rating based on net yield
 */
function getRating(netYield) {
    if (netYield >= 8) return { score: 'Excellent', stars: 5, color: '#10b981' };
    if (netYield >= 6) return { score: 'Good', stars: 4, color: '#22c55e' };
    if (netYield >= 4) return { score: 'Average', stars: 3, color: '#f59e0b' };
    if (netYield >= 2) return { score: 'Below Average', stars: 2, color: '#f97316' };
    return { score: 'Poor', stars: 1, color: '#ef4444' };
}

/**
 * Get investment recommendation
 */
function getRecommendation(netYield, paybackPeriod) {
    if (netYield >= 6 && paybackPeriod <= 15) {
        return 'Strong Buy - Excellent returns with reasonable payback period';
    }
    if (netYield >= 4 && paybackPeriod <= 20) {
        return 'Buy - Good investment with stable returns';
    }
    if (netYield >= 2) {
        return 'Hold - Consider if property appreciation is expected';
    }
    return 'Review - Low returns, evaluate other factors carefully';
}

/**
 * Calculate Total Acquisition Cost (Sri Lanka specific)
 * @param {number} propertyPrice - Base property price
 * @returns {Object} - Breakdown of all costs
 */
function calculateAcquisitionCost(propertyPrice) {
    // Sri Lankan property transaction costs
    const stampDuty = propertyPrice * 0.04; // 4% stamp duty
    const registrationFee = propertyPrice * 0.01; // ~1% registration
    const legalFees = Math.min(propertyPrice * 0.02, 500000); // 2% capped at 500K
    const valuationFee = 50000; // Flat fee
    const notaryFees = propertyPrice * 0.005; // 0.5%

    const totalCosts = stampDuty + registrationFee + legalFees + valuationFee + notaryFees;
    const totalAcquisition = propertyPrice + totalCosts;

    return {
        propertyPrice,
        breakdown: {
            stampDuty: Math.round(stampDuty),
            registrationFee: Math.round(registrationFee),
            legalFees: Math.round(legalFees),
            valuationFee,
            notaryFees: Math.round(notaryFees)
        },
        totalAdditionalCosts: Math.round(totalCosts),
        totalAcquisitionCost: Math.round(totalAcquisition),
        percentageOfPrice: ((totalCosts / propertyPrice) * 100).toFixed(2)
    };
}

module.exports = {
    calculateROI,
    calculateAcquisitionCost
};
