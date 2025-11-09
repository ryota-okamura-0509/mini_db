# 自作DB - Phase 1: KVストア

Denoで実装する関数型 + クリーンアーキテクチャのデータベース学習プロジェクト

## 🎯 このPhaseで学べること

### 1. クリーンアーキテクチャの実践
```
src/
├── domain/              # ビジネスロジック層（純粋関数）
│   ├── types.ts        # 型定義（外部依存なし）
│   └── kv_operations.ts # KVストアの純粋関数
├── usecases/           # アプリケーションロジック層
│   └── kv_database.ts  # ユースケースの実装
└── infrastructure/      # 外部システム接続層
    └── file_storage.ts # ファイルI/O実装
```

### 2. 関数型プログラミング
- **純粋関数**: 副作用なし、同じ入力には同じ出力
- **イミュータビリティ**: データを変更せず、新しいデータを返す
- **高階関数**: 関数を返す関数（ファクトリパターン）
- **クロージャ**: 状態のカプセル化

### 3. DBの基礎概念
- **永続化**: データをファイルに保存
- **CRUD操作**: Create, Read, Update, Delete
- **Key-Value構造**: 最もシンプルなデータ構造

## 🚀 使い方

### インストール不要

Denoには標準でTypeScriptランタイムが含まれています。

### 基本的な使用例

```bash
# 使用例を実行
deno task dev

# テストを実行
deno task test
```

### コード例

```typescript
import { createFileStorage, createKVDatabase } from "./src/mod.ts";

// ストレージとDBを作成（依存性注入）
const storage = createFileStorage("./my_database.json");
const db = createKVDatabase(storage);

// 初期化
await db.initialize();

// データの設定
await db.set("user:1:name", "田中太郎");
await db.set("user:1:age", 25);

// データの取得
console.log(db.get("user:1:name")); // "田中太郎"

// 複雑なオブジェクトも保存可能
await db.set("user:1:profile", {
  hobbies: ["読書", "プログラミング"],
  address: { city: "東京" }
});
```

## 🏗️ アーキテクチャの特徴

### 依存性の逆転（DIP）
Infrastructure層がDomain層のインターフェース（`IStorage`）を実装します。
これにより、ファイルストレージを他の実装（メモリ、S3など）に簡単に置き換えられます。

```typescript
// Domain層: インターフェース定義
export interface IStorage {
  load: () => Promise<KVStore>;
  save: (data: KVStore) => Promise<void>;
}

// Infrastructure層: 実装
export const createFileStorage = (filePath: string): IStorage => {
  // ...実装
}

// UseCase層: 依存性注入
export const createKVDatabase = (storage: IStorage) => {
  // storageの具体的な実装を知らない
}
```

### イミュータブルな操作

```typescript
// ❌ ミュータブル（避けるべき）
const store = new Map();
store.set("key", "value"); // 元のオブジェクトを変更

// ✅ イミュータブル（推奨）
const store1 = new Map();
const store2 = set(store1, "key", "value"); // 新しいオブジェクトを返す
// store1は変更されない
```

## 📚 学習ポイント

### Phase 1で実装した機能

- [x] ファイルベースの永続化
- [x] 基本的なCRUD操作
- [x] 一括操作（setBulk）
- [x] キー一覧取得
- [x] データサイズ取得

### Phase 1の制限事項（今後の拡張ポイント）

- [ ] インデックスなし（全キー走査）
- [ ] クエリ言語なし（手動フィルタリング）
- [ ] トランザクションなし
- [ ] 同時実行制御なし
- [ ] スキーマなし（型安全性が低い）

## 🎓 コードリーディングガイド

1. **`src/domain/types.ts`** から読み始める
   - 型定義とインターフェース定義を理解

2. **`src/domain/kv_operations.ts`**
   - 純粋関数の実装を確認
   - イミュータブルな操作に注目

3. **`src/infrastructure/file_storage.ts`**
   - 副作用（ファイルI/O）のカプセル化
   - インターフェースの実装

4. **`src/usecases/kv_database.ts`**
   - すべての層を繋ぐ接着剤
   - クロージャによる状態管理

5. **`tests/kv_database_test.ts`**
   - 実際の動作を確認

## 🔜 次のPhase

### Phase 2: テーブル構造の導入

KVストアからリレーショナル的な構造へ発展：

```typescript
// Phase 1 (現在)
db.set("user:1:name", "太郎");
db.set("user:1:age", 25);

// Phase 2 (次)
db.table("users").insert({ id: 1, name: "太郎", age: 25 });
db.table("users").findById(1);
db.table("users").where({ age: 25 });
```

実装予定：
- テーブル定義
- レコード構造
- 基本的なクエリAPI
- WHERE句の実装

## 📝 ライセンス

MIT
