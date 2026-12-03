// 1. Elements ko Select Karna (DOM Selection)
const form = document.getElementById('transaction-form');
const textInput = document.getElementById('text');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');

const balanceDisplay = document.getElementById('balance');
const incomeDisplay = document.getElementById('income');
const expenseDisplay = document.getElementById('expanse'); // HTML mein id="expanse" hai
const transactionList = document.getElementById('transaction-list');
const filterType = document.getElementById('filter-type');


// 2. LocalStorage se purana data uthana (ya khali array rakhna)
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// LocalStorage mein data save karne ka function
function saveToLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

// 3. Form Submit Handle Karna (Add Transaction)
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const title = textInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeInput.value;

  if (title === '' || amount <= 0) {
    alert('Baraye meharbani sahi title aur 0 se bari raqam likhein!');
    return;
  }

  const newTransaction = {
    id: Date.now(),
    title: title,
    amount: amount,
    type: type
  };

  // Array mein add karein, storage mein save karein, aur screen update karein
  transactions.push(newTransaction);
  saveToLocalStorage();
  renderTransactions();
  updateSummary();

  // Inputs khali karein
  textInput.value = '';
  amountInput.value = '';
});

// 4. Transaction Delete Karne Ka Function
function deleteTransaction(id) {
  // Jis item ki id match kare usay array se nikal dein
  transactions = transactions.filter((item) => item.id !== id);

  // Storage aur screen dono ko update karein
  saveToLocalStorage();
  renderTransactions();
  updateSummary();
}

// 5. History List ko Screen par Render Karna
function renderTransactions() {
  transactionList.innerHTML = '';

  // Check karein ke user ne filter mein kya select kiya hai
  const selectedFilter = filterType.value;

  // Filter ke mutabiq list tayyar karein
  const filteredTransactions = selectedFilter === 'all'
    ? transactions
    : transactions.filter((item) => item.type === selectedFilter);

  // Sirf filtered items ko screen par dikhayein
    if (filteredTransactions.length === 0) {
    transactionList.innerHTML = '<p style="text-align:center; color:#888;">Koi transaction nahi mili.</p>';
    return;
  }

  filteredTransactions.forEach(function (item) {
    const li = document.createElement('li');
    const sign = item.type === 'income' ? '+' : '-';

    li.classList.add(item.type === 'income' ? 'plus' : 'minus');

    li.innerHTML = `
      <span>${item.title}</span>
      <div>
        <strong>${sign} PKR ${item.amount}</strong>
        <button class="delete-btn" onclick="deleteTransaction(${item.id})">x</button>
      </div>
    `;

    transactionList.appendChild(li);
  });
}


// 6. Total Balance, Income aur Expense Update Karna
function updateSummary() {
  const totalIncome = transactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = transactions
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalBalance = totalIncome - totalExpense;

  balanceDisplay.innerText = `PKR ${totalBalance}`;
  incomeDisplay.innerText = `PKR ${totalIncome}`;
  expenseDisplay.innerText = `PKR ${totalExpense}`;
}

filterType.addEventListener('change', function () {
  renderTransactions();
});


// 7. Page Load hone par purana data screen par dikhane ke liye Initial Render
renderTransactions();
updateSummary();

