import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const projectRoot = new URL("../", import.meta.url);

test("entry dùng đường dẫn tương đối khi mở từ menu trang chủ", async () => {
  const html = await readFile(new URL("index.html", projectRoot), "utf8");
  assert.match(html, /src="\.\/src\/main\.js"/);
  assert.doesNotMatch(html, /src="\/src\/main\.js"/);
  assert.match(html, /href="\.\/src\/styles\.css"/);
});

test("tệp giọng đọc được phân giải từ module ở mọi đường dẫn", async () => {
  const source = await readFile(new URL("src/speech.js", projectRoot), "utf8");
  assert.match(source, /new URL\("\.\/voice\.wav", import\.meta\.url\)/);
  assert.doesNotMatch(source, /speechSynthesis/);
});
