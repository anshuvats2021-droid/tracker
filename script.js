// ==========================================
// FinTrack Pro
// Part 3A
// Authentication + Dashboard + CRUD
// ==========================================

// ------------------------------
// Local Storage
// ------------------------------

let users =
JSON.parse(localStorage.getItem("users")) || [];

let loggedInUser =
JSON.parse(localStorage.getItem("loggedInUser"));

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

let currency =
localStorage.getItem("currency") || "₹";

// ------------------------------
// Authentication
// ------------------------------

function showRegister(){

document.getElementById("loginForm").style.display="none";

document.getElementById("registerForm").style.display="block";

}

function showLogin(){

document.getElementById("registerForm").style.display="none";

document.getElementById("loginForm").style.display="block";

}

// ------------------------------
// Register
// ------------------------------

function register(){

const name =
document.getElementById("registerName").value.trim();

const email =
document.getElementById("registerEmail").value.trim();

const password =
document.getElementById("registerPassword").value.trim();

if(name=="" || email=="" || password==""){

alert("Fill all fields");

return;

}

const exists =
users.find(u=>u.email===email);

if(exists){

alert("Email already exists");

return;

}

const user={

name,
email,
password

};

users.push(user);

localStorage.setItem(

"users",

JSON.stringify(users)

);

alert("Registration Successful");

showLogin();

}

// ------------------------------
// Login
// ------------------------------

function login(){

const email=
document.getElementById("loginEmail").value.trim();

const password=
document.getElementById("loginPassword").value.trim();

const user=

users.find(

u=>u.email===email &&

u.password===password

);

if(!user){

alert("Invalid Email or Password");

return;

}

localStorage.setItem(

"loggedInUser",

JSON.stringify(user)

);

loggedInUser=user;

showDashboard();

}

// ------------------------------
// Logout
// ------------------------------

function logout(){

localStorage.removeItem(

"loggedInUser"

);

location.reload();

}

// ------------------------------
// Dashboard
// ------------------------------

function showDashboard(){

document.getElementById("authContainer").style.display="none";

document.getElementById("dashboard").style.display="flex";

document.getElementById("welcomeText").innerHTML=

"Welcome, "+loggedInUser.name;

document.getElementById("currency").value=

currency;

loadTransactions();

}

// ------------------------------
// Auto Login
// ------------------------------

window.onload=function(){

if(loggedInUser){

showDashboard();

}

};

// ------------------------------
// Modal
// ------------------------------

function openModal(){

document.getElementById("transactionModal").style.display="flex";

}

function closeModal(){

document.getElementById("transactionModal").style.display="none";

clearModal();

}

// ------------------------------
// Clear Inputs
// ------------------------------

function clearModal(){

document.getElementById("editId").value="";

document.getElementById("title").value="";

document.getElementById("amount").value="";

document.getElementById("type").value="Income";

document.getElementById("category").value="Salary";

document.getElementById("date").value="";

}

// ------------------------------
// Save Transaction
// ------------------------------

function saveTransaction(){

const id=
document.getElementById("editId").value;

const title=
document.getElementById("title").value.trim();

const amount=
Number(document.getElementById("amount").value);

const type=
document.getElementById("type").value;

const category=
document.getElementById("category").value;

const date=

document.getElementById("date").value ||

new Date().toISOString().split("T")[0];

if(title=="" || amount<=0){

alert("Enter valid details");

return;

}

if(id){

const t=

transactions.find(x=>x.id==id);

t.title=title;

t.amount=amount;

t.type=type;

t.category=category;

t.date=date;

}else{

transactions.push({

id:Date.now(),

title,

amount,

type,

category,

date

});

}

localStorage.setItem(

"transactions",

JSON.stringify(transactions)

);

closeModal();

loadTransactions();

}

// ------------------------------
// Edit Transaction
// ------------------------------

function editTransaction(id){

const t=

transactions.find(

x=>x.id==id

);

document.getElementById("editId").value=t.id;

document.getElementById("title").value=t.title;

document.getElementById("amount").value=t.amount;

document.getElementById("type").value=t.type;

document.getElementById("category").value=t.category;

document.getElementById("date").value=t.date;

openModal();

}

// ------------------------------
// Delete
// ------------------------------

function deleteTransaction(id){

if(!confirm("Delete transaction?"))

return;

transactions=

transactions.filter(

t=>t.id!=id

);

localStorage.setItem(

"transactions",

JSON.stringify(transactions)

);

loadTransactions();

}

// ------------------------------
// Load Transactions
// ------------------------------

function loadTransactions(){

const tbody=

document.getElementById(

"transactionTable"

);

tbody.innerHTML="";

let income=0;

let expense=0;

transactions.forEach(t=>{

if(t.type=="Income")

income+=t.amount;

else

expense+=t.amount;

tbody.innerHTML+=`

<tr>

<td>${t.title}</td>

<td>${getCategoryIcon(t.category)} ${t.category}</td>

<td>${currency}${t.amount}</td>

<td>${t.type}</td>

<td>${t.date}</td>

<td>

<button

class="action-btn edit-btn"

onclick="editTransaction(${t.id})">

Edit

</button>

<button

class="action-btn delete-btn"

onclick="deleteTransaction(${t.id})">

Delete

</button>

</td>

</tr>

`;

});

document.getElementById("income").innerHTML=

currency+income;

document.getElementById("expense").innerHTML=

currency+expense;

document.getElementById("balance").innerHTML=

currency+(income-expense);

}
// ==========================================
// FinTrack Pro
// Part 3B
// Search, Filter, Currency,
// Profile, Dark Mode, Toast
// ==========================================

// ------------------------------
// Category Icons
// ------------------------------

function getCategoryIcon(category){

switch(category){

case "Salary":
return "💼";

case "Food":
return "🍔";

case "Shopping":
return "🛒";

case "Bills":
return "💡";

case "Travel":
return "✈️";

case "Health":
return "🏥";

case "Entertainment":
return "🎬";

default:
return "📦";

}

}

// ------------------------------
// Search + Filter
// ------------------------------

function loadTransactions(){

const tbody =
document.getElementById("transactionTable");

tbody.innerHTML = "";

let income = 0;
let expense = 0;

const search =
document.getElementById("search")
.value
.toLowerCase();

const filter =
document.getElementById("filter").value;

let filtered =
transactions.filter(t=>{

const titleMatch =
t.title.toLowerCase().includes(search);

const filterMatch =
filter=="All" || t.type==filter;

return titleMatch && filterMatch;

});

if(filtered.length==0){

tbody.innerHTML=

`<tr>

<td colspan="6">

No Transactions Found

</td>

</tr>`;

}

filtered.forEach(t=>{

if(t.type=="Income")
income+=t.amount;
else
expense+=t.amount;

tbody.innerHTML+=`

<tr>

<td>${t.title}</td>

<td>${getCategoryIcon(t.category)} ${t.category}</td>

<td>${currency}${t.amount}</td>

<td>${t.type}</td>

<td>${t.date}</td>

<td>

<button
class="action-btn edit-btn"
onclick="editTransaction(${t.id})">

Edit

</button>

<button
class="action-btn delete-btn"
onclick="deleteTransaction(${t.id})">

Delete

</button>

</td>

</tr>

`;

});

document.getElementById("income").innerHTML=
currency+income;

document.getElementById("expense").innerHTML=
currency+expense;

document.getElementById("balance").innerHTML=
currency+(income-expense);

updateDashboardStats(filtered);

}

// ------------------------------
// Currency
// ------------------------------

function changeCurrency(){

currency=

document.getElementById("currency").value;

localStorage.setItem(

"currency",

currency

);

loadTransactions();

}

// ------------------------------
// Settings Modal
// ------------------------------

function openSettings(){

document.getElementById("settingsModal")
.style.display="flex";

document.getElementById("profileName").value=
loggedInUser.name;

document.getElementById("profileEmail").value=
loggedInUser.email;

document.getElementById("profileCurrency").value=
currency;

}

function closeSettings(){

document.getElementById("settingsModal")
.style.display="none";

}

// ------------------------------
// Save Profile
// ------------------------------

function saveProfile(){

loggedInUser.name=

document.getElementById("profileName").value;

currency=

document.getElementById("profileCurrency").value;

localStorage.setItem(

"currency",

currency

);

localStorage.setItem(

"loggedInUser",

JSON.stringify(loggedInUser)

);

users=users.map(u=>{

if(u.email==loggedInUser.email)

return loggedInUser;

return u;

});

localStorage.setItem(

"users",

JSON.stringify(users)

);

document.getElementById("welcomeText").innerHTML=

"Welcome, "+loggedInUser.name;

closeSettings();

showToast("Profile Updated");

loadTransactions();

}

// ------------------------------
// Dark Mode
// ------------------------------

if(localStorage.getItem("theme")=="dark"){

document.body.classList.add("dark");

}

function toggleDarkMode(){

document.body.classList.toggle("dark");

localStorage.setItem(

"theme",

document.body.classList.contains("dark")

?"dark":"light"

);

}

// ------------------------------
// Toast Message
// ------------------------------

function showToast(message){

const toast=
document.getElementById("toast");

toast.innerHTML=message;

toast.classList.add("show");

setTimeout(()=>{

toast.classList.remove("show");

},2500);

}

// ------------------------------
// Dashboard Statistics
// ------------------------------

function updateDashboardStats(list){

document.getElementById("totalTransactions").innerHTML=
list.length;

let largest=0;

let categoryTotals={};

list.forEach(t=>{

if(t.type=="Expense"){

if(t.amount>largest)

largest=t.amount;

categoryTotals[t.category]=

(categoryTotals[t.category]||0)+t.amount;

}

});

document.getElementById("largestExpense").innerHTML=
currency+largest;

let top="-";

let max=0;

for(let key in categoryTotals){

if(categoryTotals[key]>max){

max=categoryTotals[key];

top=key;

}

}

document.getElementById("topCategory").innerHTML=
top;

}
// ==========================================
// FinTrack Pro
// Part 3C
// Charts + Analytics + Final Initialization
// ==========================================

// ------------------------------
// Chart Variables
// ------------------------------

let cashChart;
let categoryChart;

// ------------------------------
// Update Charts
// ------------------------------

function updateCharts(list){

let income=0;
let expense=0;

let categories={};

list.forEach(t=>{

if(t.type==="Income"){

income+=t.amount;

}else{

expense+=t.amount;

categories[t.category]=(categories[t.category]||0)+t.amount;

}

});

drawCashChart(income,expense);

drawCategoryChart(categories);

generateInsights(categories,expense);

}

// ------------------------------
// Cash Flow Chart
// ------------------------------

function drawCashChart(income,expense){

const ctx=document
.getElementById("cashChart")
.getContext("2d");

if(cashChart){

cashChart.destroy();

}

cashChart=new Chart(ctx,{

type:"doughnut",

data:{

labels:["Income","Expense"],

datasets:[{

data:[income,expense],

backgroundColor:[

"#16a34a",

"#dc2626"

],

borderWidth:1

}]

},

options:{

responsive:true,

plugins:{

legend:{

position:"bottom"

}

}

}

});

}

// ------------------------------
// Category Pie Chart
// ------------------------------

function drawCategoryChart(data){

const ctx=document
.getElementById("categoryChart")
.getContext("2d");

if(categoryChart){

categoryChart.destroy();

}

const labels=Object.keys(data);

const values=Object.values(data);

categoryChart=new Chart(ctx,{

type:"pie",

data:{

labels:labels,

datasets:[{

data:values,

backgroundColor:[

"#2563eb",

"#16a34a",

"#f59e0b",

"#dc2626",

"#8b5cf6",

"#06b6d4",

"#ec4899",

"#64748b"

]

}]

},

options:{

responsive:true,

plugins:{

legend:{

position:"bottom"

}

}

}

});

}

// ------------------------------
// Financial Insight
// ------------------------------

function generateInsights(categories,totalExpense){

if(totalExpense===0){

console.log("No expense data.");

return;

}

let highestCategory="-";

let highestAmount=0;

for(let key in categories){

if(categories[key]>highestAmount){

highestAmount=categories[key];

highestCategory=key;

}

}

const percent=((highestAmount/totalExpense)*100).toFixed(1);

console.log(

`Top Spending: ${highestCategory} (${percent}%)`

);

// If you later add an element like:
// <p id="insight"></p>
// then replace console.log with:
//
// document.getElementById("insight").innerHTML =
// `You spent ${percent}% on ${highestCategory}.`;

}

// ------------------------------
// Refresh Dashboard
// ------------------------------

function refreshDashboard(){

loadTransactions();

updateCharts(transactions);

}

// ------------------------------
// Override Save Transaction
// ------------------------------

const oldSave=saveTransaction;

saveTransaction=function(){

oldSave();

refreshDashboard();

showToast("Transaction Saved");

}

// ------------------------------
// Override Delete
// ------------------------------

const oldDelete=deleteTransaction;

deleteTransaction=function(id){

oldDelete(id);

refreshDashboard();

showToast("Transaction Deleted");

}

// ------------------------------
// Override Currency
// ------------------------------

const oldCurrency=changeCurrency;

changeCurrency=function(){

oldCurrency();

refreshDashboard();

}

// ------------------------------
// Final Initialize
// ------------------------------

function initializeApp(){

if(localStorage.getItem("theme")==="dark"){

document.body.classList.add("dark");

}

refreshDashboard();

}


window.addEventListener("load",()=>{

initializeApp();

});