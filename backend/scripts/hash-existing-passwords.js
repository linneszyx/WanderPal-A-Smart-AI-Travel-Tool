const mongoose = require("mongoose");
const User = require("../models/User");
const bcrypt = require("bcrypt");

async function main() {
  await mongoose.connect(process.env.MONGO_URI);
  const users = await User.find({}).lean();
  for (const u of users) {
    if (
      typeof u.password === "string" &&
      (u.password.startsWith("$2a$") ||
        u.password.startsWith("$2b$") ||
        u.password.startsWith("$2y$"))
    ) {
      console.log("skip hashed", u.email);
      continue;
    }
    if (!u.password) {
      console.log("no password for", u.email);
      continue;
    }
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(u.password, salt);
    await User.updateOne({ _id: u._id }, { $set: { password: hash } });
    console.log("hashed", u.email);
  }
  console.log("done");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
