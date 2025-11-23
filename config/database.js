// config/database.js
require('dotenv').config();

module.exports = {
    url: process.env.MONGO_URI,
    options: {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    }
};
