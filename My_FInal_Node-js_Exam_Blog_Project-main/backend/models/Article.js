const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    tags: [String],
    category: String,
    imageUrl: {
        type: String,
        default: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1000'
    }
}, { timestamps: true });

module.exports = mongoose.model('Article', articleSchema);
