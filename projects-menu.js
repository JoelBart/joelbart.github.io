for (const menu of document.querySelectorAll(".projects-menu")) {
  const button = menu.querySelector("button");
  const links = menu.querySelector(".projects-menu-links");

  function setOpen(open) {
    button.setAttribute("aria-expanded", String(open));
    links.hidden = !open;
  }

  button.hidden = false;

  button.addEventListener("click", () => setOpen(links.hidden));

  menu.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") setOpen(true);
  });

  menu.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse" && !menu.contains(document.activeElement)) setOpen(false);
  });

  menu.addEventListener("focusout", (event) => {
    if (!menu.contains(event.relatedTarget)) setOpen(false);
  });

  links.addEventListener("click", () => setOpen(false));

  document.addEventListener("pointerdown", (event) => {
    if (!menu.contains(event.target)) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || links.hidden) return;
    if (menu.contains(document.activeElement)) button.focus();
    setOpen(false);
  });
}
