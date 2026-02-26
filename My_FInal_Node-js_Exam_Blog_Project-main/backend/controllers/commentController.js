const Comment = require('../models/Comment');

exports.postComment = async (req, res) => {
    try {
        const { content, articleId } = req.body;
        const comment = new Comment({
            content,
            author: req.user._id,
            article: articleId
        });
        await comment.save();
        res.redirect(`/articles/${articleId}`);
    } catch (error) {
        res.status(500).send('Error posting comment');
    }
};
