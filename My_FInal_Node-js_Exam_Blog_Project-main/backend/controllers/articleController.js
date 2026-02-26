const Article = require('../models/Article');
const User = require('../models/User');

exports.getAllArticles = async (req, res) => {
    try {
        const articles = await Article.find().populate('author', 'username').sort({ createdAt: -1 });
        res.render('articleList', { articles });
    } catch (error) {
        res.status(500).send('Error fetching articles');
    }
};

exports.getArticleById = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id).populate('author', 'username');
        if (!article) return res.status(404).send('Article not found');

        const Comment = require('../models/Comment');
        const comments = await Comment.find({ article: article._id }).populate('author', 'username').sort({ createdAt: -1 });

        res.render('articleDetail', { article, comments });
    } catch (error) {
        res.status(500).send('Error fetching article details');
    }
};

exports.getMyArticles = async (req, res) => {
    try {
        const articles = await Article.find({ author: req.user._id }).populate('author', 'username').sort({ createdAt: -1 });
        res.render('myArticles', { articles });
    } catch (error) {
        res.status(500).send('Error fetching your articles');
    }
};

exports.getArticleForm = (req, res) => {
    res.render('articleForm', { article: null });
};

exports.postArticle = async (req, res) => {
    try {
        const { title, content, tags, category, imageUrl } = req.body;
        const article = new Article({
            title,
            content,
            tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
            category,
            imageUrl: imageUrl || undefined,
            author: req.user._id
        });
        await article.save();

        // Update user's articles array
        await User.findByIdAndUpdate(req.user._id, { $push: { articles: article._id } });

        res.redirect('/articles');
    } catch (error) {
        res.status(500).send('Error saving article');
    }
};

exports.getEditArticle = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);
        if (!article) return res.status(404).send('Article not found');

        // Allow if user is owner OR user is admin
        if (article.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).send('Unauthorized');
        }
        res.render('articleForm', { article });
    } catch (error) {
        res.status(500).send('Error fetching article');
    }
};

exports.postUpdateArticle = async (req, res) => {
    try {
        const { title, content, tags, category, imageUrl } = req.body;
        const article = await Article.findById(req.params.id);
        if (!article) return res.status(404).send('Article not found');

        // Allow if user is owner OR user is admin
        if (article.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).send('Unauthorized');
        }

        article.title = title;
        article.content = content;
        article.tags = tags ? tags.split(',').map(tag => tag.trim()) : [];
        article.category = category;
        if (imageUrl) article.imageUrl = imageUrl;

        await article.save();
        res.redirect('/articles/my');
    } catch (error) {
        res.status(500).send('Error updating article');
    }
};

exports.deleteArticle = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);
        if (!article) return res.status(404).send('Article not found');

        // Allow if user is owner OR user is admin
        if (article.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).send('Unauthorized');
        }

        const authorId = article.author;
        await Article.findByIdAndDelete(req.params.id);
        await User.findByIdAndUpdate(authorId, { $pull: { articles: req.params.id } });
        res.redirect('/articles/my');
    } catch (error) {
        res.status(500).send('Error deleting article');
    }
};
