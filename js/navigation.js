function toggleSubmenu(event) {
  event.preventDefault();

  const submenu = event.currentTarget.nextElementSibling;
  if (!submenu) {
    return;
  }

  submenu.style.display = submenu.style.display === "block" ? "none" : "block";
}

const menuIcon = document.getElementById("menu-icon");
const sidebar = document.getElementById("sidebar");
const closeSidebar = document.getElementById("thoatsidebar");

if (menuIcon && sidebar) {
  menuIcon.addEventListener("click", () => sidebar.classList.add("active"));
}

if (closeSidebar && sidebar) {
  closeSidebar.addEventListener("click", () => sidebar.classList.remove("active"));
}
