const mongoose = require('mongoose');

const ReservationStatus = {
    PENDING: 'PENDING',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED'
};

const ReviewStatus = {
    TRUE: 'TRUE',
    FALSE: 'FALSE'
};

const reservationSchema = new mongoose.Schema({
    reservationStatus: {
        type: String,
        enum: Object.values(ReservationStatus),
        default: ReservationStatus.PENDING,
        required: true
    },
    reviewStatus: {
        type: String,
        enum: Object.values(ReviewStatus),
        default: ReviewStatus.FALSE,
        required: true
    },
    bookDate: {
        type: Date,
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    ad: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Ads',
        required: true
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Method to get DTO
reservationSchema.methods.getReservationDto = function() {
    return {
        id: this._id,
        serviceName: this.populated('ad') ? this.ad.serviceName : undefined,
        bookDate: this.bookDate,
        reservationStatus: this.reservationStatus,
        reviewStatus: this.reviewStatus,
        adId: this.ad,
        companyId: this.company,
        userId: this.user,
        userName: this.populated('user') ? this.user.name : undefined
    };
};

module.exports = mongoose.model('Reservation', reservationSchema);
module.exports.ReservationStatus = ReservationStatus;
module.exports.ReviewStatus = ReviewStatus;