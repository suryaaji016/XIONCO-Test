require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

async function callGeminiAPI(message, modelName, apiVersion = "v1beta") {
  const url = `https://generativelanguage.googleapis.com/${apiVersion}/models/${modelName}:generateContent?key=${GEMINI_API_KEY}`;

  const requestBody = {
    contents: [
      {
        parts: [
          {
            text: message,
          },
        ],
      },
    ],
  };

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(
      errorData.error?.message || `HTTP error! status: ${response.status}`
    );
  }

  const data = await response.json();
  const text =
    data.candidates?.[0]?.content?.parts?.[0]?.text || "Tidak ada respons";

  return { text, modelName };
}

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!GEMINI_API_KEY || GEMINI_API_KEY === "YOUR_GEMINI_API_KEY_HERE") {
      return res.status(500).json({
        error:
          "Gemini API key belum dikonfigurasi. Silakan isi GEMINI_API_KEY di file .env",
      });
    }
    const modelsToTry = [
      ["gemini-2.5-flash", "v1beta"],
      ["gemini-2.5-pro", "v1beta"],
      ["gemini-2.0-flash", "v1beta"],
      ["gemini-flash-latest", "v1beta"],
      ["gemini-pro-latest", "v1beta"],
    ];

    let lastError = null;

    for (const [modelName, apiVersion] of modelsToTry) {
      try {
        console.log(`Mencoba model: ${modelName} (${apiVersion})`);
        const result = await callGeminiAPI(message, modelName, apiVersion);
        console.log(`✓ Berhasil dengan model: ${modelName}`);

        return res.json({
          success: true,
          response: result.text,
          model: modelName,
        });
      } catch (error) {
        console.log(
          `✗ Model ${modelName} gagal:`,
          error.message.substring(0, 80)
        );
        lastError = error;
        continue;
      }
    }

    throw lastError || new Error("Semua model gagal");
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      error: "Terjadi kesalahan saat memproses permintaan",
      details: error.message,
    });
  }
});

app.get("/api/health", (req, res) => {
  const apiKeyConfigured =
    GEMINI_API_KEY && GEMINI_API_KEY !== "YOUR_GEMINI_API_KEY_HERE";

  res.json({
    status: "OK",
    apiKeyConfigured: apiKeyConfigured,
    message: apiKeyConfigured
      ? "Server siap digunakan"
      : "API key belum dikonfigurasi",
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
  console.log(`API key configured: ${GEMINI_API_KEY ? "Yes" : "No"}`);
});
