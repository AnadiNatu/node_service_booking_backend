const CompanyService = require('../services/companyService');

class CompanyController {

    static async postAd(req, res) {
        try {
            const { userId } = req.params;
            
            // Verify user can only create ads for themselves or admin can create for anyone
            if (req.user.id !== userId && req.user.userRoles !== 'ADMIN') {
                return res.status(403).json({ message: 'Access denied' });
            }

            const { serviceName, description, price } = req.body;
            
            const adsData = {
                serviceName,
                description,
                price
            };

            const success = await CompanyService.postAd(userId, adsData);
            
            if (success) {
                return res.status(200).json({ message: 'Ad posted successfully' });
            } else {
                return res.status(404).json({ message: 'User not found' });
            }
        } catch (error) {
            console.error('Post ad error:', error);
            return res.status(500).json({
                message: 'Failed to post ad',
                error: error.message
            });
        }
    }

    static async getAllAdsByUserId(req, res) {
        try {
            const { userId } = req.params;
            
            // Verify user can only access their own ads or admin can access any
            if (req.user.id !== userId && req.user.userRoles !== 'ADMIN') {
                return res.status(403).json({ message: 'Access denied' });
            }

            const ads = await CompanyService.getAllAds(userId);
            return res.status(200).json(ads);
        } catch (error) {
            console.error('Get user ads error:', error);
            return res.status(500).json({
                message: 'Failed to fetch user ads',
                error: error.message
            });
        }
    }

    static async getAdById(req, res) {
        try {
            const { adId } = req.params;
            const ad = await CompanyService.getAdById(adId);
            
            if (ad) {
                return res.status(200).json(ad);
            } else {
                return res.status(404).json({ message: 'Ad not found' });
            }
        } catch (error) {
            console.error('Get ad by ID error:', error);
            return res.status(500).json({
                message: 'Failed to fetch ad',
                error: error.message
            });
        }
    }

    static async updateAd(req, res) {
        try {
            const { adId } = req.params;
            const { serviceName, description, price } = req.body;

            const adsData = {
                serviceName,
                description,
                price
            };

            const success = await CompanyService.updateAd(adId, adsData);
            
            if (success) {
                return res.status(200).json({ message: 'Ad updated successfully' });
            } else {
                return res.status(404).json({ message: 'Ad not found' });
            }
        } catch (error) {
            console.error('Update ad error:', error);
            return res.status(500).json({
                message: 'Failed to update ad',
                error: error.message
            });
        }
    }

    static async deleteAd(req, res) {
        try {
            const { adId } = req.params;
            const success = await CompanyService.deleteAd(adId);
            
            if (success) {
                return res.status(200).json({ message: 'Ad deleted successfully' });
            } else {
                return res.status(404).json({ message: 'Ad not found' });
            }
        } catch (error) {
            console.error('Delete ad error:', error);
            return res.status(500).json({
                message: 'Failed to delete ad',
                error: error.message
            });
        }
    }

    static async getAllAdBookings(req, res) {
        try {
            const { companyId } = req.params;
            
            // Verify user can only access their own bookings or admin can access any
            if (req.user.id !== companyId && req.user.userRoles !== 'ADMIN') {
                return res.status(403).json({ message: 'Access denied' });
            }

            const bookings = await CompanyService.getAllAdBookings(companyId);
            return res.status(200).json(bookings);
        } catch (error) {
            console.error('Get company bookings error:', error);
            return res.status(500).json({
                message: 'Failed to fetch company bookings',
                error: error.message
            });
        }
    }

    static async changeBookingStatus(req, res) {
        try {
            const { bookingId, status } = req.params;
            const success = await CompanyService.changeBookingStatus(bookingId, status);
            
            if (success) {
                return res.status(200).json({ 
                    message: `Booking status changed to ${status}` 
                });
            } else {
                return res.status(404).json({ message: 'Booking not found' });
            }
        } catch (error) {
            console.error('Change booking status error:', error);
            return res.status(500).json({
                message: 'Failed to change booking status',
                error: error.message
            });
        }
    }

    static async getMyAds(req, res) {
        try {
            const userId = req.user.id;
            const ads = await CompanyService.getAllAds(userId);
            return res.status(200).json(ads);
        } catch (error) {
            console.error('Get my ads error:', error);
            return res.status(500).json({
                message: 'Failed to fetch your ads',
                error: error.message
            });
        }
    }

    static async getMyBookings(req, res) {
        try {
            const companyId = req.user.id;
            const bookings = await CompanyService.getAllAdBookings(companyId);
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

module.exports = CompanyController;