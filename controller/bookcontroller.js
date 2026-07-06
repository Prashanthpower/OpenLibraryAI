const Book = require("../models/Book");
const Author = require("../models/Author");

// CREATE BOOK

const createBook = async (req, res) => {

    try {

        const {
            title,
            description,
            subject,
            publishedYear,
            pages,
            author,
        } = req.body;

        if (!title || !description || !subject || !author) {

            return res.status(400).json({
                success: false,
                message: "Please fill all required fields",
            });

        }

        // Check if Author exists

        const authorExists = await Author.findById(author);

        if (!authorExists) {

            return res.status(404).json({
                success: false,
                message: "Author not found",
            });

        }

        const book = await Book.create({

            title,
            description,
            subject,
            publishedYear,
            pages,
            author,
            createdBy: req.user.id,

        });

        res.status(201).json({

            success: true,
            message: "Book Created Successfully",
            book,

        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};



// GET ALL BOOKS

const getBooks = async (req, res) => {

    try {

        const { title, subject, page = 1, limit = 5 } = req.query;

        let filter = {};

        // Search by Title

        if (title) {

            filter.title = {
                $regex: title,
                $options: "i",
            };

        }

        // Filter by Subject

        if (subject) {

            filter.subject = subject;

        }

        const books = await Book.find(filter)
            .populate("author", "name country")
            .populate("createdBy", "name email")
            .skip((page - 1) * limit)
            .limit(Number(limit));

        const totalBooks = await Book.countDocuments(filter);

        res.status(200).json({

            success: true,

            totalBooks,

            currentPage: Number(page),

            totalPages: Math.ceil(totalBooks / limit),

            books,

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};



// GET BOOK BY ID

const getBook = async (req, res) => {

    try {

        const book = await Book.findById(req.params.id)
            .populate("author")
            .populate("createdBy", "name email");

        if (!book) {

            return res.status(404).json({

                success: false,
                message: "Book Not Found",

            });

        }

        res.json(book);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};


const searchByAuthor = async (req, res) => {

    try {

        const { author } = req.query;

        const authors = await Author.find({

            name: {

                $regex: author,

                $options: "i",

            },

        });

        const authorIds = authors.map((a) => a._id);

        const books = await Book.find({

            author: {

                $in: authorIds,

            },

        }).populate("author");

        res.status(200).json({

            success: true,

            books,

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};



// UPDATE BOOK

const updateBook = async (req, res) => {

    try {

        const book = await Book.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true,
            }

        );

        res.json(book);

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message,

        });

    }

};




// DELETE BOOK

const deleteBook = async (req, res) => {

    try {

        await Book.findByIdAndDelete(req.params.id);

        res.json({

            success: true,
            message: "Book Deleted Successfully",

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message,

        });

    }

};

module.exports = {

    createBook,
    getBooks,
    getBook,
    searchByAuthor,
    updateBook,
    deleteBook,
    

};