const API = "http://localhost:5000/api";

// SIGNUP
async function signup() {
  await fetch(API + "/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: name.value,
      email: email.value,
      password: password.value
    })
  });
  alert("Signup done");
}

// LOGIN
async function login() {
  const res = await fetch(API + "/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  });

  const data = await res.json();
  localStorage.setItem("user", JSON.stringify(data.user));
  window.location = "dashboard.html";
}

// ADD OPPORTUNITY
async function add() {
  const user = JSON.parse(localStorage.getItem("user"));

  await fetch(API + "/opportunity", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title.value,
      category: category.value,
      userId: user._id
    })
  });

  load();
}

// LOAD
async function load() {
  const user = JSON.parse(localStorage.getItem("user"));

  const res = await fetch(API + "/opportunity/" + user._id);
  const data = await res.json();

  list.innerHTML = data.map(d => `
    <div>
      ${d.title}
      <button onclick="del('${d._id}')">Delete</button>
    </div>
  `).join("");
}

// DELETE
async function del(id) {
  await fetch(API + "/opportunity/" + id, { method: "DELETE" });
  load();
}

load();