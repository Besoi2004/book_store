// Create (or reset) an admin account.
// Usage: node createAdmin.js <username> <email> [password]
// No password given: a random one is generated and written to .admin.local (gitignored), never printed.
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const mongoose = require('mongoose');
const User = require('./src/users/user.model');

const [username, email, givenPassword] = process.argv.slice(2);
if (!username || !email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    console.error('Usage: node createAdmin.js <username> <email> [password]');
    process.exit(1);
}
if (givenPassword && givenPassword.length < 8) {
    console.error('Password must be at least 8 characters.');
    process.exit(1);
}
const password = givenPassword || crypto.randomBytes(12).toString('base64url');

(async () => {
    await mongoose.connect(process.env.DB_URL || process.env.MONGODB_URI, { dbName: 'bookstore', serverSelectionTimeoutMS: 10000 });
    // Matches the login lookup in user.route.js (username OR email)
    let user = await User.findOne({ $or: [{ email }, { username }] });
    const created = !user;
    if (!user) user = new User({ username, email, role: 'admin' });
    user.username = username;
    user.email = email;
    user.role = 'admin';
    user.password = password; // hashed by the pre-save hook
    await user.save();

    if (!givenPassword) {
        const file = path.join(__dirname, '.admin.local');
        fs.writeFileSync(file, `username=${username}\nemail=${email}\npassword=${password}\n`, { mode: 0o600 });
        console.log(`Admin ${created ? 'created' : 'updated'}: ${username} <${email}>. Password saved to ${file}`);
    } else {
        console.log(`Admin ${created ? 'created' : 'updated'}: ${username} <${email}>.`);
    }
    await mongoose.disconnect();
})().catch(async (err) => {
    console.error('Failed:', err.message);
    await mongoose.disconnect();
    process.exit(1);
});
