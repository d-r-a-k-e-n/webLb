import express from "express";
import cors from "cors";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, "..");
const dataPath = path.join(rootDir, "data", "data.json");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(rootDir));

async function readBooks() {
  const raw = await fs.readFile(dataPath, "utf-8");
  return JSON.parse(raw);
}

async function writeBooks(books) {
  await fs.writeFile(dataPath, JSON.stringify(books, null, 2), "utf-8");
}

function nextId(books) {
  return books.length ? Math.max(...books.map((b) => Number(b.id))) + 1 : 1;
}

app.get("/api/books", async (_req, res) => {
  try {
    const books = await readBooks();
    res.json(books);
  } catch {
    res.status(500).json({ error: "Failed to read books" });
  }
});

app.get("/api/books/:id", async (req, res) => {
  try {
    const books = await readBooks();
    const book = books.find((b) => String(b.id) === String(req.params.id));

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(book);
  } catch {
    res.status(500).json({ error: "Failed to read book" });
  }
});

app.post("/api/books", async (req, res) => {
  try {
    const { title, description, price, image } = req.body;

    if (!title || !description || price == null) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const books = await readBooks();
    const book = {
      id: nextId(books),
      title: String(title).trim(),
      description: String(description).trim(),
      price: Number(price),
    };

    if (image) book.image = String(image).trim();

    books.push(book);
    await writeBooks(books);

    res.status(201).json(book);
  } catch {
    res.status(500).json({ error: "Failed to create book" });
  }
});

app.put("/api/books/:id", async (req, res) => {
  try {
    const books = await readBooks();
    const index = books.findIndex((b) => String(b.id) === String(req.params.id));

    if (index === -1) {
      return res.status(404).json({ error: "Book not found" });
    }

    const { title, description, price, image } = req.body;

    if (!title || !description || price == null) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const updated = {
      id: books[index].id,
      title: String(title).trim(),
      description: String(description).trim(),
      price: Number(price),
    };

    if (image) updated.image = String(image).trim();

    books[index] = updated;
    await writeBooks(books);

    res.json(updated);
  } catch {
    res.status(500).json({ error: "Failed to update book" });
  }
});

app.delete("/api/books/:id", async (req, res) => {
  try {
    const books = await readBooks();
    const index = books.findIndex((b) => String(b.id) === String(req.params.id));

    if (index === -1) {
      return res.status(404).json({ error: "Book not found" });
    }

    const [removed] = books.splice(index, 1);
    await writeBooks(books);

    res.json(removed);
  } catch {
    res.status(500).json({ error: "Failed to delete book" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
