const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());

// ===== GANTI DATA ANTARES SESUAI PUNYAMU =====
const API_KEY = "6ffbda46c03efc11:e2af39fb5fb8d13e";
const APP_NAME = "ddfsdfs";
const DEVICE_NAME = "ESP32-dht22";
const CONTAINER = "Data";   // biasanya bernama "data", cek di dashboard Antares
// =============================================

app.get("/Data", async (req, res) => {
  try {
    const url = `https://platform.antares.id:8443/~/antares-cse/antares-id/${APP_NAME}/${DEVICE_NAME}/${CONTAINER}/la`;

    console.log("🔗 Fetching:", url);

    const response = await fetch(url, {
      headers: {
        "X-M2M-Origin": API_KEY,
        "Accept": "application/json",
      },
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("❌ Error:", text);
      return res.status(response.status).json({ error: text });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("🔥 Fetch error:", error.toString());
    res.status(500).json({ error: error.toString() });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Proxy running at http://localhost:${PORT}`);
});
