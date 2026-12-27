let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function showExpenses() {
  let list = document.getElementById("list");
  let total = 0;
  list.innerHTML = "";

  expenses.forEach(function(item, index) {
    total = total + item.amount;
    let li = document.createElement("li");
    li.innerHTML = item.name + " (" + item.category + ") - ₹" + item.amount +
      " <button onclick='deleteExpense(" + index + ")'>X</button>";
    list.appendChild(li);
  });

  document.getElementById("total").innerText = total;
}

function addExpense() {
  let name = document.getElementById("name").value;
  let amount = Number(document.getElementById("amount").value);

  if (name == "" || amount == 0) {
    alert("Perum amount um podu");
    return;
  }

  let category = document.getElementById("category").value;
  expenses.push({ name: name, amount: amount, category: category });
  localStorage.setItem("expenses", JSON.stringify(expenses));
  showExpenses();

  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  showExpenses();
}

showExpenses();