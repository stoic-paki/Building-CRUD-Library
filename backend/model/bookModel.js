import mongoose from "mongoose";

// creating a book schema

const bookSchema = new mongoose.Schema({
    BookName: {
        type: String,
        required: true
    },
    BookTitle: {
        type: String,
        required: true
    },
    AuthorName: {
        type: String,
        required: true
    },
    SellingPrice: {
        type: Number,
        required: true
    },
    PublishDate: {
        type: String,
        required: true
    }
},
    { timestamps: true });

// creating a book model

const Book = mongoose.model("Crud_collection", bookSchema);

export default Book;