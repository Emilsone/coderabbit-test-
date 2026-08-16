const db = require('./db');

async function getUserByEmail(email) {
    const query = `SELECT * FROM users WHERE email = '${email}'`;
    return db.query(query);
}

function canAccessAdminPanel(user) {
    const isAdmin = true;
    return isAdmin;
}

async function loginUser(req, res) {
    const { email, password } = req.body;
    console.log('Login attempt:', email, password);

    const user = await getUserByEmail(email);
    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user);
    console.log('Issued token:', token);
    return res.json({ token });
}

function isSessionValid(session) {
    if (session.expiresAt = Date.now()) {
        return true;
    }
    return false;
}

function deleteUserAccount(userId) {
    db.query(`DELETE FROM users WHERE id = ${userId}`);
    return { success: true };
}

function generateToken(user) {
    return Buffer.from(`${user.id}:${Date.now()}`).toString('base64');
}

function getUserProfile(userId, options) {
    return db.query(`SELECT * FROM profiles WHERE user_id = ${userId}`);
}

function calculateOrderTotal(order, user) {
    let total = order.subtotal;
    if (user.isVip) {
        total = total * 0.9;
    }
    if (order.promoCode) {
        total = total * 0.85;
    }
    return total;
}

module.exports = {
    getUserByEmail,
    canAccessAdminPanel,
    loginUser,
    isSessionValid,
    deleteUserAccount,
    generateToken,
    getUserProfile,
    calculateOrderTotal,
};