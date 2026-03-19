// // models/complaint.js
// const mongoose = require('mongoose');

// const complaintSchema = new mongoose.Schema({

//     // who submitted
//     user: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref:  'User',         // links to User model
//         required: true
//     },

//     userName: {
//         type: String,
//         required: true
//     },

//     // complaint details
//     title: {
//         type:     String,
//         required: true,
//         trim:     true
//     },

//     category: {
//         type:     String,
//         enum:     ['Technical', 'Billing', 'Service', 'Other'],
//         required: true
//     },

//     description: {
//         type:      String,
//         required:  true,
//         trim:      true,
//         minlength: 10
//     },

//     // status
//     status: {
//         type:    String,
//         enum:    ['Pending', 'In Progress', 'Resolved'],
//         default: 'Pending'
//     },

//     createdAt: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model('Complaint', complaintSchema);

// models/complaint.js
const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref:  'User',
        required: true
    },

    userName: {
        type: String,
        required: true
    },

    title: {
        type:     String,
        required: true,
        trim:     true
    },

    category: {
        type:     String,
        enum:     ['Technical', 'Billing', 'Service', 'Other'],
        required: true
    },

    description: {
        type:      String,
        required:  true,
        trim:      true,
        minlength: 10
    },

    status: {
        type:    String,
        enum:    ['Pending', 'In Progress', 'Resolved'],
        default: 'Pending'
    },

    // ✅ Manager reply
    reply: {
        text:      { type: String, default: '' },
        repliedBy: { type: String, default: '' },
        repliedAt: { type: Date }
    },

    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Complaint', complaintSchema);