// FR-01 Register Account, FR-02 Log In, FR-04 Update Profile.
const bcrypt = require('bcryptjs');
const users = require('../repositories/userRepository');
const { ROLES } = require('../config/constants');
const { today, isDate } = require('./validators');

const STRONG = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
const PASSWORD_MSG = 'Password must be at least 8 characters and include uppercase, lowercase, a number, and a symbol.';

// Checks the contact fields of the chosen sign-up method. Returns { email, phone, errors }.
function checkContact(method, body) {
  const errors = [];
  let email = '', phone = '';
  if (method === 'email') {
    email = (body.email || '').trim().toLowerCase();
    if (!email) errors.push('Email address is required.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address.');
  } else {
    phone = (body.mobile || '').trim();
    if (!phone) errors.push('Mobile number is required.');
    else if (!/^\d{9,11}$/.test(phone)) errors.push('Mobile number must contain 9 to 11 digits only (no dashes or spaces).');
  }
  return { email, phone, errors };
}

function checkUsername(username, selfId) {
  if (!/^[A-Za-z0-9._]{3,20}$/.test(username)) return 'Username must be 3 to 20 characters: letters, numbers, dot or underscore.';
  const other = users.findByUsername(username);
  if (other && other.id !== selfId) return 'This username is already taken.';
  return null;
}

// FR-01: email OR mobile number (separate sign-up), username, strong password, role, date of birth.
function register(body) {
  const errors = [];
  const firstName = (body.firstName || '').trim();
  const surname = (body.surname || '').trim();
  const name = [firstName, surname].filter(Boolean).join(' ');
  const username = (body.username || '').trim();
  const role = body.role || 'player';
  const gender = body.gender;
  const { dobDay, dobMonth, dobYear } = body;
  const dob = (dobYear && dobMonth && dobDay)
    ? `${dobYear}-${String(dobMonth).padStart(2, '0')}-${String(dobDay).padStart(2, '0')}`
    : (body.dob || '').trim();
  const method = body.method === 'email' ? 'email' : 'mobile';

  if (!ROLES[role]) errors.push('Select a role.');
  if (!firstName || !surname) errors.push('First name and surname are required.');
  if (!isDate(dob) || dob > today()) errors.push('Please select a valid date of birth.');
  if (!gender) errors.push('Please select your gender.');
  const uErr = checkUsername(username, null);
  if (uErr) errors.push(uErr);
  const c = checkContact(method, body);
  errors.push(...c.errors);
  if (!STRONG.test(body.password || '')) errors.push(PASSWORD_MSG);
  if (!c.errors.length) {
    if (c.email && users.findByEmail(c.email)) errors.push('This email is already registered.');
    if (c.phone && users.findByPhone(c.phone)) errors.push('This mobile number is already registered.');
  }
  if (errors.length) return { errors };

  const user = users.create({
    role, name, username, email: c.email, phone: c.phone, dob, gender,
    passwordHash: bcrypt.hashSync(body.password, 10), status: 'Active'
  });
  return { user };
}

// FR-02: login with email, mobile number or username. One generic result for every failure.
function login(identifier, password) {
  const user = users.findByLogin((identifier || '').trim());
  if (!user || user.status !== 'Active' || !bcrypt.compareSync(password || '', user.passwordHash)) return null;
  return user;
}

// FR-04: update own profile. Changing the password needs the current password.
function updateProfile(userId, body) {
  const user = users.findById(userId);
  if (!user) return { errors: ['Account not found.'] };
  const errors = [];
  const name = (body.name || '').trim();
  const username = (body.username || '').trim();
  const email = (body.email || '').trim().toLowerCase();
  const phone = (body.mobile || '').trim();

  if (!name) errors.push('Name is required.');
  const uErr = checkUsername(username, user.id);
  if (uErr) errors.push(uErr);
  if (!email && !phone) errors.push('Keep at least one of email or mobile number.');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address.');
  if (phone && !/^\d{9,11}$/.test(phone)) errors.push('Mobile number must contain 9 to 11 digits only (no dashes or spaces).');
  const eo = email && users.findByEmail(email);
  if (eo && eo.id !== user.id) errors.push('This email is already registered.');
  const po = phone && users.findByPhone(phone);
  if (po && po.id !== user.id) errors.push('This mobile number is already registered.');

  const changes = { name, username, email, phone, gender: body.gender || user.gender };
  if (body.newPassword) {
    if (!bcrypt.compareSync(body.currentPassword || '', user.passwordHash)) errors.push('Current password is incorrect.');
    if (!STRONG.test(body.newPassword)) errors.push(PASSWORD_MSG);
    changes.passwordHash = bcrypt.hashSync(body.newPassword, 10);
  }
  if (errors.length) return { errors };
  return { user: users.update(user, changes) };
}

module.exports = { register, login, updateProfile };
