
require("dotenv").config();
const express = require("express");
const path = require("path");
const multer = require("multer");
const Song = require("./models/song");
const connectDB = require("./config/db");
const cloudinary = require("./config/cloudinary");
const app = express();



app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

const storage = multer.memoryStorage();

const upload = multer({
    storage: storage,

    fileFilter: function (req, file, cb) {
        if (file.mimetype === "audio/mpeg") {
            cb(null, true);
        } else {
            cb(new Error("Only MP3 files are allowed"));
        }
    },

    limits: {
        fileSize: 10 * 1024 * 1024
    }
});
// Upload audio buffer to Cloudinary
const uploadToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                resource_type: "video",
                folder: "spotify_songs",
                format: "mp3"
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }
                resolve(result);
            }
        );
        stream.end(fileBuffer);
    });
};

// // Home route
// app.get("/", (req, res) => {
//     res.send("Spotify Backend Running 🎵");
// });
app.post("/upload", upload.single("song"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload an MP3 file"
            });
        }
        const result = await uploadToCloudinary(req.file.buffer);

        const newSong = new Song({
            title: req.body.title,
            artist: req.body.artist,
            audioUrl: result.secure_url,
            publicId: result.public_id
        });

        await newSong.save();

        res.status(201).json({
            message: "Song uploaded successfully",
            song: newSong
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

app.get("/songs", async (req, res) => {
    try {
        const songs = await Song.find();

        res.status(200).json({
            message: "Songs fetched successfully",
            songs: songs
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

app.get("/songs/:id", async (req, res) => {
    try {
        const song = await Song.findById(req.params.id);
        if (!song) {
            return res.status(404).json({
                message: "Song not found"
            });
        }
        res.status(200).json({
            song: song
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        return res.status(400).json({
            message: err.message
        });
    }
    if (err) {
        return res.status(400).json({
            message: err.message
        });
    }
    next();
});

// Start server after MongoDB connection
const PORT = 4444;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
