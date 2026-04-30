class CacheManager {
  constructor() { this.cache = new Map(); }
  
  set(key, value, ttl) {
    this.cache.set(key, value);
    if (ttl) {
      setTimeout(() => this.cache.delete(key), ttl);
    }
  }
  
  get(key) { return this.cache.get(key); }
  delete(key) { return this.cache.delete(key); }
  clear() { this.cache.clear(); }
}

module.exports = CacheManager;
