const mongoose = require('mongoose');
const config = require('../config');

let instance = null;
class Database {
    constructor() {
        if (!instance) {
            instance = this;
        }
        return instance;
    }
    async connect() {
        try {
        console.log('Connecting to DB');
        let db = await mongoose.connect(config.CONNECTION_STRING);
        this.mongoConnection = db;
        console.log('DB connected');
        } catch (err) {
            console.error(err);
            process.exit(1);
        }
    }
}

module.exports = Database;