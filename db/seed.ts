import "dotenv/config";
import { db } from "./index";
import { exercises } from "./schema";

const commonExercises = [
  // Chest
  "Bench Press",
  "Incline Bench Press",
  "Decline Bench Press",
  "Dumbbell Press",
  "Incline Dumbbell Press",
  "Chest Fly",
  "Cable Fly",
  "Push-up",

  // Back
  "Deadlift",
  "Barbell Row",
  "Dumbbell Row",
  "Pull-up",
  "Chin-up",
  "Lat Pulldown",
  "Seated Cable Row",
  "T-Bar Row",

  // Shoulders
  "Overhead Press",
  "Dumbbell Shoulder Press",
  "Lateral Raise",
  "Front Raise",
  "Rear Delt Fly",
  "Face Pull",
  "Shrug",

  // Legs
  "Squat",
  "Front Squat",
  "Leg Press",
  "Romanian Deadlift",
  "Leg Curl",
  "Leg Extension",
  "Calf Raise",
  "Lunge",
  "Bulgarian Split Squat",

  // Arms
  "Bicep Curl",
  "Hammer Curl",
  "Preacher Curl",
  "Tricep Pushdown",
  "Tricep Extension",
  "Skull Crusher",
  "Dip",

  // Core
  "Plank",
  "Crunch",
  "Leg Raise",
  "Ab Wheel Rollout",
  "Cable Crunch",
];

async function seed() {
  console.log("Seeding exercises...");

  for (const name of commonExercises) {
    await db
      .insert(exercises)
      .values({ name })
      .onConflictDoNothing();
  }

  console.log(`Seeded ${commonExercises.length} exercises`);
}

seed()
  .then(() => {
    console.log("Seeding complete");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  });
