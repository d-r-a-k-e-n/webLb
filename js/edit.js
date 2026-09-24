import { getBookById, validateBookForm } from "./storage.js";

const form = document.getElementById("book-form");
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (!id) {
  alert("Book id is missing.");
  window.location.href = "../index.html";
} else {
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

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = validateBookForm(form);
      if (!data) return;

      // Update operation is not required for this lab —
      // only form validation and the Edit page UI.
      alert("Form is valid. Update is not required for this lab.");
      window.location.href = "../index.html";
    });
  }
}
