const Post = require('../models/Post');
const User = require('../models/User');

exports.index = (req, res) => {
  const me = req.session.userId;
  const posts = Post.feedFor(me);
  const suggestions = User.all()
    .filter(u => u.id !== me && !u.followers.includes(me))
    .slice(0, 4)
    .map(u => User.public(u, me));
  const stories = User.all().filter(u => u.id !== me);
  res.render('feed', { title: 'Backbook', posts, suggestions, stories });
};

exports.explore = (req, res) => {
  const posts = Post.all({ viewerId: req.session.userId });
  res.render('explore', { title: 'Explorar • Backbook', posts });
};

exports.search = (req, res) => {
  const q = (req.query.q || '').toString();
  const term = q.toLowerCase().trim();
  const posts = Post.search(q, req.session.userId);
  const users = term ? User.all()
    .filter(u => u.username.toLowerCase().includes(term) || u.name.toLowerCase().includes(term))
    .map(u => User.public(u, req.session.userId)) : [];
  res.render('search', { title: 'Buscar • Backbook', q, posts, users });
};

exports.notifications = (req, res) => {
  const notifications = [
    { id: 1, username: 'ana.dev', text: 'curtiu sua publicação.', timeAgo: '2 h', icon: 'heart' },
    { id: 2, username: 'lucas.ph', text: 'começou a seguir você.', timeAgo: '5 h', icon: 'user' },
    { id: 3, username: 'marina.arts', text: 'comentou: "Bem-vindo!"', timeAgo: '7 h', icon: 'comment' },
    { id: 4, username: 'dev.julia', text: 'curtiu seu comentário.', timeAgo: '1 d', icon: 'heart' }
  ];
  res.render('notifications', { title: 'Notificações • Backbook', notifications });
};