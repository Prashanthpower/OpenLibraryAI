const Author = require("../models/Author");

// CREATE AUTHOR

const createAuthor = async (req, res) => {
    try {

        const { name, bio, birthYear, country } = req.body;

        const author = await Author.create({
            name,
            bio,
            birthYear,
            country,
            createdBy: req.user.id,
        });

        res.status(201).json({
            success: true,
            message: "Author Created Successfully",
            author,
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
};

// GET ALL AUTHORS

const getAuthors = async (req, res) => {

    try {

        const authors = await Author.find().populate("createdBy", "name email");

        res.status(200).json(authors);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

// GET AUTHOR BY ID

const getAuthor = async (req, res) => {

    try {

        const author = await Author.findById(req.params.id);

        if (!author) {
            return res.status(404).json({
                message: "Author Not Found",
            });
        }

        res.json(author);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

// UPDATE AUTHOR

const updateAuthor = async (req, res) => {
    try {

        const author = await Author.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!author) {
            return res.status(404).json({
                success: false,
                message: "Author Not Found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Author Updated Successfully",
            author,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// DELETE AUTHOR

const deleteAuthor = async (req, res) => {

    try {

        await Author.findByIdAndDelete(req.params.id);

        res.json({
            message: "Author Deleted Successfully",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }

};

module.exports = {
    createAuthor,
    getAuthors,
    getAuthor,
    updateAuthor,
    deleteAuthor,
};