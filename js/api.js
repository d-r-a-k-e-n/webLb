const API_URL = "/api/books";

export async function getAllBooks() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to load books");
  return res.json();
}

export async function getBookById(id) {
  const res = await fetch(`${API_URL}/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to load book");
  return res.json();
}

export async function createBook(book) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });

  if (!res.ok) throw new Error("Failed to create book");
  return res.json();
}

export async function updateBook(id, book) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });

  if (!res.ok) throw new Error("Failed to update book");
  return res.json();
}

export async function deleteBook(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete book");
  return res.json();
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

  const data = { title, description, price };
  if (image) data.image = image;
  return data;
}
