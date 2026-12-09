export interface CacheService<K, V> {
  remove(key: K): void;
  removeAll(key: K): void;
  add(value: V): void;
  get(key: K): V;
  load(data: V[]): void;
  update(key: K, data: Partial<V>): void;
}
