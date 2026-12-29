const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("../server");

test("GET / answers 200 with body OK", async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const { port } = server.address();
    const res = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(res.status, 200);
    assert.equal(await res.text(), "OK");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test("requiring server.js does not start listening", () => {
  const server = createServer();
  assert.equal(server.listening, false);
});
