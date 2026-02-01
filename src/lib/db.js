import fs from "fs";
import path from "path";

const dbPath = path.join(process.cwd(), "src/lib/database.json");

export function getDB() {
  const raw = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(raw);
}

export function saveDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}
