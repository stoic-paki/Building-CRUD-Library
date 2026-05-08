import Book from '../model/bookModel.js'; // ← add .js extension

const handleBookStoreController = async (req, res) => {
    try {
        const body = req.body;
        console.log("Received book data:", body); // Debug log
        if (!body.BookName || !body.BookTitle || !body.AuthorName || !body.SellingPrice || !body.PublishDate) {
            return res.status(400).json({ message: "All fields are required", success: false });
        }

        const newBook = await Book.create(body); // ← use Book.create() not insertOne()
        console.log("Book stored successfully:", newBook); // Debug log
        res.status(201).json({ message: "Book added successfully", success: true, data: newBook, id: newBook?._id });

    } catch (error) {
        res.status(500).json({ message: "Error storing book data", error: error.message });
        console.error("Error storing book data:", error);
    }
};

export { handleBookStoreController };