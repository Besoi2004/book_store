// Run: npm test. Mounts the real routers without the DB middleware: auth must reject before any DB call.
process.env.JWT_SECRET_KEY ||= 'test-secret';
process.env.FIREBASE_PROJECT_ID ||= 'test-project';

const { test, before, after } = require('node:test');
const assert = require('node:assert');
const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use('/api/users', require('../src/users/user.route'));
app.use('/api/orders', require('../src/orders/order.route'));
app.use('/api/notifications', require('../src/notifications/notification.route'));
app.use('/api/coupons', require('../src/coupons/coupon.route'));
app.use('/api/admin', require('../src/stats/admin.stats'));
app.use('/api/books', require('../src/books/book.route'));

let server, base;
before(() => new Promise((r) => { server = app.listen(0, () => { base = `http://127.0.0.1:${server.address().port}`; r(); }); }));
after(() => server.close());

const call = (method, path, token) => fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: ['GET', 'DELETE'].includes(method) ? undefined : '{}',
});

const routes = [
    ['GET', '/api/users'],
    ['GET', '/api/users/a@b.com'],
    ['PUT', '/api/users/a@b.com'],
    ['GET', '/api/users/a@b.com/favorites'],
    ['POST', '/api/users/a@b.com/favorites/123'],
    ['POST', '/api/users/a@b.com/reveal-rank-coupon'],
    ['POST', '/api/orders'],
    ['GET', '/api/orders/email/a@b.com'],
    ['PUT', '/api/orders/123'],
    ['POST', '/api/orders/123/cancel'],
    ['GET', '/api/notifications/a@b.com'],
    ['GET', '/api/notifications/a@b.com/unread/count'],
    ['PATCH', '/api/notifications/123/read'],
    ['PATCH', '/api/notifications/a@b.com/read-all'],
    ['DELETE', '/api/notifications/123'],
    ['DELETE', '/api/notifications/a@b.com/all'],
    ['GET', '/api/coupons'],
    ['POST', '/api/coupons'],
    ['PUT', '/api/coupons/123'],
    ['DELETE', '/api/coupons/123'],
    ['PATCH', '/api/coupons/123/toggle'],
    ['GET', '/api/admin'],
];

test('no token -> 401', async () => {
    for (const [m, p] of routes) assert.strictEqual((await call(m, p)).status, 401, `${m} ${p}`);
});

test('forged or non-admin token -> rejected', async () => {
    const userJwt = jwt.sign({ role: 'user' }, process.env.JWT_SECRET_KEY);
    for (const token of ['garbage', userJwt]) {
        for (const [m, p] of routes) {
            const s = (await call(m, p, token)).status;
            assert.ok(s === 401 || s === 403, `${m} ${p} with ${token.slice(0, 8)} gave ${s}`);
        }
    }
});

test('public rewardPoints and book-favorite counter routes are gone', async () => {
    const admin = jwt.sign({ role: 'admin', username: 't' }, process.env.JWT_SECRET_KEY);
    assert.strictEqual((await call('PUT', '/api/users/a@b.com/rewardPoints', admin)).status, 404);
    assert.strictEqual((await call('PATCH', '/api/books/123/favorite', admin)).status, 404);
});
