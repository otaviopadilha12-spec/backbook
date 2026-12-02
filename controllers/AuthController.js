const User = require('../models/User');

exports.showLogin = (req, res) => {
  if (req.session.userId) return res.redirect('/');
  res.render('login', { title: 'Entrar • Backbook', error: null, username: '' });
};

exports.login = (req, res) => {
  const { username = '', password = '' } = req.body;
  const user = User.findByCredentials(username.trim(), password);
  if (!user) {
    return res.status(401).render('login', {
      title: 'Entrar • Backbook',
      error: 'Usuário ou senha incorretos.',
      username
    });
  }
  req.session.userId = user.id;
  res.redirect('/');
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
};