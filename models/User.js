const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true 
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    age: {
        type: Number,
        required: true,
        min: 1,
    },
    resetToken: {
        type: String,
        default: null
    },
    userRoles: {
        type: String,
        enum: ['ADMIN', 'CREATOR', 'PARTICIPANT'],
        required: true,
        default: 'PARTICIPANT'
    }, 
    profilePicture: {
        type: String,
        default: null
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Virtual for full name (if needed)
userSchema.virtual('fullName').get(function() {
    return this.name;
});

userSchema.methods.getUserDTO = function() {
    return {
        id: this._id,
        name: this.name,
        username: this.username,
        phone: this.phone,
        age: this.age,
        userRoles: this.userRoles,
        profilePicture: this.profilePicture
    };
};


module.exports = mongoose.model('User', userSchema);