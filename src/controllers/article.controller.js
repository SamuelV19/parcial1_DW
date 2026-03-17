const Article = require('../models/Article');

exports.createArticle = async (req, res) => {
  const { title, description, price } = req.body;

  const article = new Article({ title, description, price });
  await article.save();

  res.json(article);
};

exports.getArticles = async (req, res) => {
  const articles = await Article.find();
  res.json(articles);
};