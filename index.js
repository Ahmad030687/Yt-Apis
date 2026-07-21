const express = require("express");
const ytdl = require("@distube/ytdl-core");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Root Route
app.get("/", (req, res) => {
    res.json({
        status: true,
        message: "🦅 RDX Media Extraction API Server Online ⚡",
        author: "Ahmad Ali Safdar",
        endpoints: {
            mp3: "/download/ytmp3?url=YOUTUBE_URL",
            mp4: "/download/ytmp4?url=YOUTUBE_URL"
        }
    });
});

// MP3 Downloader Endpoint
app.get("/download/ytmp3", async (req, res) => {
    try {
        const videoUrl = req.query.url;
        if (!videoUrl || !ytdl.validateURL(videoUrl)) {
            return res.status(400).json({ status: false, error: "Valid YouTube URL required" });
        }

        const info = await ytdl.getInfo(videoUrl);
        const format = ytdl.chooseFormat(info.formats, {
            filter: "audioonly",
            quality: "highestaudio"
        });

        if (!format || !format.url) {
            return res.status(500).json({ status: false, error: "Could not extract audio stream" });
        }

        return res.json({
            status: true,
            result: format.url,
            title: info.videoDetails.title,
            duration: info.videoDetails.lengthSeconds,
            author: info.videoDetails.author.name
        });

    } catch (error) {
        return res.status(500).json({ status: false, error: error.message });
    }
});

// MP4 Video Downloader Endpoint
app.get("/download/ytmp4", async (req, res) => {
    try {
        const videoUrl = req.query.url;
        if (!videoUrl || !ytdl.validateURL(videoUrl)) {
            return res.status(400).json({ status: false, error: "Valid YouTube URL required" });
        }

        const info = await ytdl.getInfo(videoUrl);
        const format = ytdl.chooseFormat(info.formats, {
            filter: "audioandvideo",
            quality: "highestvideo"
        });

        if (!format || !format.url) {
            return res.status(500).json({ status: false, error: "Could not extract video stream" });
        }

        return res.json({
            status: true,
            result: format.url,
            title: info.videoDetails.title,
            duration: info.videoDetails.lengthSeconds,
            author: info.videoDetails.author.name
        });

    } catch (error) {
        return res.status(500).json({ status: false, error: error.message });
    }
});

// Koyeb automatically assigns a PORT variable
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`🚀 RDX API Running on port ${PORT}`);
});

