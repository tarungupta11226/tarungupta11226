/* Reading progress bar for blog posts */
const readBar = document.getElementById("readBar");
if (readBar) {
  const update = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    readBar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}
