const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const connect = await mongoose.connect("mongodb+srv://ankuraniladarsh_db_user:Rg7nonGPVv9hNw9A@cluster0.51b9dfp.mongodb.net/post-management")
        console.log(`MongoDB Connected: ${connect.connection.host}`)
    
    } catch (error) {
        console.log(error.message);
    }
}
module.exports = connectDB;