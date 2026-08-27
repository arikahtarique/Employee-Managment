var loginForm = document.getElementById("loginForm");
var email = document.getElementById("email");
var password = document.getElementById("password");

var message = document.createElement("p");

message.style.fontSize = "13px";
message.style.marginTop = "12px";
message.style.textAlign = "center";

loginForm.appendChild(message);

loginForm.addEventListener("submit", function (event) {
 event.preventDefault();

 var emailValue = email.value.trim();
 var passwordValue = password.value.trim();

 message.textContent = "";
 message.style.color = "";

 if (emailValue === "" && passwordValue === "") {
 message.textContent = "Please enter your email and password.";
 message.style.color = "hashtag#d9534f";
 return;
 }

 if (emailValue === "") {
 message.textContent = "Please enter your email.";
 message.style.color = "hashtag#d9534f";
 email.focus();
 return;
 }

 if (passwordValue === "") {
 message.textContent = "Please enter your password.";
 message.style.color = "hashtag#d9534f";
 password.focus();
 return;
 }

 if (emailValue === "admin@gmail.com" && passwordValue === "123456") {
 message.textContent = "Login successful!";
 message.style.color = "hashtag#6f42c1";

 setTimeout(function () {
 window.location.href = "dashboard.html";
 }, 800);
 } else {
 message.textContent = "Invalid email or password.";
 message.style.color = "hashtag#d9534f";
 }
});
var togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {
 if (password.type === "password") {
 password.type = "text";
 togglePassword.className = "fa-solid fa-eye-slash";
 } else {
 password.type = "password";
 togglePassword.className = "fa-solid fa-eye";
 }
});