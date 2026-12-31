const { db, save, id } = require('./db');

const lower = s => String(s || '').toLowerCase();

module.exports = {
  findByEmail: email => email ? db.users.find(u => u.email && lower(u.email) === lower(email)) : undefined,
  findByPhone: phone => phone ? db.users.find(u => u.phone && u.phone === phone) : undefined,
  findByUsername: name => name ? db.users.find(u => u.username && lower(u.username) === lower(name)) : undefined,
  // Login identifier can be email, mobile number or username.
  findByLogin(value) {
    if (!value) return undefined;
    return db.users.find(u =>
      (u.email && lower(u.email) === lower(value)) ||
      (u.phone && u.phone === value) ||
      (u.username && lower(u.username) === lower(value)));
  },
  all: () => db.users,
  findById: userId => db.users.find(u => u.id === userId),
  create(data) {
    const user = { id: id(), ...data };
    db.users.push(user);
    save();
    return user;
  },
  update(user, data) {
    Object.assign(user, data);
    save();
    return user;
  }
};