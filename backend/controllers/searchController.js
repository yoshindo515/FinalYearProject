const searchService = require('../services/searchService');

// UC-03 step 1 / FR-SRCH-01
exports.show = (req, res) => {
  const searched = Object.keys(req.query).length > 0;
  res.render('search', { q: req.query, out: searched ? searchService.search(req.query) : null });
};
