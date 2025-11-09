/**
 * エントリーポイント - 公開API
 *
 * クリーンアーキテクチャの依存性注入を行う
 */

export * from "./domain/types.ts";
export * as KVOperations from "./domain/kv_operations.ts";
export { createFileStorage } from "./infrastructure/file_storage.ts";
export { createKVDatabase } from "./usecases/kv_database.ts";
export type { KVDatabase } from "./usecases/kv_database.ts";
