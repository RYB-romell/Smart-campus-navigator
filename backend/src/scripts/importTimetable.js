import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import csv from "csv-parser";
import { supabase } from "../config/supabase.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "../../..");
const batchSize = Number(process.env.CSV_BATCH_SIZE || 500);

const sourceFiles = {
  schedules: "schedules_clean.csv",
  venues: "venues.csv",
  courses: "courses.csv"
};

function emptyToNull(value) {
  if (value === undefined || value === null) return null;
  const text = String(value).trim();
  return text === "" ? null : text;
}

function toInteger(value) {
  const text = emptyToNull(value);
  if (text === null) return null;
  const number = Number.parseInt(text, 10);
  return Number.isNaN(number) ? null : number;
}

function toNumeric(value) {
  const text = emptyToNull(value);
  if (text === null) return null;
  const number = Number.parseFloat(text);
  return Number.isNaN(number) ? null : number;
}

function toDate(value) {
  const text = emptyToNull(value);
  if (!text) return null;

  const match = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!match) return text;

  const [, day, month, year] = match;
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

function normalizeCode(value) {
  const text = emptyToNull(value);
  return text ? text.toUpperCase() : null;
}

function resolveCsv(filename) {
  const inData = path.join(projectRoot, "data", filename);
  const inRoot = path.join(projectRoot, filename);

  if (fs.existsSync(inData)) return inData;
  if (fs.existsSync(inRoot)) return inRoot;

  throw new Error(`CSV file not found: data/${filename}`);
}

function readCsv(filename) {
  const filePath = resolveCsv(filename);

  return new Promise((resolve, reject) => {
    const rows = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => rows.push(row))
      .on("end", () => resolve(rows))
      .on("error", reject);
  });
}

async function upsertInBatches(table, rows, onConflict) {
  let imported = 0;

  for (let index = 0; index < rows.length; index += batchSize) {
    const batch = rows.slice(index, index + batchSize);
    const { error } = await supabase.from(table).upsert(batch, { onConflict });

    if (error) {
      throw new Error(`${table} import failed: ${error.message}`);
    }

    imported += batch.length;
    console.log(`Imported ${imported}/${rows.length} ${table}`);
  }
}

function mapVenue(row) {
  return {
    venue_id: emptyToNull(row.venue_id),
    venue_name: emptyToNull(row.venue_name),
    building_guess: emptyToNull(row.building_guess),
    room_type_guess: emptyToNull(row.room_type_guess),
    capacity: toInteger(row.capacity),
    map_x: toNumeric(row.map_x),
    map_y: toNumeric(row.map_y),
    description: emptyToNull(row.description),
    venue_type: emptyToNull(row.room_type_guess)
  };
}

function mapCourse(row) {
  return {
    course_id: emptyToNull(row.course_id),
    course_code: normalizeCode(row.course_code),
    course_prefix: emptyToNull(row.course_prefix),
    course_level: emptyToNull(row.course_level),
    course_name: emptyToNull(row.course_name),
    faculty_school: emptyToNull(row.faculty_school),
    department: emptyToNull(row.department),
    program: emptyToNull(row.program)
  };
}

function mapSchedule(row) {
  return {
    schedule_id: emptyToNull(row.schedule_id),
    faculty_school: emptyToNull(row.faculty_school),
    department: emptyToNull(row.department),
    program: emptyToNull(row.program),
    course_code: normalizeCode(row.course_code),
    course_prefix: emptyToNull(row.course_prefix),
    course_level: emptyToNull(row.course_level),
    day: emptyToNull(row.day)?.toUpperCase(),
    day_order: toInteger(row.day_order),
    start_time: emptyToNull(row.start_time),
    end_time: emptyToNull(row.end_time),
    time_range: emptyToNull(row.time_range),
    venue_name: emptyToNull(row.venue_name),
    lecturer_name: emptyToNull(row.lecturer_name),
    academic_year: emptyToNull(row.academic_year),
    semester: emptyToNull(row.semester),
    pdf_page: toInteger(row.pdf_page),
    printed_page: toInteger(row.printed_page),
    document_date: toDate(row.document_date)
  };
}

function filterRequired(rows, requiredColumns) {
  return rows.filter((row) => requiredColumns.every((column) => row[column] !== null && row[column] !== undefined && row[column] !== ""));
}

function dedupeByKey(rows, key) {
  const uniqueRows = new Map();

  for (const row of rows) {
    const value = row[key];
    if (!value || uniqueRows.has(value)) continue;
    uniqueRows.set(value, row);
  }

  return Array.from(uniqueRows.values());
}

async function main() {
  const [venueRows, courseRows, scheduleRows] = await Promise.all([
    readCsv(sourceFiles.venues),
    readCsv(sourceFiles.courses),
    readCsv(sourceFiles.schedules)
  ]);

  const venues = filterRequired(venueRows.map(mapVenue), ["venue_name"]);
  const courses = dedupeByKey(filterRequired(courseRows.map(mapCourse), ["course_code"]), "course_code");
  const schedules = filterRequired(scheduleRows.map(mapSchedule), ["schedule_id", "course_code", "day", "start_time", "end_time", "venue_name"]);

  console.log(`Preparing import: ${venues.length} venues, ${courses.length} courses, ${schedules.length} schedules.`);

  await upsertInBatches("venues", venues, "venue_name");
  await upsertInBatches("courses", courses, "course_code");
  await upsertInBatches("schedules", schedules, "schedule_id");

  await supabase.from("activity_log").insert({
    action: "csv_import_completed",
    metadata: { venues: venues.length, courses: courses.length, schedules: schedules.length }
  });

  console.log("CSV import completed successfully.");
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
