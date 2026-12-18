const homework = [
  "การบ้านวิชาคณิตศาสตร์",
  "การบ้านวิชาภาษาไทย",
  "การบ้านวิชาประวัติศาสตร์"
];

const list = document.getElementById("homework-list");
const input = document.getElementById("new-homework");
const addButton = document.getElementById("add-button");

function render() {
  list.innerHTML = "";

  homework.forEach((title, index) => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = title;

    const editButton = document.createElement("button");
    editButton.textContent = "แก้ไข";
    editButton.addEventListener("click", () => {
      const newTitle = prompt("แก้ไขการบ้าน", title);
      if (newTitle && newTitle.trim()) {
        homework[index] = newTitle.trim();
        render();
      }
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "ลบ";
    deleteButton.addEventListener("click", () => {
      homework.splice(index, 1);
      render();
    });

    li.append(text, editButton, deleteButton);
    list.appendChild(li);
  });
}

addButton.addEventListener("click", () => {
  const title = input.value.trim();
  if (title === "") return;
  homework.push(title);
  input.value = "";
  render();
});

render();
