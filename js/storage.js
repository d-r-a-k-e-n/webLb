const STORAGE_KEY = "books_extra";

export async function getBaseData() {
  const res = await fetch(new URL("../data/data.json", import.meta.url));
  return res.json();
}

export function getExtraBooks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveExtraBook(book) {
  const list = getExtraBooks();
  list.push(book);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export async function getAllBooks() {
  const base = await getBaseData();
  return [...base, ...getExtraBooks()];
}

export async function getBookById(id) {
  const books = await getAllBooks();
  return books.find((book) => String(book.id) === String(id));
}

export function validateBookForm(form) {
  const title = form.title.value.trim();
  const description = form.description.value.trim();
  const price = Number(form.price.value);
  const image = form.image.value.trim();

  if (!title || title.length < 2) {
    alert("Title must be at least 2 characters.");
    return null;
  }

  if (!description || description.length < 10) {
    alert("Description must be at least 10 characters.");
    return null;
  }

  if (!form.price.value || Number.isNaN(price) || price <= 0) {
    alert("Price must be a number greater than 0.");
    return null;
  }

  if (image) {
    try {
      const url = new URL(image);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        alert("Image URL must start with http:// or https://");
        return null;
      }
    } catch {
      alert("Image URL is invalid.");
      return null;
    }
  }

  if (!form.checkValidity()) {
    alert("Please fill in all required fields correctly.");
    form.reportValidity();
    return null;
  }

  return {
    title,
    description,
    price,
    image: image || undefined,
  };
}
