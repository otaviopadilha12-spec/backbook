const express = require('express');
const router = express.Router();

const AuthController = require('../controllers/AuthController');
const FeedController = require('../controllers/FeedController');
const PostController = require('../controllers/PostController');
const ProfileController = require('../controllers/ProfileController');
const requireAuth = require('../middlewares/requireAuth');

router.get('/login', AuthController.showLogin);
router.post('/login', AuthController.login);
router.post('/logout', AuthController.logout);

router.use(requireAuth);

router.get('/', FeedController.index);
router.get('/explore', FeedController.explore);
router.get('/search', FeedController.search);
router.get('/notifications', FeedController.notifications);

router.get('/create', PostController.showCreate);
router.post('/posts', PostController.create);
router.get('/posts/:id', PostController.show);
router.post('/posts/:id/like', PostController.toggleLike);
router.post('/posts/:id/save', PostController.toggleSave);
router.post('/posts/:id/comments', PostController.comment);
router.post('/posts/:id/delete', PostController.remove);

router.get('/profile/edit', ProfileController.showEdit);
router.post('/profile/edit', ProfileController.update);
router.get('/profile/:username', ProfileController.show);
router.post('/users/:id/follow', ProfileController.toggleFollow);

module.exports = router;