const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
        },

        subject: {
            type: String,
            required: true,
        },

        publishedYear: {
            type: Number,
        },

        pages: {
            type: Number,
        },

        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Author",
            required: true,
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Book", bookSchema);