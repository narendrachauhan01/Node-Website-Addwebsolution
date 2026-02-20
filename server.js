const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// ✅ Metrics variables
let totalRequests = 0;
const startTime = Date.now();

// Middleware service
app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
    secret: 'secret-key',
    resave: false,
    saveUninitialized: true
}));
app.use(express.static('public')); // Serve static CSS

// ✅ Count every request
app.use((req, res, next) => {
    totalRequests++;
    next();
});

// Dummy user
const USER = { username: 'addweb', password: 'addweb123' };

// Routes
app.get('/', (req, res) => {
    if (req.session.loggedIn) {
        res.sendFile(path.join(__dirname, '/views/home.html'));
    } else {
        res.redirect('/login');
    }
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, '/views/login.html'));
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === USER.username && password === USER.password) {
        req.session.loggedIn = true;
        res.redirect('/');
    } else {
        res.send('Invalid username or password. <a href="/login">Try again</a>');
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.send('Error logging out');
        }
        res.redirect('/login');
    });
});

// ✅ Prometheus-style Metrics Endpoint
app.get('/metrics', (req, res) => {
    const uptimeSeconds = Math.floor((Date.now() - startTime) / 1000);

    const metrics = `
# HELP node_app_total_requests Total HTTP requests
# TYPE node_app_total_requests counter
node_app_total_requests ${totalRequests}

# HELP node_app_uptime_seconds Uptime in seconds
# TYPE node_app_uptime_seconds gauge
node_app_uptime_seconds ${uptimeSeconds}
`;

    res.set('Content-Type', 'text/plain');
    res.send(metrics);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
