const express = require('express');
const router = express.Router();
const ClientController = require('../controllers/clientController');
const { authenticateToken } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

// Public routes - accessible to all authenticated users
router.get('/ads', authenticateToken, ClientController.getAllAds);
router.get('/search/:name', authenticateToken, ClientController.searchByServiceName);
router.get('/ad/:adId', authenticateToken, ClientController.getAdDetailsByAdId);

// Protected routes - only for PARTICIPANT or ADMIN
router.post('/book-service', 
    authenticateToken, 
    requireRole(['CLIENT', 'ADMIN']), 
    ClientController.bookService
);

router.get('/my-bookings', 
    authenticateToken, 
    requireRole(['CLIENT', 'ADMIN']), 
    ClientController.getMyBookings
);

router.get('/my-booking/:userId', 
    authenticateToken, 
    ClientController.getAllBookingByUserId
);

router.post('/review', 
    authenticateToken, 
    requireRole(['CLIENT', 'ADMIN']), 
    ClientController.giveReview
);

module.exports = router;