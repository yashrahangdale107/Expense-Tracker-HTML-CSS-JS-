let expenses = [];
try {
  expenses = JSON.parse(localStorage.getItem("expenses") || "[]");
} catch (e) {}

const $ = (id) => document.getElementById(id);
const save = () => localStorage.setItem("expenses", JSON.stringify(expenses));

function render() {
  const list = $("list");
  list.innerHTML = "";
  let total = 0;
  expenses.forEach((e) => {
    total += e.amount;
    const li = document.createElement("li");
    li.textContent = `${e.title} (${e.category}) - ₹${e.amount.toFixed(2)} `;
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => {
      expenses = expenses.filter((x) => x.id !== e.id);
      save();
      render();
    };
    li.append(del);
    list.append(li);
  });
  $("total").textContent = total.toFixed(2);
}

$("form").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const amount = parseFloat($("amount").value);
  const title = $("title").value.trim();
  if (!title || !(amount > 0)) return;
  expenses.push({
    id: Date.now(),
    title,
    amount,
    category: $("category").value,
  });
  save();
  render();
  ev.target.reset();
});
render();
