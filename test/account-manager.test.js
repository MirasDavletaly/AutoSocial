const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");

const { getPlatformProfileDir, hasSavedPlatformSession } = require("../src/account-manager");

test("hasSavedPlatformSession finds cookies in the current Chromium profile layout", async () => {
  const accountId = `test-session-${process.pid}`;
  const profileDir = await getPlatformProfileDir("tiktok", accountId);
  const accountDir = path.dirname(profileDir);
  try {
    assert.equal(await hasSavedPlatformSession("tiktok", accountId), false);

    const cookieDir = path.join(profileDir, "Default", "Network");
    fs.mkdirSync(cookieDir, { recursive: true });
    fs.writeFileSync(path.join(cookieDir, "Cookies"), "not empty");

    assert.equal(await hasSavedPlatformSession("tiktok", accountId), true);
  } finally {
    fs.rmSync(accountDir, { recursive: true, force: true });
  }
});
