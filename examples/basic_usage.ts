/**
 * 基本的な使用例
 *
 * このファイルでKVデータベースの基本的な使い方を学びます
 */

import { createFileStorage, createKVDatabase } from "../src/mod.ts";

// ストレージとDBを作成
const storage = createFileStorage("./my_database.json");
const db = createKVDatabase(storage);

// DBを初期化
await db.initialize();

console.log("=== KVデータベースの基本操作 ===\n");

// 1. データの設定
console.log("1. データの設定");
await db.set("user:1:name", "田中太郎");
await db.set("user:1:age", 25);
await db.set("user:1:email", "tanaka@example.com");
console.log("✓ ユーザーデータを保存しました\n");

// 2. データの取得
console.log("2. データの取得");
console.log("名前:", db.get("user:1:name"));
console.log("年齢:", db.get("user:1:age"));
console.log("メール:", db.get("user:1:email"));
console.log();

// 3. 複雑なオブジェクトの保存
console.log("3. 複雑なオブジェクトの保存");
const userProfile = {
  id: 2,
  name: "佐藤花子",
  age: 30,
  hobbies: ["読書", "旅行", "プログラミング"],
  address: {
    prefecture: "東京都",
    city: "渋谷区",
  },
};

await db.set("user:2:profile", userProfile);
console.log("✓ ユーザープロフィールを保存しました");
console.log("取得:", JSON.stringify(db.get("user:2:profile"), null, 2));
console.log();

// 4. 複数データの一括設定
console.log("4. 複数データの一括設定");
await db.setBulk([
  ["product:1:name", "ノートPC"],
  ["product:1:price", 150000],
  ["product:2:name", "マウス"],
  ["product:2:price", 3000],
]);
console.log("✓ 商品データを一括保存しました\n");

// 5. キーの一覧表示
console.log("5. キーの一覧表示");
console.log("全てのキー:", db.keys());
console.log("データ数:", db.size());
console.log();

// 6. データの存在確認
console.log("6. データの存在確認");
console.log("user:1:name は存在する?", db.has("user:1:name"));
console.log("user:999:name は存在する?", db.has("user:999:name"));
console.log();

// 7. データの削除
console.log("7. データの削除");
await db.remove("user:1:age");
console.log("✓ user:1:age を削除しました");
console.log("削除後の存在確認:", db.has("user:1:age"));
console.log();

// 8. パターンマッチング的な検索（手動実装）
console.log("8. パターンマッチング的な検索");
const userKeys = db.keys().filter((key) => key.startsWith("user:"));
console.log("user: で始まるキー:", userKeys);
console.log();

// 9. 永続化の確認
console.log("9. 永続化の確認");
console.log("✓ データは ./my_database.json に保存されています");
console.log("  プログラムを再起動しても、データは保持されます\n");

// クリーンアップ（必要に応じて）
// await db.clear();
// console.log("✓ データベースをクリアしました");
