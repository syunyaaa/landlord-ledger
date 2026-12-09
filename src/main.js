import "./style.css";

const form = document.querySelector("#entry-form");
const list = document.querySelector("#entry-list");

const entries = [];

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
    list.appendChild(li);
  });
}
