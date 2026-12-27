const expenses = [];

const desc = document.getElementById('desc');
const amount = document.getElementById('amount');
const paidBy = document.getElementById('paidBy');
const date = document.getElementById('date');
const list = document.getElementById('list');

const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
date.max = today;   // no future dates in calendar
date.value = today;

function addExpense() {
  const expense = {
    title: desc.value.trim(),
    amount: Number(amount.value),
    paidBy: paidBy.value.trim(),
    date: date.value
  };

  if (!expense.title || !expense.paidBy || expense.amount <= 0) {
    alert('Please fill all fields correctly');
    return;
  }

  if (!expense.date || expense.date > today) {
    alert('Please choose a valid date');
    return;
  }

  expenses.push(expense);
  showExpense(expense);

  desc.value = '';
  amount.value = '';
  paidBy.value = '';
  date.value = today;
}

function showExpense(expense) {
  const row = document.createElement('div');
  row.className = 'row';

  const name = document.createElement('span');
  name.textContent = `${expense.title} (${expense.paidBy}, ${expense.date})`;

  const price = document.createElement('b');
  price.textContent = `₹${expense.amount}`;

  const del = document.createElement('button');
del.textContent = '❌';
del.className = 'del';
del.addEventListener('click', () => {
  expenses.splice(expenses.indexOf(expense), 1); // remove from array
  row.remove();                                  // remove from screen
});

row.append(name, price, del);
  list.append(row);
}

document.getElementById('addBtn').addEventListener('click', addExpense);