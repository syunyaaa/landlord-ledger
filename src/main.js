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
  console.log(entries);
});
