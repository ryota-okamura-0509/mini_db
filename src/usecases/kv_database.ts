/**
 * UseCase層 - KVデータベースのユースケース
 *
 * 学習ポイント:
 * - アプリケーションロジックの実装
 * - Domain層とInfrastructure層の接続
 * - 副作用（I/O）とビジネスロジックの分離
 */

import type { IStorage, KVStore } from "../domain/types.ts";
import * as KV from "../domain/kv_operations.ts";

/**
 * KVデータベースのファクトリ関数
 * クロージャで状態を管理（関数型スタイル）
 */
export const createKVDatabase = (storage: IStorage) => {
  let currentStore: KVStore = KV.createEmptyStore();

  /**
   * データベースを初期化（ストレージから読み込み）
   */
  const initialize = async (): Promise<void> => {
    currentStore = await storage.load();
  };

  /**
   * キーと値を設定し、永続化
   */
  const set = async (key: string, value: unknown): Promise<void> => {
    currentStore = KV.set(currentStore, key, value);
    await storage.save(currentStore);
  };

  /**
   * キーで値を取得
   */
  const get = (key: string): unknown | undefined => {
    return KV.get(currentStore, key);
  };

  /**
   * キーが存在するか確認
   */
  const has = (key: string): boolean => {
    return KV.has(currentStore, key);
  };

  /**
   * キーを削除し、永続化
   */
  const remove = async (key: string): Promise<void> => {
    currentStore = KV.remove(currentStore, key);
    await storage.save(currentStore);
  };

  /**
   * すべてのキーを取得
   */
  const keys = (): string[] => {
    return KV.keys(currentStore);
  };

  /**
   * すべての値を取得
   */
  const values = (): unknown[] => {
    return KV.values(currentStore);
  };

  /**
   * エントリ数を取得
   */
  const size = (): number => {
    return KV.size(currentStore);
  };

  /**
   * 複数のキーと値を一度に設定
   */
  const setBulk = async (
    entries: Array<[string, unknown]>
  ): Promise<void> => {
    currentStore = KV.setBulk(currentStore, entries);
    await storage.save(currentStore);
  };

  /**
   * すべてのデータをクリア
   */
  const clear = async (): Promise<void> => {
    currentStore = KV.createEmptyStore();
    await storage.clear();
  };

  /**
   * 現在のストアの状態を取得（読み取り専用）
   */
  const getSnapshot = (): KVStore => {
    return currentStore;
  };

  return {
    initialize,
    set,
    get,
    has,
    remove,
    keys,
    values,
    size,
    setBulk,
    clear,
    getSnapshot,
  };
};

/**
 * KVDatabase型の定義
 */
export type KVDatabase = ReturnType<typeof createKVDatabase>;
