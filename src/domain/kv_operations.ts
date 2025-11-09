/**
 * Domain層 - KVストアの純粋関数
 *
 * 学習ポイント:
 * - 純粋関数：副作用なし、同じ入力には同じ出力
 * - イミュータブル：元のデータを変更せず、新しいデータを返す
 * - ビジネスロジックの中核
 */

import type { KVStore } from "./types.ts";

/**
 * 空のKVストアを作成
 */
export const createEmptyStore = (): KVStore => {
  return new Map<string, unknown>();
};

/**
 * キーと値をストアに追加（イミュータブル）
 * 元のストアは変更せず、新しいストアを返す
 */
export const set = (
  store: KVStore,
  key: string,
  value: unknown
): KVStore => {
  const newStore = new Map(store);
  newStore.set(key, value);
  return newStore;
};

/**
 * キーで値を取得
 */
export const get = (
  store: KVStore,
  key: string
): unknown | undefined => {
  return store.get(key);
};

/**
 * キーが存在するか確認
 */
export const has = (
  store: KVStore,
  key: string
): boolean => {
  return store.has(key);
};

/**
 * キーを削除（イミュータブル）
 */
export const remove = (
  store: KVStore,
  key: string
): KVStore => {
  const newStore = new Map(store);
  newStore.delete(key);
  return newStore;
};

/**
 * すべてのキーを取得
 */
export const keys = (store: KVStore): string[] => {
  return Array.from(store.keys());
};

/**
 * すべての値を取得
 */
export const values = (store: KVStore): unknown[] => {
  return Array.from(store.values());
};

/**
 * ストアのサイズを取得
 */
export const size = (store: KVStore): number => {
  return store.size;
};

/**
 * 複数のキーと値を一度に設定（イミュータブル）
 */
export const setBulk = (
  store: KVStore,
  entries: Array<[string, unknown]>
): KVStore => {
  const newStore = new Map(store);
  entries.forEach(([key, value]) => {
    newStore.set(key, value);
  });
  return newStore;
};
