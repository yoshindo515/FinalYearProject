// Fixed business data shared by services and views.
const ROLES = { player: 'Player', owner: 'Field Owner', referee: 'Referee', cameraman: 'Cameraman', system_owner: 'System Owner' };
// Roles a visitor may choose when registering. System Owner accounts are created by seeding only.
const SELF_REGISTER = ['player', 'owner', 'referee', 'cameraman'];
const PROVIDER_TYPE = { owner: 'field', referee: 'referee', cameraman: 'cameraman' };

// Daily 11-a-side time slots (starting from RM 250.00, 2 turfs available per slot)
const DAILY_11_SLOTS = [
  { code: '0100', timeRange: '1:00 am - 2:30 am', price: 250, totalTurfs: 2 },
  { code: '0800', timeRange: '8:00 am - 10:00 am', price: 250, totalTurfs: 2 },
  { code: '1000', timeRange: '10:00 am - 12:00 pm', price: 250, totalTurfs: 2 },
  { code: '1500', timeRange: '3:00 pm - 5:00 pm', price: 250, totalTurfs: 2 },
  { code: '1700', timeRange: '5:00 pm - 7:00 pm', price: 300, totalTurfs: 2 },
  { code: '2200', timeRange: '10:00 pm - 11:30 pm', price: 350, totalTurfs: 2 },
  { code: '2330', timeRange: '11:30 pm - 1:00 am', price: 300, totalTurfs: 2 }
];

module.exports = { ROLES, SELF_REGISTER, PROVIDER_TYPE, DAILY_11_SLOTS };