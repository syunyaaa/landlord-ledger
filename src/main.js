import "./style.css";

const form = document.querySelector("#entry-form");
const list = document.querySelector("#entry-list");

let entries = [];

const saved = localStorage.getItem("entries");

if (saved !== null) {
  entries = JSON.parse(saved);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const date = document.querySelector("#date").value;
  const type = document.querySelector("#type").value;
  const category = document.querySelector("#category").value;
  const amount = Number(document.querySelector("#amount").value);
  const memo = document.querySelector("#memo").value;

  const entry = {
    id: Date.now().toString(),
    date: date,
    type: type,
    category: category,
    amount: amount,
    memo: memo,
  };

  entries.push(entry);
  saveEntries();
  render();
  form.reset();
});

function render() {
  list.innerHTML = "";

  entries.forEach((entry) => {
    let typeLabel;
    if (entry.type === "income") {
      typeLabel = "収入";
    } else {
      typeLabel = "支出";
    }

    const li = document.createElement("li");
    li.textContent = `${entry.date} ${typeLabel} ${entry.category} ${entry.amount}円 ${entry.memo}`;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";

    deleteButton.addEventListener("click", () => {
      entries = entries.filter((e) => entry.id !== e.id);
      saveEntries();
      render();
    });

    li.appendChild(deleteButton);
    list.appendChild(li);
  });
}

function saveEntries() {
  localStorage.setItem("entries", JSON.stringify(entries));
}

render();
