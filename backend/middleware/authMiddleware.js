const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    // Get the token from the request header
    const token = req.header('Authorization');

    // If no token is found, kick them out
    if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

    try {
        // Verify the token using your secret key
        const decoded = jwt.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET);
        req.user = decoded; // Save the user info so the next function can use it
        next(); // Move on to the actual route
    } catch (err) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};