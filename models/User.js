const db = require('./db');

class User {
  static all() { return db.users; }
  static findById(id) { return db.users.find(u => u.id === id) || null; }
  static findByUsername(username) {
    if (!username) return null;
    return db.users.find(u => u.username.toLowerCase() === String(username).toLowerCase()) || null;
  }
  static findByCredentials(username, password) {
    const user = User.findByUsername(username);
    if (!user || !user.password) return null;
    return user.password === password ? user : null;
  }
  static public(user, viewerId) {
    return {
      id: user.id, username: user.username, name: user.name,
      avatar: user.avatar, bio: user.bio,
      followers: user.followers.length, following: user.following.length,
      posts: db.posts.filter(p => p.userId === user.id).length,
      isFollowing: viewerId ? user.followers.includes(viewerId) : false,
      isMe: viewerId === user.id
    };
  }
  static toggleFollow(targetId, viewerId) {
    const target = User.findById(targetId);
    const viewer = User.findById(viewerId);
    if (!target || !viewer || target.id === viewer.id) return null;
    const i = target.followers.indexOf(viewerId);
    if (i === -1) {
      target.followers.push(viewerId);
      if (!viewer.following.includes(targetId)) viewer.following.push(targetId);
    } else {
      target.followers.splice(i, 1);
      const j = viewer.following.indexOf(targetId);
      if (j > -1) viewer.following.splice(j, 1);
    }
    return target;
  }
  static update(id, { name, bio, avatar }) {
    const user = User.findById(id);
    if (!user) return null;
    if (typeof name === 'string' && name.trim()) user.name = name.trim();
    if (typeof bio === 'string') user.bio = bio.trim();
    if (typeof avatar === 'string' && avatar.trim()) user.avatar = avatar.trim();
    return user;
  }
}

module.exports = User;