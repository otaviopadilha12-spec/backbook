const Post = require('../models/Post');

const wantsJson = req => req.get('X-Requested-With') === 'fetch';

exports.showCreate = (req, res) => {
  res.render('create', { title: 'Criar • Backbook' });
};

exports.create = (req, res) => {
  const image = (req.body.image || '').trim();
  const caption = (req.body.caption || '').trim();
  if (!image) return res.redirect('/create');
  Post.create({ userId: req.session.userId, image, caption });
  res.redirect('/');
};

exports.show = (req, res) => {
  const post = Post.byId(req.params.id, req.session.userId);
  if (!post) return res.status(404).render('404', { title: '404 • Backbook' });
  res.render('post', { title: 'Publicação • Backbook', post });
};

exports.toggleLike = (req, res) => {
  const post = Post.toggleLike(req.params.id, req.session.userId);
  if (!post) return res.status(404).json({ error: 'não encontrado' });
  const payload = { liked: post.likes.includes(req.session.userId), count: post.likes.length };
  if (wantsJson(req)) return res.json(payload);
  res.redirect(req.get('Referer') || '/');
};

exports.toggleSave = (req, res) => {
  const post = Post.toggleSave(req.params.id, req.session.userId);
  if (!post) return res.status(404).json({ error: 'não encontrado' });
  if (wantsJson(req)) return res.json({ saved: post.savedBy.includes(req.session.userId) });
  res.redirect(req.get('Referer') || '/');
};

exports.comment = (req, res) => {
  const text = (req.body.text || '').trim();
  if (!text) return res.status(400).json({ error: 'vazio' });
  const comment = Post.addComment(req.params.id, req.session.userId, text);
  if (!comment) return res.status(404).json({ error: 'não encontrado' });
  if (wantsJson(req)) return res.json(comment);
  res.redirect(req.get('Referer') || '/');
};

exports.remove = (req, res) => {
  Post.remove(req.params.id, req.session.userId);
  res.redirect(req.get('Referer') || '/');
};