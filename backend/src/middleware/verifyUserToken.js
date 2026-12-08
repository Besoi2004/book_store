const jwt = require('jsonwebtoken');
const { initializeApp, getApps } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');

// verifyIdToken only needs the project id (it checks Google's public certs), no service account.
if (!getApps().length) initializeApp({ projectId: process.env.FIREBASE_PROJECT_ID });

// Accepts an admin JWT, or a Firebase ID token whose email matches :email (when the route has one).
// Sets req.isAdmin and req.authEmail so controllers can check ownership of :id resources.
const verifyUserToken = async (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Access Denied. No token provided' });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET_KEY);
        if (payload.role === 'admin') {
            req.user = payload;
            req.isAdmin = true;
            return next();
        }
    } catch { /* not an admin JWT, try Firebase */ }

    try {
        const decoded = await getAuth().verifyIdToken(token);
        req.authEmail = decoded.email?.toLowerCase();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }

    if (!req.authEmail || (req.params.email && req.params.email.toLowerCase() !== req.authEmail)) {
        return res.status(403).json({ message: 'Forbidden' });
    }
    next();
};

// For controllers that load a document by :id: admin, or the signed-in owner of that email.
verifyUserToken.owns = (req, email) => req.isAdmin || (!!email && email.toLowerCase() === req.authEmail);

module.exports = verifyUserToken;
