const drawer = document.getElementById("drawer");
const overlay = document.getElementById("overlay");
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const content = document.getElementById("content");
const links = document.querySelectorAll(".drawer-menu a");
const msgBadge = document.getElementById("msgBadge");

/* Drawer Controls */
menuBtn.onclick = openDrawer;
closeBtn.onclick = closeDrawer;
overlay.onclick = closeDrawer;

function openDrawer() {
  drawer.classList.add("open");
  overlay.classList.add("show");
}

function closeDrawer() {
  drawer.classList.remove("open");
  overlay.classList.remove("show");
}

/* ESC Key Close */
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeDrawer();
});

/* Menu Navigation */
links.forEach(link => {
  link.addEventListener("click", () => {
    links.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    loadPage(link.dataset.page);
    closeDrawer();
  });
});

/* Dynamic Content */
function loadPage(page) {
  if (page === "dashboard") {
    content.innerHTML = `
      <div class="card">
        <h2>Welcome Pavithra 👋</h2>
        <p>Track your Full Stack Development journey.</p>
      </div>
    `;
  }

  if (page === "courses") {
    content.innerHTML = `
      <div class="card">
        <h2>My Courses</h2>
        <p>Full Stack Development (MERN)</p>
      </div>
    `;
  }

  if (page === "messages") {
    content.innerHTML = `
      <div class="card">
        <h2>Messages</h2>
        <p>No new messages.</p>
      </div>
    `;
    msgBadge.style.display = "none";
  }

  if (page === "progress") {
    content.innerHTML = `
      <div class="card">
        <h2>Progress</h2>
        <p>68% Completed</p>
      </div>
    `;
  }

  if (page === "settings") {
    content.innerHTML = `
      <div class="card">
        <h2>Settings</h2>
        <p>Profile, Security, Preferences</p>
      </div>
    `;
  }

  if (page === "help") {
    content.innerHTML = `
      <div class="card">
        <h2>Help & Support</h2>
        <p>Contact support@fsdacademy.com</p>
      </div>
    `;
  }
}

/* Load default */
loadPage("dashboard");
