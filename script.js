const items = document.getElementById("items");
const title = document.getElementById("title");
const sort = document.getElementById("sort");
const search = document.getElementById("search");
const totalPrice = document.getElementById("total-price");


async function getData() {
  const res = await fetch("data.json");
  return res.json();
}

const data = await getData();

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
          <img src="${item.image || "https://media.istockphoto.com/id/495477978/photo/open-book.jpg?s=612x612&w=0&k=20&c=vwJ6__M7CVPdjkQFUv9j2pr7QJiQ9bWW_5jXjR9TcjY="}" alt="${item.title}" class="card__img">
          <h2>${item.title}</h2>
          <p>Description: ${item.description}</p>
          <p>Price: ${item.price}$</p>

          <div class="card__footer">
              <button class="card__button edit">Edit</button>
              <button class="card__button delete">Delete</button>
          </div>
      </div>
    `;
  });
}

function updateList() {
  renderItems(getFilteredData());
}

search.addEventListener("click", (e) => {
  e.preventDefault();
  updateList();
});

sort.addEventListener("change", updateList);

title.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    updateList();
  }
});

updateList();
