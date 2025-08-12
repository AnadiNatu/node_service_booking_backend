const User = require('../models/User');

const findByUsername = async (username) => {
    return await User.findOne({ username: { $regex: new RegExp(username, 'i') } });
};

const findUsersByNameContaining = async (name) => {
    return await User.find({
        name: { $regex: new RegExp(name, 'i') }
    });
};

const findUserByRole = async (role) => {
    return await User.find({ userRoles: role });
};

const findUserByNameAndRole = async (name, role) => {
    return await User.find({
        $and: [
            { name: { $regex: new RegExp(name, 'i') } },
            { userRoles: role }
        ]
    });
};

const findById = async (id) => {
    return await User.findById(id);
};

const createUser = async (userData) => {
    const user = new User(userData);
    return await user.save();
};

const updateUser = async (id, updateData) => {
    return await User.findByIdAndUpdate(id, updateData, { new: true });
};

const deleteUser = async (id) => {
    return await User.findByIdAndDelete(id);
};

const findAll = async () => {
    return await User.find().select('-password');
};

const findByUsernameExact = async (username) => {
    return await User.findOne({ username: username.toLowerCase() });
};

module.exports = {
    findByUsername,
    findUserByNameAndRole,
    findUserByRole,
    findUsersByNameContaining,
    findById,
    createUser,
    updateUser,
    deleteUser,
    findAll,
    findByUsernameExact
};