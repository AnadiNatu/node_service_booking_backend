const Ads = require('../models/Ads');
const User = require('../models/User');
const Reservation = require('../models/Reservation');
const { ReservationStatus } = require('../models/Reservation');

class CompanyService {

    static async postAd(userId, adsData) {
        try {
            const user = await User.findById(userId);

            if (!user) {
                return false;
            }

            const ad = new Ads({
                serviceName: adsData.serviceName,
                description: adsData.description,
                price: adsData.price,
                user: userId
            });

            await ad.save();
            return true;
        } catch (error) {
            console.error('Post ad error:', error);
            return false;
        }
    }

    static async getAllAds(userId) {
        try {
            const ads = await Ads.find({ user: userId }).populate('user', 'name');
            return ads.map(ad => ad.getAdsDto());
        } catch (error) {
            throw new Error('Failed to fetch user ads: ' + error.message);
        }
    }

    static async getAdById(adId) {
        try {
            const ad = await Ads.findById(adId).populate('user', 'name');
            return ad ? ad.getAdsDto() : null;
        } catch (error) {
            throw new Error('Failed to fetch ad: ' + error.message);
        }
    }

    static async updateAd(adId, adsData) {
        try {
            const ad = await Ads.findById(adId);

            if (!ad) {
                return false;
            }

            ad.serviceName = adsData.serviceName;
            ad.description = adsData.description;
            ad.price = adsData.price;

            await ad.save();
            return true;
        } catch (error) {
            console.error('Update ad error:', error);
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

    static async changeBookingStatus(bookingId, status) {
        try {
            const reservation = await Reservation.findById(bookingId);

            if (!reservation) {
                return false;
            }

            if (status.toLowerCase() === 'approved') {
                reservation.reservationStatus = ReservationStatus.APPROVED;
            } else if (status.toLowerCase() === 'rejected') {
                reservation.reservationStatus = ReservationStatus.REJECTED;
            } else {
                return false;
            }

            await reservation.save();
            return true;
        } catch (error) {
            console.error('Change booking status error:', error);
            return false;
        }
    }
}

module.exports = CompanyService;