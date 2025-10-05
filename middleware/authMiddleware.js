const JWT = require('../utils/jwt');

const authenticateJWT = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: 'Authorization token not provided' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = await JWT.verify(token);
        req.user = { id: decoded.id, email: decoded.email };

        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}

module.exports = authenticateJWT;