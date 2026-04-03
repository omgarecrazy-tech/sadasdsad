import express from "express";

const app = express();

// 🔥 PUT YOUR DISCORD WEBHOOK HERE
const webhook = "https://discord.com/api/webhooks/1489678182247436350/H0fIaRnwDi6q4f9DxaXyEeF8OlIGNoNRJD46fJplICbJtehz8LmQI9KquQ7rfZSdwb0Z";

app.get("/", async (req, res) => {
  try {
    // ✅ Get real IP
    let ip =
      req.headers["x-forwarded-for"]?.split(",")[0] ||
      req.socket.remoteAddress ||
      "";

    // ✅ Fix IPv6 format (::ffff:123.123.123.123)
    if (ip.includes("::ffff:")) {
      ip = ip.split("::ffff:")[1];
    }

    console.log("Visitor IP:", ip);

    // ✅ Try to get location (optional, won’t break if fails)
    let country = "Unknown";
    let city = "Unknown";

    try {
      const geo = await fetch(`https://ipapi.co/${ip}/json/`)
        .then(res => res.json());

      country = geo.country_name || "Unknown";
      city = geo.city || "Unknown";

      console.log("Geo:", geo);
    } catch (e) {
      console.log("Geo failed");
    }

    // ✅ Send to Discord webhook
    await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        content: `IP: ${ip} | ${country} | ${city}`
      })
    });

    res.send("Site working ✅");
  } catch (err) {
    console.log("ERROR:", err);
    res.send("Error ❌");
  }
});

// Railway uses dynamic port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));