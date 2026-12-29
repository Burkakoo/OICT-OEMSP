const assert = require('node:assert/strict');
const test = require('node:test');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

test('protect rejects a valid token when its user no longer exists', async (t) => {
  const previousSecret = process.env.JWT_SECRET;
  const previousFindById = User.findById;
  process.env.JWT_SECRET = 'test-secret';
  User.findById = async () => null;
  t.after(() => {
    if (previousSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = previousSecret;
    }
    User.findById = previousFindById;
  });

  const req = {
    headers: {
      authorization: `Bearer ${jwt.sign({ id: 'deleted-user' }, process.env.JWT_SECRET)}`
    }
  };
  const response = {
    statusCode: null,
    body: null,
    status(statusCode) {
      this.statusCode = statusCode;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };
  let nextCalled = false;

  await protect(req, response, () => {
    nextCalled = true;
  });

  assert.equal(response.statusCode, 401);
  assert.deepEqual(response.body, { success: false, message: 'User not found' });
  assert.equal(nextCalled, false);
});
