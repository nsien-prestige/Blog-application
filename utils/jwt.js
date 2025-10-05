const JWT = require('jsonwebtoken');

const encode = (payload) => {
    return JWT.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
}

const verify = (token) => {
    return JWT.verify(token, process.env.JWT_SECRET, );
}

module.exports = {
    encode,
    verify,
}