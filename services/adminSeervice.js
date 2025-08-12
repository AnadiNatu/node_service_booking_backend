const Ads = require('../models/Ads');
const User = require('../models/User');
const Reservation = require('../models/Reservation');
const Review = require('../models/Review');

class AdminService {

    static async getAllAds() {
        try {
            const ads = await Ads.find().populate('user', 'name');
            return ads.map(ad => ad.getAdsDto());
        } catch (error) {
            throw new Error('Failed to fetch all ads: ' + error.message);
        }
    }

    static async getAllReservations() {
        try {
            const reservations = await Reservation.find()
                .populate('user', 'name')
                .populate('ad', 'serviceName');

            return reservations.map(reservation => reservation.getReservationDto());
        } catch (error) {
            throw new Error('Failed to fetch all reservations: ' + error.message);
        }
    }

    static async getAllReviews() {
        try {
            const reviews = await Review.find()
                .populate('user', 'name')
                .populate('ad', 'serviceName');

            return reviews.map(review => review.getReviewDTO());
        } catch (error) {
            throw new Error('Failed to fetch all reviews: ' + error.message);
        }
    }

    static async searchByName(name) {
        try {
            const ads = await Ads.find({
                serviceName: { $regex: new RegExp(name, 'i') }
            }).populate('user', 'name');

            return ads.map(ad => ad.getAdsDto());
        } catch (error) {
            throw new Error('Failed to search ads by name: ' + error.message);
        }
    }

    static async getAllAdBookings(companyId) {
        try {
            const reservations = await Reservation.find({ company: companyId })
                .populate('user', 'name')
                .populate('ad', 'serviceName');

            return reservations.map(reservation => reservation.getReservationDto());
        } catch (error) {
            throw new Error('Failed to fetch company bookings: ' + error.message);
        }
    }

    static async getAllUsers() {
        try {
            const users = await User.find().select('-password');
            return users;
        } catch (error) {
            throw new Error('Failed to fetch all users: ' + error.message);
        }
    }

    static async deleteUser(userId) {
        try {
            const user = await User.findById(userId);
            if (!user) {
                return false;
            }

            await User.findByIdAndDelete(userId);
            return true;
        } catch (error) {
            console.error('Delete user error:', error);
            return false;
        }
    }

    static async deleteAd(adId) {
        try {
            const ad = await Ads.findById(adId);
            if (!ad) {
                return false;
            }

            await Ads.findByIdAndDelete(adId);
            return true;
        } catch (error) {
            console.error('Delete ad error:', error);
            return false;
        }
    }
}

module.exports = AdminService;