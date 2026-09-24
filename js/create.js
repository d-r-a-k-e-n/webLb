import { createBook, validateBookForm } from "./api.js";

const form = document.getElementById("book-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = validateBookForm(form);
  if (!data) return;

  try {
    await createBook(data);
    alert("Book created successfully!");
    window.location.href = "../index.html";
  } catch {
    alert("Failed to create book.");
  }
});
