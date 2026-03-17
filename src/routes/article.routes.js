const router = require('express').Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');

const {
  createArticle,
  getArticles
} = require('../controllers/article.controller');

router.post('/', auth, role('admin'), createArticle);

router.get('/', auth, role('standard'), getArticles);

module.exports = router;