/**
 * Infrastructure層 - ファイルストレージ実装
 *
 * 学習ポイント:
 * - 外部システム（ファイルシステム）とのやり取り
 * - IStorageインターフェースの実装（依存性の逆転）
 * - 副作用のカプセル化
 */

import type { IStorage, KVStore } from "../domain/types.ts";

/**
 * ファイルストレージのファクトリ関数
 * クロージャを使って関数型スタイルで実装
 */
export const createFileStorage = (filePath: string): IStorage => {
  /**
   * データをファイルから読み込む
   */
  const load = async (): Promise<KVStore> => {
    try {
      const text = await Deno.readTextFile(filePath);
      const obj = JSON.parse(text);
      return new Map(Object.entries(obj));
    } catch (error) {
      if (error instanceof Deno.errors.NotFound) {
        // ファイルが存在しない場合は空のMapを返す
        return new Map();
      }
      throw error;
    }
  };

  /**
   * データをファイルに保存
   */
  const save = async (data: KVStore): Promise<void> => {
    const obj = Object.fromEntries(data);
    const text = JSON.stringify(obj, null, 2);
    await Deno.writeTextFile(filePath, text);
  };

  /**
   * ストレージファイルを削除
   */
  const clear = async (): Promise<void> => {
    try {
      await Deno.remove(filePath);
    } catch (error) {
      if (!(error instanceof Deno.errors.NotFound)) {
        throw error;
      }
    }
  };

  return {
    load,
    save,
    clear,
  };
};
