import bcrypt from "bcryptjs";
import User from "../models/User.js";

const DEMO_USER = {
  name: "Demo Student",
  email: "demo@nextstepgermany.example",
  password: "demopass123",
};

async function getOrCreateDemoUser() {
  let user = await User.findOne({ email: DEMO_USER.email }).select("+password");

  if (!user) {
    const hashedPassword = await bcrypt.hash(DEMO_USER.password, 10);
    user = await User.create({
      name: DEMO_USER.name,
      email: DEMO_USER.email,
      password: hashedPassword,
    });
  }

  return user;
}

function formatSettingsResponse(user) {
  return {
    name: user.name,
    email: user.email,
  };
}

export async function getSettings(req, res) {
  try {
    const user = await getOrCreateDemoUser();
    res.json(formatSettingsResponse(user));
  } catch (error) {
    console.error("GET /api/settings error:", error);
    res.status(500).json({ message: "Failed to load settings" });
  }
}

export async function updateSettings(req, res) {
  try {
    const user = await getOrCreateDemoUser();
    const { name, email, password } = req.body;

    user.name = name;
    user.email = email;
    user.password = await bcrypt.hash(password, 10);

    await user.save();
    res.json(formatSettingsResponse(user));
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email is already in use" });
    }

    console.error("PUT /api/settings error:", error);
    res.status(500).json({ message: "Failed to save settings" });
  }
}
