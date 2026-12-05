const test = require('node:test');
const assert = require('node:assert/strict');

const { greet } = require('../index');

test('greet returns the correct message', () => {
    assert.equal(greet('CI/CD'),'Hello, CI/CD!');
})