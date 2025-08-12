const Ads = require('../models/Ads');
const User = require('../models/User');
const Reservation = require('../models/Reservation');
const Review = require('../models/Review');
const { ReservationStatus, ReviewStatus } = require('../models/Reservation');

class ClientService {
    
    static async getAllAds() {
        try {
            const ads = await Ads.find().populate('user', 'name');
            return ads.map(ad => ad.getAdsDto());
        } catch (error) {
            throw new Error('Failed to fetch ads: ' + error.message);
        }
    }

    static async searchByName(name) {
        try {
            const ads = await Ads.find({
                serviceName: { $regex: new RegExp(name, 'i') }
            }).populate('user', 'name');
            
            return ads.map(ad => ad.getAdsDto());
        } catch (error) {
            throw new Error('Failed to search ads: ' + error.message);
        }
    }

    static async bookService(reservationData) {
        try {
            const { adId, userId, bookDate } = reservationData;

            const ad = await Ads.findById(adId);
            const user = await User.findById(userId);

            if (!ad || !user) {
                return false;
            }

            const reservation = new Reservation({
                bookDate: new Date(bookDate),
                reservationStatus: ReservationStatus.PENDING,
                reviewStatus: ReviewStatus.FALSE,
                user: userId,
                company: ad.user,
                ad: adId
            });

            await reservation.save();
            return true;
        } catch (error) {
            console.error('Book service error:', error);
            return false;
        }
    }

    static async getAdDetailForClient(adId) {
        try {
            const ad = await Ads.findById(adId).populate('user', 'name');
            
            if (!ad) {
                return null;
            }

            const reviews = await Review.find({ ad: adId })
                .populate('user', 'name')
                .populate('ad', 'serviceName');

            return {
                adsDto: ad.getAdsDto(),
                reviewDtoList: reviews.map(review => review.getReviewDTO())
            };
        } catch (error) {
            throw new Error('Failed to get ad details: ' + error.message);
        }
    }

    static async getAllBookingByUserId(userId) {
        try {
            const reservations = await Reservation.find({ user: userId })
                .populate('user', 'name')
                .populate('ad', 'serviceName');

            return reservations.map(reservation => reservation.getReservationDto());
        } catch (error) {
            throw new Error('Failed to fetch user bookings: ' + error.message);
        }
    }

    static async giveReview(reviewData) {
        try {
            const { userId, adId, bookId, review, rating } = reviewData;

            const user = await User.findById(userId);
            const reservation = await Reservation.findById(bookId);

            if (!user || !reservation) {
                return false;
            }

            const newReview = new Review({
                reviewDate: new Date(),
                review: review,
                rating: rating,
                user: userId,
                ad: adId
            });

            await newReview.save();

            // Update reservation review status
            reservation.reviewStatus = ReviewStatus.TRUE;
            await reservation.save();

            return true;
        } catch (error) {
            console.error('Give review error:', error);
            return false;
        }
    }
}

module.exports = ClientService;