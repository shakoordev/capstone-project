import User from "../models/User.js";

const DEMO_USER = {
  name: "Demo Student",
  email: "demo@nextstepgermany.example",
};

async function getOrCreateDemoUser() {
  let user = await User.findOne({ email: DEMO_USER.email });

  if (!user) {
    user = await User.create(DEMO_USER);
  }

  return user;
}

function formatSettingsResponse(user) {
  return {
    name: user.name,
    email: user.email,
    fieldOfStudy: user.settings?.fieldOfStudy ?? "",
    preferredCities: user.settings?.preferredCities ?? [],
    germanLevel: user.settings?.germanLevel ?? "A1",
    intakeSemester: user.settings?.intakeSemester ?? "",
    emailNotifications: user.settings?.emailNotifications ?? true,
    deadlineReminders: user.settings?.deadlineReminders ?? true,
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
    const {
      name,
      email,
      fieldOfStudy,
      preferredCities,
      germanLevel,
      intakeSemester,
      emailNotifications,
      deadlineReminders,
    } = req.body;

    user.name = name;
    user.email = email;
    user.settings = {
      fieldOfStudy: fieldOfStudy ?? "",
      preferredCities: preferredCities ?? [],
      germanLevel: germanLevel ?? "A1",
      intakeSemester: intakeSemester ?? "",
      emailNotifications: emailNotifications ?? true,
      deadlineReminders: deadlineReminders ?? true,
    };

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
