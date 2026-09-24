import { getAllBooks } from "./storage.js";

const items = document.getElementById("items");
const title = document.getElementById("title");
const sort = document.getElementById("sort");
const searchForm = document.getElementById("search-form");
const totalPrice = document.getElementById("total-price");

const DEFAULT_IMAGE =
  "https://media.istockphoto.com/id/495477978/photo/open-book.jpg?s=612x612&w=0&k=20&c=vwJ6__M7CVPdjkQFUv9j2pr7QJiQ9bWW_5jXjR9TcjY=";

const data = await getAllBooks();

function getFilteredData() {
  const query = title.value.toLowerCase().trim();
  let list = data.filter((item) => item.title.toLowerCase().includes(query));

  if (sort.value === "asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sort.value === "desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  }

  return list;
}

function calcTotal(list) {
  return list.reduce((sum, item) => sum + item.price, 0);
}

function renderItems(list) {
  items.innerHTML = "";
  totalPrice.textContent = calcTotal(list).toFixed(2);

  if (list.length === 0) {
    items.innerHTML = "<p>Нічого не знайдено</p>";
    return;
  }

  list.forEach((item) => {
    items.innerHTML += `
      <div class="card">
          <img src="${item.image || DEFAULT_IMAGE}" alt="${item.title}" class="card__img">
          <h2>${item.title}</h2>
          <p>Description: ${item.description}</p>
          <p>Price: ${item.price}$</p>

          <div class="card__footer">
              <a href="pages/edit.html?id=${item.id}" class="card__button edit">Edit</a>
              <button type="button" class="card__button delete" disabled title="Delete is not required for this lab">Delete</button>
          </div>
      </div>
    `;
  });
}

function updateList() {
  renderItems(getFilteredData());
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  updateList();
});

sort.addEventListener("change", updateList);

updateList();
