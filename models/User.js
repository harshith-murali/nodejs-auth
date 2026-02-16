import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const UserSchema = new mongoose.Schema({
    username : {
        type : String,
        required : true,
        unique : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    },
    role : {
        type: String,
        enum : ["User" , "Admin"],
        default : "User"
    }
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);

export default User;