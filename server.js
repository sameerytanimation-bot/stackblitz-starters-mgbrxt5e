const express = require("express");
const cors = require("cors");
const ytdlp = require("yt-dlp-exec");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/download", async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL required" });
  }

  try {
    const info = await ytdlp(url, {
      dumpSingleJson: true
    });

    res.json({
      success: true,
      title: info.title,
      download: info.url
    });

  } catch (err) {
    res.json({
      success: false,
      error: "Extraction failed"
    });
  }
});

app.get("/", (req, res) => {
  res.send("Backend Running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running");
});