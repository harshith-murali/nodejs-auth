import User from '../models/User.js';

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({ message: "Users fetched successfully", users: users });
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error: error.message });
    }
}

export default getAllUsers;