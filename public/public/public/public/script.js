document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const btn = document.getElementById("loginBtn");
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!username || !password) {
    alert("Please fill in all fields.");
    return;
  }

  btn.disabled = true;
  btn.textContent = "Logging in...";

  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const result = await response.json();

    if (result.ok) {
      alert("Login successful!");
    } else {
      alert("Login failed. Try again.");
    }
  } catch (err) {
    console.error(err);
    alert("Connection error.");
  } finally {
    btn.disabled = false;
    btn.textContent = "Log in";
  }
});
