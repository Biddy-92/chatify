import mongoose from "mongoose";
import { faker } from "@faker-js/faker";
import { ENV } from "./lib/env.js";   // 👉 তোমার কাস্টম ENV লোডার
import User from "./models/User.js";
import Message from "./models/Message.js";

async function seed() {
  try {
    if (!ENV.MONGO_URI) {
      console.log("❌ ERROR: MONGO_URI not found! Check .env file and env.js");
      process.exit(1);
    }

    await mongoose.connect(ENV.MONGO_URI);
    console.log("✅ Connected to MongoDB Atlas!");

    await User.deleteMany({});
    await Message.deleteMany({});
    console.log("🧹 Old data cleared.");

    const users = [];

    for (let i = 0; i < 10; i++) {
      const user = await User.create({
        email: faker.internet.email(),
        fullName: faker.person.fullName(),
        password: "123456",  // simple test password
        profilePic: faker.image.avatar()
      });
      users.push(user);
    }

    console.log("👤 10 users created!");

    for (let i = 0; i < 50; i++) {
      const sender = faker.helpers.arrayElement(users);
      let receiver = faker.helpers.arrayElement(users);

      while (receiver._id.toString() === sender._id.toString()) {
        receiver = faker.helpers.arrayElement(users);
      }

      await Message.create({
        senderId: sender._id,
        receiverId: receiver._id,
        text: faker.lorem.sentence(),
      });
    }

    console.log("💬 50 messages created!");
    console.log("🎉 Seeding complete!");

    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
}

seed();
