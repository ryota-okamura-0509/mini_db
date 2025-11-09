/**
 * Domain層 - 型定義
 *
 * クリーンアーキテクチャの中心：エンティティと型定義
 * 外部の実装詳細に依存しない純粋な型定義
 */

/**
 * KVストアのデータ型
 * イミュータブルなMap構造
 */
export type KVStore = ReadonlyMap<string, unknown>;

/**
 * ストレージインターフェース（依存性の逆転）
 * Infrastructure層がこのインターフェースを実装する
 */
export interface IStorage {
  load: () => Promise<KVStore>;
  save: (data: KVStore) => Promise<void>;
  clear: () => Promise<void>;
}

/**
 * 操作結果型（Either型的な表現）
 */
export type Result<T, E = Error> =
  | { success: true; value: T }
  | { success: false; error: E };
