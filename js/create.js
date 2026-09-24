import { getExtraBooks, saveExtraBook, validateBookForm } from "./storage.js";

const form = document.getElementById("book-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = validateBookForm(form);
  if (!data) return;

  const nextId =
    Math.max(0, ...getExtraBooks().map((b) => b.id), 100) + 1;

  saveExtraBook({ id: nextId, ...data });
  alert("Book created successfully!");
  window.location.href = "../index.html";
});
