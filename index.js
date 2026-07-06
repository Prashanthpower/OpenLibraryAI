const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authroute");
const authorRoutes = require("./routes/authorroute");
const bookRoutes = require("./routes/bookroute");

const app = express();

app.use(express.json());

connectDB();

app.get("/", (req, res) => {

    res.send("Open Library API Running");

});

app.use("/api/auth", authRoutes);
app.use("/api/authors", authorRoutes);
app.use("/api/books", bookRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {

    console.log(`Server running on ${PORT}`);

});