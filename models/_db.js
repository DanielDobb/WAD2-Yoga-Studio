// models/_db.js
import Datastore from "nedb-promises";
import path from "path";
import { fileURLToPath } from "url";
import { promises as fs } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Always resolve relative to this file so seeding and server hit the SAME files
const dbDir = path.join(__dirname, "../db");

export const usersDb = Datastore.create({
  filename: path.join(dbDir, "users.db"),
  autoload: true,
});
export const coursesDb = Datastore.create({
  filename: path.join(dbDir, "courses.db"),
  autoload: true,
});
export const sessionsDb = Datastore.create({
  filename: path.join(dbDir, "sessions.db"),
  autoload: true,
});
export const bookingsDb = Datastore.create({
  filename: path.join(dbDir, "bookings.db"),
  autoload: true,
});

// Call this once at startup (server + seed)
export async function initDb() {
  await fs.mkdir(dbDir, { recursive: true });
  // Ensure helpful indexes are ready before we insert
  await usersDb.ensureIndex({ fieldName: "email", unique: true });
  await sessionsDb.ensureIndex({ fieldName: "courseId" });

  // --- NEW: AUTO-SEED TEST DATA ---
  const count = await coursesDb.count({});
  if (count === 0) {
    console.log("Empty database detected. Injecting test courses...");

    // Create Course 1
    const course1 = await coursesDb.insert({
      title: "Beginner Vinyasa Flow",
      level: "beginner",
      type: "WEEKLY_BLOCK",
      allowDropIn: true,
      // Setting dates to tomorrow and next month
      startDate: new Date(Date.now() + 86400000).toISOString(), 
      endDate: new Date(Date.now() + 86400000 * 30).toISOString(),
      description: "A gentle introduction to Vinyasa yoga. Perfect for complete beginners.",
      price: 50
    });

    // Create Course 2
    const course2 = await coursesDb.insert({
      title: "Advanced Ashtanga Workshop",
      level: "advanced",
      type: "WEEKEND_WORKSHOP",
      allowDropIn: false,
      startDate: new Date(Date.now() + 86400000 * 7).toISOString(),
      endDate: new Date(Date.now() + 86400000 * 9).toISOString(),
      description: "An intensive weekend focusing on the primary series. Not for beginners.",
      price: 120
    });

    // Create a Session for Course 1
    await sessionsDb.insert({
      courseId: course1._id,
      startDateTime: new Date(Date.now() + 86400000).toISOString(),
      endDateTime: new Date(Date.now() + 86400000 + 3600000).toISOString(),
      capacity: 20,
      bookedCount: 0
    });

    console.log("Test data successfully injected!");
  }
}
