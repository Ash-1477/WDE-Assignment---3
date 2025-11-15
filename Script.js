let orders = [];
let wishlist = [];
let reviews = [];

// Page Switcher
function showPage(id) {
  document.querySelectorAll(".page").forEach((p) => p.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

// Add To Order
function addOrder(item) {
  orders.push(item);
  document.getElementById("orderList").innerHTML = orders
    .map((o) => `<div class='card'>${o}</div>`)
    .join("");
  alert(item + " added to Orders");
}

// Add to Wishlist
function addWishlist(item) {
  wishlist.push(item);
  document.getElementById("wishlistItems").innerHTML = wishlist
    .map((w) => `<div class='card'>${w}</div>`)
    .join("");
  alert(item + " added to Wishlist");
}

// Reviews
function submitReview() {
  let txt = document.getElementById("reviewText").value;
  if (txt.length < 5) return alert("Review must be at least 5 characters");
  reviews.push(txt);
  document.getElementById("reviewList").innerHTML = reviews
    .map((r) => `<div class='card'>${r}</div>`)
    .join("");
  document.getElementById("reviewText").value = "";
}

// Support Form
function submitSupport() {
  let n = document.getElementById("supportName").value;
  let e = document.getElementById("supportEmail").value;
  let m = document.getElementById("supportMsg").value;

  if (n.length < 2) return alert("Enter valid name");
  if (!e.includes("@")) return alert("Enter valid email");
  if (m.length < 10) return alert("Message too short");

  alert("Support request submitted");
}

// Report
function submitReport() {
  let d = document.getElementById("reportDetails").value;
  if (d.length < 10) return alert("Please describe the issue");
  alert("Report submitted");
}

// Register
function registerUser() {
  let name = document.getElementById("regName").value;
  let email = document.getElementById("regEmail").value;
  let pass = document.getElementById("regPass").value;
  let conf = document.getElementById("regConfirm").value;

  if (name.length < 2) return alert("Enter valid name");
  if (!email.includes("@")) return alert("Invalid email");
  if (pass.length < 6) return alert("Password must be at least 6 characters");
  if (pass !== conf) return alert("Passwords do not match");

  alert("Registration Successful");
}

// Login
function loginUser() {
  let email = document.getElementById("loginEmail").value;
  let pass = document.getElementById("loginPassword").value;

  if (!email.includes("@")) return alert("Invalid Email");
  if (pass.length < 6) return alert("Invalid Password");

  alert("Login Successful");
}
