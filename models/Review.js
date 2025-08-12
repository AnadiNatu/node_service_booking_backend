const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    reviewDate: {
        type: Date,
        default: Date.now,
        required: true
    },
    review: {
        type: String,
        required: true,
        trim: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    user: {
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
reviewSchema.methods.getReviewDTO = function() {
    return {
        id: this._id,
        review: this.review,
        reviewDate: this.reviewDate,
        rating: this.rating,
        userId: this.user,
        adId: this.ad,
        clientName: this.populated('user') ? this.user.name : undefined,
        serviceName: this.populated('ad') ? this.ad.serviceName : undefined
    };
};

module.exports = mongoose.model('Review', reviewSchema);