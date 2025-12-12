// ======== MAP & SET in JavaScript — Important Examples ========

// --- MAP: key → value collection, keys of any type ---
console.log("=== MAP examples ===");

// Create a Map
const map1 = new Map();

// .set(key, value)
map1.set("name", "Alice");
map1.set(1, "one");
map1.set(true, "boolTrue");

// .get(key)
console.log(map1.get("name")); // Alice
console.log(map1.get(1)); // one
console.log(map1.get(true)); // boolTrue
console.log(map1.get("unknown")); // undefined

// .has(key)
console.log(map1.has("name")); // true
console.log(map1.has("nope")); // false

// .size
console.log(map1.size); // number of entries

// .delete(key)
map1.delete(1);
console.log(map1.has(1)); // false
console.log(map1.size);

// .clear()
map1.clear();
console.log(map1.size); // 0

// Map keys can be objects
let objKey = { id: 123 };
let map2 = new Map();
map2.set(objKey, "some value");
console.log(map2.get(objKey)); // "some value"

// Map iteration — insertion order preserved
const map3 = new Map([
  ["a", 1],
  ["b", 2],
  ["c", 3],
]);

// for..of over entries
for (const [key, value] of map3) {
  console.log(key, value);
}

// keys(), values(), entries()
for (const key of map3.keys()) {
  console.log("key:", key);
}
for (const value of map3.values()) {
  console.log("value:", value);
}
for (const entry of map3.entries()) {
  console.log("entry:", entry); // [key, value]
}

// forEach iteration
map3.forEach((value, key, mapRef) => {
  console.log("forEach:", key, "=>", value);
});

// Initialize Map from array (or from object via Object.entries)
const initial = new Map([
  [1, "one"],
  [2, "two"],
  [{}, "objectKeyValue"],
]);
console.log(initial.get(2)); // 'two'

// Convert object to Map
const plainObj = { name: "Bob", age: 30 };
const mapFromObj = new Map(Object.entries(plainObj));
console.log(mapFromObj.get("name")); // 'Bob'

// Convert Map back to object or array
const objFromMap = Object.fromEntries(mapFromObj);
console.log(objFromMap); // { name: "Bob", age: 30 }
const arrFromMap = Array.from(mapFromObj);
console.log(arrFromMap); // [ ['name','Bob'], ['age',30] ]

// --- SET: collection of unique values ---
console.log("=== SET examples ===");

// Create a Set
const set1 = new Set();

// .add(value)
set1.add(1);
set1.add(5);
set1.add(5); // duplicate — ignored
set1.add("hello");

// .has(value)
console.log(set1.has(1)); // true
console.log(set1.has(2)); // false

// .size
console.log(set1.size); // number of unique items

// .delete(value)
set1.delete("hello");
console.log(set1.has("hello")); // false

// .clear()
set1.clear();
console.log(set1.size); // 0

// Initialize Set from array (duplicates removed)
const arr = [1, 2, 2, 3, 3, 3];
const uniqueSet = new Set(arr);
console.log(uniqueSet); // Set {1,2,3}

// Iterate over Set
const set2 = new Set(["a", "b", "c"]);
for (const v of set2) {
  console.log("value:", v);
}
set2.forEach((v) => console.log("forEach value:", v));

// Set as a simple way to remove duplicates from array
const withDuplicates = [10, 20, 10, 30, 20];
const uniqueArr = [...new Set(withDuplicates)];
console.log(uniqueArr); // [10,20,30]

// Using Set to filter unique items (for objects, it works for references)
const s = new Set();
const o1 = { x: 1 };
const o2 = { x: 1 };
s.add(o1);
s.add(o2);
console.log(s.size); // 2 (because o1 !== o2 by reference)

// --- DIFFERENCE BETWEEN Map / Set / Object / Array (conceptual) ---

/*
 Map ↔ key → value store; keys of any type; maintains insertion order; has size
 Set ↔ collection of unique values; no key/value pairs; easy duplicate removal
 Object ↔ key → value store but keys are strings (or symbols); not ordered; default prototype keys
 Array ↔ ordered list; allows duplicates; many array methods (map/filter/reduce etc.)
*/

// --- Typical Use Cases ---
//
// Map: when you need associative array, keyed lookup, non-string keys, ordering
// Set: when you need uniqueness, membership test, deduplication, simple collections
// Array: when you need ordered collection, indexed access, iteration, transformations
// Object: plain lightweight key:value store, best for JSON or simple records
