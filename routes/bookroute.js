const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authmiddleware");

const {

    createBook,
    getBooks,
    getBook,
    searchByAuthor,
    updateBook,
    deleteBook,

} = require("../controller/bookcontroller");

router.post("/", authMiddleware, createBook);

router.get("/", getBooks);

router.get("/search/author", searchByAuthor);

router.get("/:id", getBook);

router.put("/:id", authMiddleware, updateBook);

router.delete("/:id", authMiddleware, deleteBook);

module.exports = router;