const express = require('express');
const router = express.Router();
const CompanyController = require('../controllers/companyController');
const { authenticateToken } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

// Protected routes - only for CREATOR or ADMIN
router.post('/ad/:userId', 
    authenticateToken, 
    requireRole(['COMPANY', 'ADMIN']), 
    CompanyController.postAd
);

router.get('/ads/:userId', 
    authenticateToken, 
    requireRole(['COMPANY', 'ADMIN']), 
    CompanyController.getAllAdsByUserId
);

router.get('/my-ads', 
    authenticateToken, 
    requireRole(['COMPANY', 'ADMIN']), 
    CompanyController.getMyAds
);

router.get('/ad/:adId', 
    authenticateToken, 
    requireRole(['COMPANY', 'ADMIN']), 
    CompanyController.getAdById
);

router.put('/ad/:adId', 
    authenticateToken, 
    requireRole(['COMPANY', 'ADMIN']), 
    CompanyController.updateAd
);

router.delete('/ad/:adId', 
    authenticateToken, 
    requireRole(['COMPANY', 'ADMIN']), 
    CompanyController.deleteAd
);

router.get('/bookings/:companyId', 
    authenticateToken, 
    requireRole(['COMPANY', 'ADMIN']), 
    CompanyController.getAllAdBookings
);

router.get('/my-bookings', 
    authenticateToken, 
    requireRole(['COMPANY', 'ADMIN']), 
    CompanyController.getMyBookings
);

router.put('/booking/:bookingId/:status', 
    authenticateToken, 
    requireRole(['COMPANY', 'ADMIN']), 
    CompanyController.changeBookingStatus
);

module.exports = router;