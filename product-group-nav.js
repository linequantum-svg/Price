function updateGroupNavigation(grid, prefix) {
  const nav = document.querySelector(".product-group-nav");
  const groups = grid.querySelectorAll(".product-group");
  const links = Array.from(groups, (section) => {
    const name = section.querySelector(".product-group-head h3").textContent;
    section.id = prefix + "-" + name.replace(/\s+/g, "-");
    section.tabIndex = -1;

    const link = document.createElement("a");
    link.href = "#" + encodeURIComponent(section.id);
    link.textContent = name;
    return link;
  });
  nav.replaceChildren(...links);
  nav.hidden = !links.length;
}

// The browser may have looked for the fragment before stock sync finished.
function scrollToInitialGroup(grid) {
  if (!location.hash) return;
  const target = Array.from(grid.children).find(
    section => "#" + encodeURIComponent(section.id) === location.hash
  );
  target?.scrollIntoView();
}
