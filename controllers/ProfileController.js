const User = require('../models/User');
const Post = require('../models/Post');

exports.show = (req, res) => {
  const user = User.findByUsername(req.params.username);
  if (!user) return res.status(404).render('404', { title: '404 • Backbook' });
  const profile = User.public(user, req.session.userId);
  const posts = Post.byUser(user.id, req.session.userId);
  res.render('profile', { title: user.username + ' • Backbook', profile, posts });
};

exports.showEdit = (req, res) => {
  const me = User.findById(req.session.userId);
  res.render('edit-profile', {
    title: 'Editar • Backbook',
    profile: User.public(me, req.session.userId)
  });
};

exports.update = (req, res) => {
  const { name, bio, avatar } = req.body;
  User.update(req.session.userId, { name, bio, avatar });
  res.redirect('/profile/' + User.findById(req.session.userId).username);
};

exports.toggleFollow = (req, res) => {
  User.toggleFollow(req.params.id, req.session.userId);
  res.redirect(req.get('Referer') || '/');
};