function createIdbApi(dbName, storeName) {
function openDB() {
return new Promise((resolve, reject) => {
const req = indexedDB.open(dbName);
req.onsuccess = e => resolve(e.target.result);
req.onerror = e => reject(e.target.error);
});
}

async function put(data, key) {
const db = await openDB();
const tx = db.transaction(storeName, 'readwrite');
const store = tx.objectStore(storeName);

const req = store.keyPath !== null
? store.put(data)
: store.put(data, key);

return new Promise((resolve, reject) => {
req.onsuccess = () => {
qq.cl(`Сохранено: ${req.result}`);
db.close();
resolve(req.result);
};
req.onerror = () => {
db.close();
reject(req.error);
};
});
}


async function add(data, key) {
  const db = await openDB();
  const tx = db.transaction(storeName, 'readwrite');
  const store = tx.objectStore(storeName);


  const req = store.keyPath !== null
    ? store.add(data)
    : store.add(data, key);


  return new Promise((resolve, reject) => {
    req.onsuccess = () => {
      db.close();
      resolve(req.result);
    };
    req.onerror = () => {
      db.close();
      reject(req.error);
    };
  });
}


async function load(key) {
const db = await openDB();
const tx = db.transaction(storeName, 'readonly');
const store = tx.objectStore(storeName);

return new Promise((resolve, reject) => {
const req = store.get(key);
req.onsuccess = () => {
db.close();
resolve(req.result);
};
req.onerror = () => {
db.close();
reject(req.error);
};
});
}

async function remove(key) {
const db = await openDB();
const tx = db.transaction(storeName, 'readwrite');
const store = tx.objectStore(storeName);

return new Promise((resolve, reject) => {
const req = store.delete(key);
req.onsuccess = () => {
db.close();
resolve(true);
};
req.onerror = () => {
db.close();
reject(req.error);
};
});
}

async function getAllKeys() {
const db = await openDB();
const tx = db.transaction(storeName, 'readonly');
const store = tx.objectStore(storeName);

return new Promise((resolve, reject) => {
const req = store.getAllKeys();
req.onsuccess = () => {
db.close();
resolve(req.result);
};
req.onerror = () => {
db.close();
reject(req.error);
};
});
}

async function getAll() {
const db = await openDB();
const tx = db.transaction(storeName, 'readonly');
const store = tx.objectStore(storeName);

return new Promise((resolve, reject) => {
const req = store.getAll();
req.onsuccess = () => {
db.close();
resolve(req.result);
};
req.onerror = () => {
db.close();
reject(req.error);
};
});
}

return { add,put, load, remove, getAllKeys, getAll };
}