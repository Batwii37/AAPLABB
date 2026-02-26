const express = require("express");
const multer = require("multer");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

// fake in-memory database
const games = [];

// upload game (developer)
app.post("/upload-game", upload.single("gameFile"), (req, res) => {
    const { title, description, price, developerId } = req.body;

    const newGame = {
        id: Date.now().toString(),
        title,
        description,
        price: Number(price),
        developerId,
        status: "pending",
        filePath: req.file ? req.file.path : null
    };

    games.push(newGame);

    res.json({
        success: true,
        message: "Game uploaded and awaiting verification."
    });
});

// approve game (admin)
app.post("/approve-game/:id", (req, res) => {
    const game = games.find(g => g.id === req.params.id);
    if (!game) return res.status(404).json({ error: "Not found" });

    game.status = "approved";
    res.json({ success: true });
});

// public store
app.get("/store", (req, res) => {
    const approvedGames = games.filter(g => g.status === "approved");
    res.json(approvedGames);
});

app.listen(3000, () => {
    console.log("Store running on http://localhost:3000");
});
