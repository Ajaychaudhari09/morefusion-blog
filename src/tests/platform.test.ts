import { test } from "node:test";
import { strict as assert } from "node:assert";
import { createHmac } from "node:crypto";
import { validSignature } from "../lib/platform/razorpay";
import { readChapterArchive } from "../lib/platform/chapter-archive";

test("Razorpay verifies the exact webhook bytes and rejects invalid signatures", () => {
  const body = '{"event":"payment_link.paid"}';
  const secret = "offline-test-secret";
  const signature = createHmac("sha256", secret).update(body).digest("hex");
  assert.equal(validSignature(body, signature, secret), true);
  assert.equal(validSignature(body + " ", signature, secret), false);
  assert.equal(validSignature(body, signature, "different"), false);
  assert.equal(validSignature(body, "x".repeat(64), secret), false);
});

test("chapter archive parser rejects unsupported names and corrupt ZIP files", async () => {
  await assert.rejects(readChapterArchive(new File(["x"], "chapter.pdf")));
  await assert.rejects(readChapterArchive(new File(["not a ZIP"], "chapter.cbz")));
});

test("chapter archives return only image entries in natural page order", async () => {
  const zip = Buffer.from("UEsDBBQAAAAIANAbfl2RBfuMBwAAAAUAAAALAAAAcGFnZS0xMC5wbmcrSc0ryQAAUEsDBBQAAAAIANAbfl1pER+2CAAAAAYAAAAKAAAAcGFnZS0yLnBuZytOTc7PSwEAUEsDBBQAAAAIANAbfl19VXb4BgAAAAQAAAAKAAAAcmVhZG1lLnR4dCvOziwAAFBLAQIUAxQAAAAIANAbfl2RBfuMBwAAAAUAAAALAAAAAAAAAAAAAACAAQAAAABwYWdlLTEwLnBuZ1BLAQIUAxQAAAAIANAbfl1pER+2CAAAAAYAAAAKAAAAAAAAAAAAAACAATAAAABwYWdlLTIucG5nUEsBAhQDFAAAAAgA0Bt+XX1VdvgGAAAABAAAAAoAAAAAAAAAAAAAAIABYAAAAHJlYWRtZS50eHRQSwUGAAAAAAMAAwCpAAAAjgAAAAAA", "base64");
  const pages = await readChapterArchive(new File([zip], "chapter.cbz"));
  assert.deepEqual(pages.map((page) => page.name), ["page-2.png", "page-10.png"]);
  assert.equal(await pages[0].text(), "second");
});


import { readJsonBody, checkRateLimit } from "../lib/security";
test("bounded JSON bodies reject malformed and oversized payloads", async () => {
  assert.deepEqual(await readJsonBody(new Request("https://example.test", {method:"POST",body:'{"email":"demo@example.test"}'})), {status:200,body:{email:"demo@example.test"}});
  assert.equal((await readJsonBody(new Request("https://example.test",{method:"POST",body:"{"}))).status,400);
  assert.equal((await readJsonBody(new Request("https://example.test",{method:"POST",body:"a".repeat(200)}),100)).status,413);
});
test("rate limiting allows five requests and rejects a sixth", async () => {
  for (let i=0;i<5;i++) assert.equal(await checkRateLimit("test:limit"),true);
  assert.equal(await checkRateLimit("test:limit"),false);
});
