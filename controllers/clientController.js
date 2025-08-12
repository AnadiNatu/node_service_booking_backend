const ClientService = require('../services/clientService');

class ClientController {

    static async getAllAds(req, res) {
        try {
            const ads = await ClientService.getAllAds();
            return res.status(200).json(ads);
        } catch (error) {
            console.error('Get all ads error:', error);
            return res.status(500).json({
                message: 'Failed to fetch ads',
                error: error.message
            });
        }
    }

    static async searchByServiceName(req, res) {
        try {
            const { name } = req.params;
            const ads = await ClientService.searchByName(name);
            return res.status(200).json(ads);
        } catch (error) {
            console.error('Search ads error:', error);
            return res.status(500).json({
                message: 'Failed to search ads',
                error: error.message
            });
        }
    }

    static async bookService(req, res) {
        try {
            const { adId, bookDate } = req.body;
            const userId = req.user.id; // Get from authenticated user

            const reservationData = {
                adId,
                userId,
                bookDate
            };

            const success = await ClientService.bookService(reservationData);
            
            if (success) {
                return res.status(200).json({ message: 'Service booked successfully' });
            } else {
                return res.status(404).json({ message: 'Ad or user not found' });
            }
        } catch (error) {
            console.error('Book service error:', error);
            return res.status(500).json({
                message: 'Failed to book service',
                error: error.message
            });
        }
    }

    static async getAdDetailsByAdId(req, res) {
        try {
            const { adId } = req.params;
            const adDetails = await ClientService.getAdDetailForClient(adId);
            
            if (!adDetails) {
                return res.status(404).json({ message: 'Ad not found' });
            }

            return res.status(200).json(adDetails);
        } catch (error) {
            console.error('Get ad details error:', error);
            return res.status(500).json({
                message: 'Failed to fetch ad details',
                error: error.message
            });
        }
    }

    static async getAllBookingByUserId(req, res) {
        try {
            const { userId } = req.params;
            
            // Verify user can only access their own bookings or admin can access any
            if (req.user.id !== userId && req.user.userRoles !== 'ADMIN') {
                return res.status(403).json({ message: 'Access denied' });
            }

            const bookings = await ClientService.getAllBookingByUserId(userId);
            return res.status(200).json(bookings);
        } catch (error) {
            console.error('Get user bookings error:', error);
            return res.status(500).json({
                message: 'Failed to fetch user bookings',
                error: error.message
            });
        }
    }

    static async giveReview(req, res) {
        try {
            const { adId, bookId, review, rating } = req.body;
            const userId = req.user.id; // Get from authenticated user

            const reviewData = {
                userId,
                adId,
                bookId,
                review,
                rating
            };

            const success = await ClientService.giveReview(reviewData);
            
            if (success) {
                return res.status(200).json({ message: 'Review submitted successfully' });
            } else {
                return res.status(404).json({ message: 'User or booking not found' });
            }
        } catch (error) {
            console.error('Give review error:', error);
            return res.status(500).json({
                message: 'Failed to submit review',
                error: error.message
            });
        }
    }

    static async getMyBookings(req, res) {
        try {
            const userId = req.user.id;
            const bookings = await ClientService.getAllBookingByUserId(userId);
            return res.status(200).json(bookings);
        } catch (error) {
            console.error('Get my bookings error:', error);
            return res.status(500).json({
                message: 'Failed to fetch your bookings',
                error: error.message
            });
        }
    }
}

module.exports = ClientController;