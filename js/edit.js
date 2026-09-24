import { getBookById, updateBook, validateBookForm } from "./api.js";

const form = document.getElementById("book-form");
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (!id) {
  alert("Book id is missing.");
  window.location.href = "../index.html";
} else {
  try {
    const book = await getBookById(id);

    if (!book) {
      alert("Book not found.");
      window.location.href = "../index.html";
    } else {
      form.id.value = book.id;
      form.title.value = book.title;
      form.description.value = book.description;
      form.price.value = book.price;
      form.image.value = book.image || "";

      form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const data = validateBookForm(form);
        if (!data) return;

        try {
          await updateBook(id, data);
          alert("Book updated successfully!");
          window.location.href = "../index.html";
        } catch {
          alert("Failed to update book.");
        }
      });
    }
  } catch {
    alert("Failed to load book.");
    window.location.href = "../index.html";
  }
}
