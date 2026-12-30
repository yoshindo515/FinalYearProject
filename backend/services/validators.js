// Small input checks shared by the services.
const today = () => new Date().toISOString().slice(0, 10);
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(new Date(s));
const isTime = s => /^([01]\d|2[0-3]):[0-5]\d$/.test(s || '');

module.exports = { today, isDate, isTime };
