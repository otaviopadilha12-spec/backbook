const fs = require('fs');
const path = require('path');
const express = require('express');
const session = require('express-session');

const routes = require('./routes');
const User = require('./models/User');
const { icon } = require('./utils/icons');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: 'backbook-secret-2026',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 }
}));

app.locals.icon = icon;

app.use((req, res, next) => {
  const user = req.session.userId ? User.findById(req.session.userId) : null;
  res.locals.currentUser = user;
  res.locals.path = req.path;
  next();
});

app.use(routes);

app.use((req, res) => {
  res.status(404).render('404', { title: '404 • Backbook' });
});

app.use((err, req, res, next) => {
  console.error('ERRO:', err);
  res.status(500).send('Erro interno: ' + err.message);
});

const server = app.listen(PORT, () => {
  console.log('\n  Backbook rodando em http://localhost:' + PORT + '\n');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error('\nPorta ' + PORT + ' ocupada. Rode: PORT=4000 npm start\n');
  } else {
    console.error('\n' + err.message + '\n');
  }
  process.exit(1);
});