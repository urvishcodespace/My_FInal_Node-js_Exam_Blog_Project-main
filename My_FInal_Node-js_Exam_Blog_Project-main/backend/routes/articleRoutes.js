const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');
const { isLoggedIn } = require('../middlewares/authMiddleware');

const commentController = require('../controllers/commentController');

router.get('/', articleController.getAllArticles);
router.get('/my', isLoggedIn, articleController.getMyArticles);
router.get('/new', isLoggedIn, articleController.getArticleForm);
router.post('/new', isLoggedIn, articleController.postArticle);
router.get('/edit/:id', isLoggedIn, articleController.getEditArticle);
router.post('/edit/:id', isLoggedIn, articleController.postUpdateArticle);
router.post('/delete/:id', isLoggedIn, articleController.deleteArticle);
router.get('/:id', articleController.getArticleById);
router.post('/comment', isLoggedIn, commentController.postComment);

module.exports = router;
