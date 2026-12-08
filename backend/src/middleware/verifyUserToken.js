const jwt = require('jsonwebtoken');

// Firebase ID tokens are RS256 JWTs signed by Google's public keys; no service account needed.
// jose is ESM-only, so it is loaded with import() (require() of ESM breaks on Vercel's runtime).
const FIREBASE_JWKS = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
let jwks;
const verifyFirebaseToken = async (token) => {
    const { createRemoteJWKSet, jwtVerify } = await import('jose');
    jwks ??= createRemoteJWKSet(new URL(FIREBASE_JWKS));
    const projectId = process.env.FIREBASE_PROJECT_ID;
    const { payload } = await jwtVerify(token, jwks, {
        issuer: `https://securetoken.google.com/${projectId}`,
        audience: projectId,
        algorithms: ['RS256'],
    });
    if (!payload.sub) throw new Error('Token has no subject');
    return payload;
};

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
        const decoded = await verifyFirebaseToken(token);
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
