import fs from 'node:fs/promises';

class LSMTree {
  constructor() {
    this.memtable = {};
    this.limit = 5;
  }
  async put(key, val) {
    this.memtable[key] = val;
    console.log(`[LSM MEMTABLE] Added: ${key} = ${val}`);
    if (Object.keys(this.memtable).length >= this.limit) {
      await this.flush();
    }
  }
  async flush() {
    console.log("[LSM MEMTABLE] Flushing memtable to SSTable file...");
    await fs.writeFile("sstable.db", JSON.stringify(this.memtable));
    this.memtable = {};
    console.log("[LSM MEMTABLE] Flush completed.");
  }
}

const lsm = new LSMTree();
await lsm.put("key1", "val1");
await lsm.put("key2", "val2");
