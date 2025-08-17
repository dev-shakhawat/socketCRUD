const mongoose = require('mongoose');


const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://crud:QnL9AqJnEjf9DZZl@cluster0.mn2y2.mongodb.net/crud?retryWrites=true&w=majority&appName=Cluster0");
        console.log('MongoDB Connected...');
    } catch (err) {
        console.error(err.message);
        process.exit(1);
    }
}

module.exports = connectDB