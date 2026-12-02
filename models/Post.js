const db = require('./db');
const { timeAgo } = require('../utils/time');

const byDateDesc = (a, b) => b.createdAt - a.createdAt;

class Post {
  static findById(id) { return db.posts.find(p => p.id === id) || null; }

  static byId(id, viewerId) {
    const post = Post.findById(id);
    return post ? Post.serialize(post, viewerId) : null;
  }

  static all({ viewerId } = {}) {
    return [...db.posts].sort(byDateDesc).map(p => Post.serialize(p, viewerId));
  }

  static byUser(userId, viewerId) {
    return db.posts.filter(p => p.userId === userId).sort(byDateDesc).map(p => Post.serialize(p, viewerId));
  }

  static feedFor(userId) {
    const user = db.users.find(u => u.id === userId);
    const allowed = new Set([userId, ...(user ? user.following : [])]);
    return db.posts.filter(p => allowed.has(p.userId)).sort(byDateDesc).map(p => Post.serialize(p, userId));
  }

  static search(q, viewerId) {
    const term = String(q || '').toLowerCase().trim();
    if (!term) return [];
    return db.posts.filter(p => {
      const author = db.users.find(u => u.id === p.userId);
      return p.caption.toLowerCase().includes(term) ||
        (author && author.username.toLowerCase().includes(term));
    }).sort(byDateDesc).map(p => Post.serialize(p, viewerId));
  }

  static create({ userId, image, caption }) {
    const post = {
      id: db.nextId('p'), userId, image, caption: caption || '',
      likes: [], savedBy: [], comments: [], createdAt: Date.now()
    };
    db.posts.unshift(post);
    return Post.serialize(post, userId);
  }

  static toggleLike(id, userId) {
    const post = Post.findById(id);
    if (!post) return null;
    const i = post.likes.indexOf(userId);
    if (i === -1) post.likes.push(userId);
    else post.likes.splice(i, 1);
    return post;
  }

  static toggleSave(id, userId) {
    const post = Post.findById(id);
    if (!post) return null;
    const i = post.savedBy.indexOf(userId);
    if (i === -1) post.savedBy.push(userId);
    else post.savedBy.splice(i, 1);
    return post;
  }

  static addComment(id, userId, text) {
    const post = Post.findById(id);
    if (!post) return null;
    const comment = { id: db.nextId('c'), userId, text, createdAt: Date.now() };
    post.comments.push(comment);
    const user = db.users.find(u => u.id === userId) || {};
    return { ...comment, username: user.username || 'desconhecido', timeAgo: timeAgo(comment.createdAt) };
  }

  static remove(id, userId) {
    const i = db.posts.findIndex(p => p.id === id && p.userId === userId);
    if (i === -1) return false;
    db.posts.splice(i, 1);
    return true;
  }

  static serialize(post, viewerId) {
    const author = db.users.find(u => u.id === post.userId) || { id: '', username: '?', name: '', avatar: '' };
    return {
      id: post.id, userId: post.userId, image: post.image, caption: post.caption,
      createdAt: post.createdAt, timeAgo: timeAgo(post.createdAt),
      likeCount: post.likes.length,
      likedByMe: post.likes.includes(viewerId),
      savedByMe: post.savedBy.includes(viewerId),
      author: { id: author.id, username: author.username, name: author.name, avatar: author.avatar },
      comments: post.comments.map(c => {
        const u = db.users.find(x => x.id === c.userId) || {};
        return { id: c.id, text: c.text, username: u.username || '?', avatar: u.avatar || '', timeAgo: timeAgo(c.createdAt) };
      })
    };
  }
}

module.exports = Post;