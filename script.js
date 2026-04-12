const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/1QAULZSnj0INCtff8kGdCJHKy6rD1xYvy8ggLMx8tKsc/edit?gid=65652411#gid=65652411";


const users = [
  { username: "masum", password: "135780" },
  { username: "mezbah", password: "12345678" },
  { username: "karim", password: "9999" }
];

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  const validUser = users.find(
    (user) => user.username === username && user.password === password
  );

  if (validUser) {
    message.style.color = "#7CFFB2";
    message.textContent = "Login successful. Opening sheet...";

    setTimeout(() => {
      window.location.href = SHEET_URL;
    }, 800);
  } else {
    message.style.color = "#ff7f9f";
    message.textContent = "Wrong username or password";
  }
});
