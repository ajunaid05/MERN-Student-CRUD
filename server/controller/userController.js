const userModel = require("../model/userModel.js");

// 1. Create User
const create = async (req, res) => {
    try {
        const newUser = new userModel(req.body);
        const { email } = newUser;

        const userExist = await userModel.findOne({ email });
        if (userExist) {
            return res.status(400).json({ message: "User already exists." });
        }

        const savedData = await newUser.save();
        return res.status(201).json(savedData);

    } catch (error) {
        return res.status(500).json({ errorMessage: error.message });
    }
};

// 2. Get All Users
const getAllUsers = async (req, res) => {
    try {
        const userData = await userModel.find();
        if (!userData || userData.length === 0) {
            return res.status(404).json({ message: "User data not found." });
        }
        return res.status(200).json(userData);
        
    } catch (error) {
        return res.status(500).json({ errorMessage: error.message });
    }
};

// 3. Get User By ID
const getUserbyId = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await userModel.findById(id);
        
        if (!userExist) {
            return res.status(404).json({ message: "User not found." });
        }
        return res.status(200).json(userExist);
        
    } catch (error) {
        return res.status(500).json({ errorMessage: error.message });
    }
};

// 4. Update User (NEW)
const update = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await userModel.findById(id);

        if (!userExist) {
            return res.status(404).json({ message: "User not found." });
        }

        // findByIdAndUpdate(id, data_to_update, {new: true})
        // {new: true} ensures it returns the updated data, not the old data
        const updatedData = await userModel.findByIdAndUpdate(id, req.body, { new: true });
        return res.status(200).json(updatedData);

    } catch (error) {
        return res.status(500).json({ errorMessage: error.message });
    }
};

// 5. Delete User (NEW)
const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await userModel.findById(id);

        if (!userExist) {
            return res.status(404).json({ message: "User not found." });
        }

        await userModel.findByIdAndDelete(id);
        return res.status(200).json({ message: "User deleted successfully." });

    } catch (error) {
        return res.status(500).json({ errorMessage: error.message });
    }
};

// Export ALL functions
module.exports = { create, getAllUsers, getUserbyId, update, deleteUser };