
// Check whether user is logged in
let currUser = JSON.parse(localStorage.getItem("currUser"));

if (!currUser) {
  window.location.href = "../login/login.html";
}

// Get registered users
let users = JSON.parse(localStorage.getItem("users") || "[]");

// Find current user
let user = users.find((item) => item.email === currUser.email);

// If user does not exist
if (!user) {
  alert("User information not found. Please login again.");
  localStorage.removeItem("currUser");
  window.location.href = "../login/login.html";
}

// HTML elements
let fname = document.getElementById("fname");
let lname = document.getElementById("lname");
let email = document.getElementById("email");
let createdAt = document.getElementById("createdAt");

let passwordForm = document.getElementById("passwordForm");
let oldPassword = document.getElementById("oldPassword");
let newPassword = document.getElementById("newPassword");
let confirmPassword = document.getElementById("confirmPassword");
let message = document.getElementById("message");

let logoutBtn = document.getElementById("logoutBtn");

// Display user information
function displayProfile() {
  fname.innerText = user.fname;
  lname.innerText = user.lname;
  email.innerText = user.email;

  createdAt.innerText = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : "Not available";
}

// Change password
passwordForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let oldPass = oldPassword.value;
  let newPass = newPassword.value;
  let confirmPass = confirmPassword.value;

  // Check old password
  if (oldPass !== user.password) {
    message.innerText = "Enter correct old password!";
    message.className = "message error";
    return;
  }

  // Check new password length
  if (newPass.length < 6) {
    message.innerText = "New password must be at least 6 characters!";
    message.className = "message error";
    return;
  }

  // Check new password and confirm password
  if (newPass !== confirmPass) {
    message.innerText = "New passwords do not match!";
    message.className = "message error";
    return;
  }

  // Check whether old and new passwords are same
  if (oldPass === newPass) {
    message.innerText = "New password must be different from old password!";
    message.className = "message error";
    return;
  }

  // Update password in users array
  user.password = newPass;

  localStorage.setItem("users", JSON.stringify(users));

  // Update current logged-in user
  currUser.password = newPass;

  localStorage.setItem("currUser", JSON.stringify(currUser));

  // Show success message
  message.innerText = "Password updated successfully!";
  message.className = "message success";

  // Clear password inputs
  passwordForm.reset();
});

// Logout
logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("currUser");

  window.location.href = "../login/login.html";
});

// Initial profile display
displayProfile();
