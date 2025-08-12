


const mongoose = require('mongoose');

const adsSchema = new mongoose.Schema({
    serviceName: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual to populate company name
adsSchema.virtual('companyName', {
    ref: 'User',
    localField: 'user',
    foreignField: '_id',
    justOne: true
});

// Method to get DTO
adsSchema.methods.getAdsDto = function() {
    return {
        id: this._id,
        serviceName: this.serviceName,
        description: this.description,
        price: this.price,
        userId: this.user,
        companyName: this.populated('user') ? this.user.name : undefined
    };
};

module.exports = mongoose.model('Ads', adsSchema);