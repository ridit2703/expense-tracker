import * as fs from "fs";
import * as path from "path";

// Define Transaction Type
type TransactionType = "income" | "expense";

interface Transaction {
  id: number;
  type: TransactionType;
  amount: number;
  description: string;
}

// File path
const filePath = path.join(__dirname, "../data.json");

// Read data
function readData(): Transaction[] {
  if (!fs.existsSync(filePath)) return [];
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

// Write data
function writeData(data: Transaction[]) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// Add transaction
function addTransaction(type: TransactionType, amount: number, description: string) {
  const data = readData();
  const newTransaction: Transaction = {
    id: Date.now(),
    type,
    amount,
    description,
  };
  data.push(newTransaction);
  writeData(data);
  console.log("Transaction added!");
}

// View transactions
function viewTransactions() {
  const data = readData();
  console.log("\nTransactions:");
  data.forEach((t) => {
    console.log(`${t.id} | ${t.type} | ₹${t.amount} | ${t.description}`);
  });
}

// Calculate balance
function showBalance() {
  const data = readData();
  let balance = 0;

  data.forEach((t) => {
    balance += t.type === "income" ? t.amount : -t.amount;
  });

  console.log(`\nCurrent Balance: ₹${balance}`);
}
function deleteLastTransaction() {
  const data = readData();

  if (data.length === 0) {
    console.log("No transactions to delete");
    return;
  }

  const removed = data.pop(); // removes last item
  writeData(data);

  console.log("Deleted last transaction:", removed);
}

// CLI arguments
const [,, action, type, amount, ...descArr] = process.argv;
const description = descArr.join(" ");

switch (action) {
  case "add":
    if (!type || !amount || !description) {
      console.log("Usage: add <income|expense> <amount> <description>");
      break;
    }
    addTransaction(type as TransactionType, Number(amount), description);
    break;

  case "view":
    viewTransactions();
    break;

  case "balance":
    showBalance();
    break;
  case "delete-last":
    deleteLastTransaction();
    break; 

  default:
    console.log(`
Commands:
 add <income|expense> <amount> <description>
 view
 balance
`);
}