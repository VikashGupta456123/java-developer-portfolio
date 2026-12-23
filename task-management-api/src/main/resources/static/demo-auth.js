const form = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const error = document.getElementById("login-error");

const demoAccounts = {
  user: "password",
  admin: "admin"
};

document.querySelectorAll(".demo-accounts button").forEach((button) => {
  button.addEventListener("click", () => {
    usernameInput.value = button.dataset.user;
    passwordInput.value = button.dataset.password;
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  error.textContent = "";
  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (demoAccounts[username] !== password) {
    error.textContent = "Use one of the demo accounts shown below.";
    return;
  }

  const authorization = "Basic " + btoa(`${username}:${password}`);
  const response = await fetch("/api/projects", { headers: { Authorization: authorization } });
  if (!response.ok) {
    error.textContent = "Demo login could not reach the API.";
    return;
  }

  sessionStorage.setItem("demoUsername", username);
  sessionStorage.setItem("demoAuthorization", authorization);
  window.location.href = "dashboard.html";
});
