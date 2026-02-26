const express = require("express");
const router = express.Router();
const { reserveBooks, deleteBook } = require("../controllers/bookController");

router.post("/books", reserveBooks);
router.delete("/books", deleteBook);

module.exports = router;
