// Run with node --test tests/demo.mjs after npm run build.
import test from 'node:test';
import assert from 'node:assert/strict';
import next from 'next';
import { createServer } from 'node:http';
import { once } from 'node:events';

test('demo checkout never creates or confirms orders', async () => {
  const app = next({dev: false, hostname: '127.0.0.1'});
  await app.prepare();
  const server = createServer(app.getRequestHandler());
  try {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const base = 'http://127.0.0.1:' + server.address().port;
    for (const path of ['/', '/catalog', '/cart', '/checkout', '/checkout/success?orderId=test']) {
      const response = await fetch(base + path);
      assert.equal(response.status, 200);
      const html = await response.text();
      assert.match(html, /Демо магазина/);
      if (path.startsWith('/checkout')) {
        assert.match(html, /Заказы и платежи отключены/);
        assert.doesNotMatch(html, /Заказ оформлен|<form\b/);
      }
    }
    for (const [path, method] of [['/api/orders', 'POST'], ['/api/orders/test', 'GET']]) {
      const result = await fetch(base + path, { method });
      assert.equal(result.status, 503);
      assert.equal((await result.json()).code, 'DEMO_ONLY');
    }
  } finally {
    server.close();
    server.closeAllConnections();
    await app.close();
  }
});
