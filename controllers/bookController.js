const Book = require("../models/Book");

const reserveBooks = async (req, res) => {
  try {
    const { bookIds } = req.body;
  if (!bookIds )return res.status(400).json({ msg: "Invalid " });

    const result = await Book.updateMany(
      { _id: { $in: bookIds } }, 
      { $set: { isAvailable: false } }
    );

  res.status(200) .json({ msg: "Books reserved successfully", count: reservedCount });

  } catch (error) {
     res.status(500).json({ msg: "Server Error", error: error.message });
  }};
  


const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    
    const deletedBook = await Book.findByIdAndDelete(id);


    if (!deletedBook) {
      return res.status(404).json({ msg: "Book not found" });
    }

 
    res.status(200).json({ msg: "Book deleted successfully" });
    
  } catch (error) {
 
    res.status(500).json({ msg: "Server error", error: error.message });
  }
};


module.exports = { reserveBooks, deleteBook };
