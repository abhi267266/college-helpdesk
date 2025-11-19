import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'college.db');
const db = new Database(dbPath);

export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS departments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      head TEXT,
      description TEXT
    );

    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      department_id INTEGER,
      fee INTEGER,
      duration TEXT,
      description TEXT,
      FOREIGN KEY (department_id) REFERENCES departments(id)
    );
  `);
}

export function getCollegeData() {
  const departments = db.prepare('SELECT * FROM departments').all();
  const courses = db.prepare(`
    SELECT c.*, d.name as department_name 
    FROM courses c 
    JOIN departments d ON c.department_id = d.id
  `).all();
  
  return { departments, courses };
}

export default db;
