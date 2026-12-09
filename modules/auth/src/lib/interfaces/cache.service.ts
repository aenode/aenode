export interface CacheService<K, V> {
  add(value: V): void;
  get(key: K): V;
  load(data: V[]): void;
}
