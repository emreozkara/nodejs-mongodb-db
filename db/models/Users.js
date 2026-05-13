const mongoose = require('mongoose');

const schema = mongoose.Schema({
email: String,
password: String,
is_active: Boolean,
firs_name: String,
last_name: String,
phone_number: String,
}, {
timestamps: {
    createdAt: 'created_at',
    updatedAt: 'updated_at'
}
}
);

class Users extends mongoose.Model {

}

Schema.loadClass(Users);
module.exports = mongoose.model('Users', schema);