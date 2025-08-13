const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/adminController');
const { authenticateToken } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/roleMiddleware');

// All admin routes require authentication and admin role
router.use(authenticateToken);
router.use(requireAdmin);

// Admin-only routes
router.get('/ads/all', AdminController.getAllAds);
router.get('/reservations/all', AdminController.getAllReservations);
router.get('/reviews/all', AdminController.getAllReviews);
router.get('/ads/search/:name', AdminController.searchByName);
router.get('/reservation/:companyId', AdminController.getAllAdBookings);
router.get('/users/all', AdminController.getAllUsers);
router.delete('/user/:userId', AdminController.deleteUser);
router.delete('/ad/:adId', AdminController.deleteAd);

module.exports = router;