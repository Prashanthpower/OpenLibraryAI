const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authmiddleware");

const {
    createAuthor,
    getAuthors,
    getAuthor,
    updateAuthor,
    deleteAuthor,
} = require("../controller/authorcontroller");

router.post("/", authMiddleware, createAuthor);

router.get("/", getAuthors);

router.get("/:id", getAuthor);

router.put("/:id", authMiddleware, updateAuthor);

router.delete("/:id", authMiddleware, deleteAuthor);

module.exports = router;