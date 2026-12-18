const list = document.getElementById("homework-list");
const input = document.getElementById("new-homework");
const addButton = document.getElementById("add-button");

function render(items) {
  list.innerHTML = "";

  items.forEach((item) => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = item.title;

    const editButton = document.createElement("button");
    editButton.textContent = "แก้ไข";
    editButton.addEventListener("click", () => {
      const newTitle = prompt("แก้ไขการบ้าน", item.title);
      if (newTitle && newTitle.trim()) {
        fetch(`/api/items/${item.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: newTitle.trim() })
        }).then(loadItems);
      }
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "ลบ";
    deleteButton.addEventListener("click", () => {
      fetch(`/api/items/${item.id}`, {
        method: "DELETE"
      }).then(loadItems);
    });

    li.append(text, editButton, deleteButton);
    list.appendChild(li);
  });
}

function loadItems() {
  fetch("/api/items")
    .then((response) => response.json())
    .then(render);
}

addButton.addEventListener("click", () => {
  const title = input.value.trim();
  if (title === "") return;
  fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  }).then(() => {
    input.value = "";
    loadItems();
  });
});

loadItems();
