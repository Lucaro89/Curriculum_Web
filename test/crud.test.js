const test = require('node:test');
const assert = require('node:assert/strict');

const { createServer } = require('../server');

test('server exposes CRUD endpoints for curriculum modules', async () => {
  const server = await createServer();
  const port = 4201;

  await new Promise((resolve) => server.listen(port, resolve));

  try {
    const login = await fetch(`http://127.0.0.1:${port}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@curriculum.local',
        password: 'admin123'
      })
    });

    assert.equal(login.status, 200);
    const loginPayload = await login.json();
    assert.ok(loginPayload.token);

    const health = await fetch(`http://127.0.0.1:${port}/api/health`);
    assert.equal(health.status, 200);

    const initial = await fetch(`http://127.0.0.1:${port}/api/modules/educacion`, {
      headers: { Authorization: `Bearer ${loginPayload.token}` }
    });
    assert.equal(initial.status, 200);

    const created = await fetch(`http://127.0.0.1:${port}/api/modules/educacion`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${loginPayload.token}`
      },
      body: JSON.stringify({
        institucion: 'SENA',
        titulo: 'Curso de Node.js CRUD',
        años: '2026'
      })
    });

    assert.equal(created.status, 201);
    const createdPayload = await created.json();
    assert.ok(createdPayload.item.id);

    const updated = await fetch(`http://127.0.0.1:${port}/api/modules/educacion/${createdPayload.item.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${loginPayload.token}`
      },
      body: JSON.stringify({
        institucion: 'SENA',
        titulo: 'Curso de Node.js CRUD Actualizado',
        años: '2026 - 2027'
      })
    });
    assert.equal(updated.status, 200);

    const removed = await fetch(`http://127.0.0.1:${port}/api/modules/educacion/${createdPayload.item.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${loginPayload.token}` }
    });
    assert.equal(removed.status, 200);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});

test('unauthenticated requests are rejected for protected API routes', async () => {
  const server = await createServer();
  const port = 4202;

  await new Promise((resolve) => server.listen(port, resolve));

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/modules/educacion`);
    assert.equal(response.status, 401);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});
