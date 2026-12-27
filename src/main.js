import "./style.css";

const form = document.querySelector("#entry-form");
const list = document.querySelector("#entry-list");
const submitButton = document.querySelector("#submit-button");
const totalIncomeText = document.querySelector("#total-income");
const totalExpenseText = document.querySelector("#total-expense");
const balanceText = document.querySelector("#balance");
const monthFilter = document.querySelector("#month-filter");
const propertyForm = document.querySelector("#property-form");
const propertyName = document.querySelector("#property-name");
const propertyPrice = document.querySelector("#property-price");
const propertySelect = document.querySelector("#property-select");

let properties = [];
let entries = [];

const savedProperties = localStorage.getItem("properties");
const saved = localStorage.getItem("entries");

if (savedProperties !== null) {
  properties = JSON.parse(savedProperties);
}

if (saved !== null) {
  entries = JSON.parse(saved);
}

let selectedPropertyId = null;
let editingId = null;

if (properties.length > 0) {
  selectedPropertyId = properties[0].id;
}

propertyForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const property = {
    id: Date.now().toString(),
    name: propertyName.value,
    price: Number(propertyPrice.value),
  };

  selectedPropertyId = property.id;

  properties.push(property);
  saveProperties();
  renderPropertyOptions();
  render();
  propertyForm.reset();
  resetForm();
});

propertySelect.addEventListener("change", () => {
  selectedPropertyId = propertySelect.value;
  render();
  resetForm();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (selectedPropertyId === null) {
    alert("先に物件を登録してください");
    return;
  }

  const date = document.querySelector("#date").value;
  const type = document.querySelector("#type").value;
  const category = document.querySelector("#category").value;
  const amount = Number(document.querySelector("#amount").value);
  const memo = document.querySelector("#memo").value;

  if (editingId === null) {
    const entry = {
      id: Date.now().toString(),
      propertyId: selectedPropertyId,
      date: date,
      type: type,
      category: category,
      amount: amount,
      memo: memo,
    };

    entries.push(entry);
  } else {
    entries = entries.map((e) => {
      if (e.id === editingId) {
        return {
          id: editingId,
          propertyId: e.propertyId,
          date: date,
          type: type,
          category: category,
          amount: amount,
          memo: memo,
        };
      } else {
        return e;
      }
    });
  }

  saveEntries();
  render();
  resetForm();
});

monthFilter.addEventListener("change", () => {
  render();
});

function renderPropertyOptions() {
  propertySelect.innerHTML = "";

  properties.forEach((property) => {
    const option = document.createElement("option");
    option.textContent = property.name;
    option.value = property.id;
    propertySelect.appendChild(option);
  });

  propertySelect.value = selectedPropertyId;
}

function render() {
  list.innerHTML = "";

  let totalIncome = 0;
  let totalExpense = 0;

  const visibleEntries = entries.filter((e) => e.date.startsWith(monthFilter.value) && e.propertyId === selectedPropertyId);

  visibleEntries.forEach((entry) => {
    let typeLabel;
    if (entry.type === "income") {
      typeLabel = "収入";
      totalIncome += entry.amount;
    } else {
      typeLabel = "支出";
      totalExpense += entry.amount;
    }

    const li = document.createElement("li");
    li.textContent = `${entry.date} ${typeLabel} ${entry.category} ${entry.amount.toLocaleString("ja-JP")}円 ${entry.memo}`;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";

    const editButton = document.createElement("button");
    editButton.textContent = "編集";

    deleteButton.addEventListener("click", () => {
      entries = entries.filter((e) => entry.id !== e.id);
      if (entry.id === editingId) {
        resetForm();
      }
      saveEntries();
      render();
    });

    editButton.addEventListener("click", () => {
      document.querySelector("#date").value = entry.date;
      document.querySelector("#type").value = entry.type;
      document.querySelector("#category").value = entry.category;
      document.querySelector("#amount").value = entry.amount;
      document.querySelector("#memo").value = entry.memo;
      editingId = entry.id;
      submitButton.textContent = "更新";
    });

    li.appendChild(editButton);
    li.appendChild(deleteButton);
    list.appendChild(li);
  });

  const balance = totalIncome - totalExpense;

  totalIncomeText.textContent = totalIncome.toLocaleString("ja-JP");
  totalExpenseText.textContent = totalExpense.toLocaleString("ja-JP");
  balanceText.textContent = balance.toLocaleString("ja-JP");
}

function saveProperties() {
  localStorage.setItem("properties", JSON.stringify(properties));
}

function saveEntries() {
  localStorage.setItem("entries", JSON.stringify(entries));
}

function resetForm() {
  editingId = null;
  submitButton.textContent = "追加";
  form.reset();
}

renderPropertyOptions();
render();
