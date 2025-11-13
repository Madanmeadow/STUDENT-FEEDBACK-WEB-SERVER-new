const express = require('express');
const path = require('path');
const indexRouter = require('./routes/index.js');

const app = express(); // creates the web app server

// View engine: hbs
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

// Static files (optional)
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', indexRouter);

const PORT = 3000;
app.listen(PORT, () => {
console.log(`Server running at http://localhost:${PORT}`);
});
