import { initDb } from '../lib/db';
import db from '../lib/db';

console.log('Seeding database...');

try {
  initDb();

  const insertDepartment = db.prepare(`
    INSERT INTO departments (name, head, description) VALUES (@name, @head, @description)
  `);

  const insertCourse = db.prepare(`
    INSERT INTO courses (name, department_id, fee, duration, description) VALUES (@name, @department_id, @fee, @duration, @description)
  `);

  db.transaction(() => {
    // Clear existing data
    db.exec('DELETE FROM courses');
    db.exec('DELETE FROM departments');
    try {
      db.exec('DELETE FROM sqlite_sequence WHERE name="courses" OR name="departments"');
    } catch (e) {
      // Ignore error if sqlite_sequence doesn't exist
    }

    // Departments
    const csDept = insertDepartment.run({
      name: 'Computer Science',
      head: 'Dr. Alan Turing',
      description: 'The study of computation, automation, and information.'
    });
    
    const engDept = insertDepartment.run({
      name: 'Engineering',
      head: 'Dr. Ada Lovelace',
      description: 'The application of science and math to solve problems.'
    });

    const artsDept = insertDepartment.run({
      name: 'Arts',
      head: 'Dr. Maya Angelou',
      description: 'The study of human culture and creativity.'
    });

    const mathDept = insertDepartment.run({
      name: 'Mathematics',
      head: 'Dr. Srinivasa Ramanujan',
      description: 'The study of numbers, quantities, and shapes.'
    });

    const physicsDept = insertDepartment.run({
      name: 'Physics',
      head: 'Dr. Marie Curie',
      description: 'The study of matter, energy, and the fundamental forces of nature.'
    });

    const businessDept = insertDepartment.run({
      name: 'Business Administration',
      head: 'Dr. Peter Drucker',
      description: 'The study of management, finance, and organizational behavior.'
    });

    // Courses
    insertCourse.run({
      name: 'B.Sc. Computer Science',
      department_id: csDept.lastInsertRowid,
      fee: 50000,
      duration: '3 years',
      description: 'Undergraduate program in Computer Science.'
    });

    insertCourse.run({
      name: 'M.Sc. Data Science',
      department_id: csDept.lastInsertRowid,
      fee: 75000,
      duration: '2 years',
      description: 'Master program focusing on big data and analytics.'
    });

    insertCourse.run({
      name: 'B.Tech Artificial Intelligence',
      department_id: csDept.lastInsertRowid,
      fee: 80000,
      duration: '4 years',
      description: 'Undergraduate program in AI and Machine Learning.'
    });

    insertCourse.run({
      name: 'B.Tech Mechanical Engineering',
      department_id: engDept.lastInsertRowid,
      fee: 120000,
      duration: '4 years',
      description: 'Undergraduate program in Mechanical Engineering.'
    });

    insertCourse.run({
      name: 'B.Tech Electrical Engineering',
      department_id: engDept.lastInsertRowid,
      fee: 115000,
      duration: '4 years',
      description: 'Undergraduate program in Electrical and Electronics Engineering.'
    });

    insertCourse.run({
      name: 'M.Tech Civil Engineering',
      department_id: engDept.lastInsertRowid,
      fee: 90000,
      duration: '2 years',
      description: 'Master program in Civil and Structural Engineering.'
    });
    
    insertCourse.run({
      name: 'B.A. English Literature',
      department_id: artsDept.lastInsertRowid,
      fee: 30000,
      duration: '3 years',
      description: 'Undergraduate program in English Literature.'
    });

    insertCourse.run({
      name: 'B.A. History',
      department_id: artsDept.lastInsertRowid,
      fee: 28000,
      duration: '3 years',
      description: 'Undergraduate program in World History and Cultures.'
    });

    insertCourse.run({
      name: 'M.A. Fine Arts',
      department_id: artsDept.lastInsertRowid,
      fee: 45000,
      duration: '2 years',
      description: 'Master program in Painting, Sculpture, and Visual Arts.'
    });

    insertCourse.run({
      name: 'B.Sc. Mathematics',
      department_id: mathDept.lastInsertRowid,
      fee: 40000,
      duration: '3 years',
      description: 'Undergraduate program in Pure and Applied Mathematics.'
    });

    insertCourse.run({
      name: 'M.Sc. Statistics',
      department_id: mathDept.lastInsertRowid,
      fee: 55000,
      duration: '2 years',
      description: 'Master program in Statistical Analysis and Data Modeling.'
    });

    insertCourse.run({
      name: 'B.Sc. Physics',
      department_id: physicsDept.lastInsertRowid,
      fee: 42000,
      duration: '3 years',
      description: 'Undergraduate program in Theoretical and Experimental Physics.'
    });

    insertCourse.run({
      name: 'M.Sc. Quantum Physics',
      department_id: physicsDept.lastInsertRowid,
      fee: 70000,
      duration: '2 years',
      description: 'Master program in Quantum Mechanics and Particle Physics.'
    });

    insertCourse.run({
      name: 'BBA Business Administration',
      department_id: businessDept.lastInsertRowid,
      fee: 60000,
      duration: '3 years',
      description: 'Undergraduate program in Business Management and Administration.'
    });

    insertCourse.run({
      name: 'MBA',
      department_id: businessDept.lastInsertRowid,
      fee: 150000,
      duration: '2 years',
      description: 'Master of Business Administration with specializations in Finance, Marketing, and HR.'
    });

  })();

  console.log('Database seeded successfully!');
} catch (error) {
  console.error('Error seeding database:', error);
  process.exit(1);
}
