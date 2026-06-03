import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { supabase } from "../config/supabase.js";

dotenv.config();

const seedUsers = [
  {
    full_name: "System Admin",
    email: "admin@ubnavigator.com",
    password: "Admin@123",
    role: "admin"
  },
  {
    full_name: "Seed Lecturer",
    email: "lecturer@ubnavigator.com",
    password: "Lecturer@123",
    role: "lecturer"
  }
];

async function main() {
  for (const user of seedUsers) {
    const password_hash = await bcrypt.hash(user.password, 10);
    const { error } = await supabase.from("users").upsert(
      {
        full_name: user.full_name,
        email: user.email,
        password_hash,
        role: user.role,
        status: "active"
      },
      { onConflict: "email" }
    );

    if (error) {
      throw new Error(`Failed to seed ${user.email}: ${error.message}`);
    }

    console.log(`Seeded ${user.role}: ${user.email}`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
