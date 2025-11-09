/**
 * KVデータベースのテスト
 */

import { assertEquals } from "@std/assert";
import { createFileStorage } from "../src/infrastructure/file_storage.ts";
import { createKVDatabase } from "../src/usecases/kv_database.ts";

const TEST_DB_PATH = "./test_data.json";

// テスト前後のクリーンアップ
const cleanup = async () => {
  try {
    await Deno.remove(TEST_DB_PATH);
  } catch {
    // ファイルが存在しない場合は無視
  }
};

Deno.test("KVDatabase - 基本的なset/get操作", async () => {
  await cleanup();

  const storage = createFileStorage(TEST_DB_PATH);
  const db = createKVDatabase(storage);

  await db.initialize();

  // データを設定
  await db.set("name", "太郎");
  await db.set("age", 25);

  // データを取得
  assertEquals(db.get("name"), "太郎");
  assertEquals(db.get("age"), 25);

  await cleanup();
});

Deno.test("KVDatabase - 存在しないキーの取得", async () => {
  await cleanup();

  const storage = createFileStorage(TEST_DB_PATH);
  const db = createKVDatabase(storage);

  await db.initialize();

  assertEquals(db.get("nonexistent"), undefined);

  await cleanup();
});

Deno.test("KVDatabase - has操作", async () => {
  await cleanup();

  const storage = createFileStorage(TEST_DB_PATH);
  const db = createKVDatabase(storage);

  await db.initialize();

  await db.set("key1", "value1");

  assertEquals(db.has("key1"), true);
  assertEquals(db.has("key2"), false);

  await cleanup();
});

Deno.test("KVDatabase - remove操作", async () => {
  await cleanup();

  const storage = createFileStorage(TEST_DB_PATH);
  const db = createKVDatabase(storage);

  await db.initialize();

  await db.set("key1", "value1");
  assertEquals(db.has("key1"), true);

  await db.remove("key1");
  assertEquals(db.has("key1"), false);

  await cleanup();
});

Deno.test("KVDatabase - keys/values/size操作", async () => {
  await cleanup();

  const storage = createFileStorage(TEST_DB_PATH);
  const db = createKVDatabase(storage);

  await db.initialize();

  await db.set("key1", "value1");
  await db.set("key2", "value2");
  await db.set("key3", "value3");

  assertEquals(db.size(), 3);
  assertEquals(db.keys().sort(), ["key1", "key2", "key3"]);
  assertEquals(db.values().sort(), ["value1", "value2", "value3"]);

  await cleanup();
});

Deno.test("KVDatabase - setBulk操作", async () => {
  await cleanup();

  const storage = createFileStorage(TEST_DB_PATH);
  const db = createKVDatabase(storage);

  await db.initialize();

  await db.setBulk([
    ["key1", "value1"],
    ["key2", "value2"],
    ["key3", "value3"],
  ]);

  assertEquals(db.size(), 3);
  assertEquals(db.get("key1"), "value1");
  assertEquals(db.get("key2"), "value2");
  assertEquals(db.get("key3"), "value3");

  await cleanup();
});

Deno.test("KVDatabase - 永続化テスト", async () => {
  await cleanup();

  const storage = createFileStorage(TEST_DB_PATH);

  // 最初のDBインスタンスでデータを保存
  {
    const db = createKVDatabase(storage);
    await db.initialize();
    await db.set("persistent", "data");
  }

  // 新しいDBインスタンスでデータを読み込み
  {
    const db = createKVDatabase(storage);
    await db.initialize();
    assertEquals(db.get("persistent"), "data");
  }

  await cleanup();
});

Deno.test("KVDatabase - clear操作", async () => {
  await cleanup();

  const storage = createFileStorage(TEST_DB_PATH);
  const db = createKVDatabase(storage);

  await db.initialize();

  await db.set("key1", "value1");
  await db.set("key2", "value2");

  assertEquals(db.size(), 2);

  await db.clear();

  assertEquals(db.size(), 0);
  assertEquals(db.has("key1"), false);
  assertEquals(db.has("key2"), false);

  await cleanup();
});

Deno.test("KVDatabase - 複雑なデータ型の保存", async () => {
  await cleanup();

  const storage = createFileStorage(TEST_DB_PATH);
  const db = createKVDatabase(storage);

  await db.initialize();

  const complexData = {
    name: "太郎",
    age: 25,
    hobbies: ["読書", "プログラミング"],
    address: {
      city: "東京",
      country: "日本",
    },
  };

  await db.set("user", complexData);

  const retrieved = db.get("user");
  assertEquals(retrieved, complexData);

  await cleanup();
});
