const express = require('express');
const session = require('express-session');
const config = require('./config');
const { locals } = require('./middleware/locals');
const notFound = require('./middleware/notFound');
const routes = require('./routes');

const app = express();
app.set('view engine', 'ejs');
app.set('views', config.viewsDir);
app.use(express.urlencoded({ extended: false }));
app.use(express.static(config.publicDir));
app.use(session({ name: config.sessionName, secret: config.sessionSecret, resave: false, saveUninitialized: false }));
app.use(locals);
app.use(routes);
app.use(notFound);

if (require.main === module) {
  app.listen(config.port, () => console.log('FootRival prototype on http://localhost:' + config.port));
}
module.exports = app;
