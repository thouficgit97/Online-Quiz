async function login()
{
  var username = document.getElementById("login-username");
  var password = document.getElementById("login-password");
  var response = await fetch(`${API_BASE_URL}/api/user/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: document.getElementById("login-form-username").value.trim(),
      password: document.getElementById("login-form-password").value,
    }),
    credentials : "include"
  });
  if (response.ok)
  {
    alert("login successful");
  }
  else
  {
    document.getElementById("login-error-message").innerHTML = response.text;
  }
}

API_BASE_URL = "http://localhost:5002"
