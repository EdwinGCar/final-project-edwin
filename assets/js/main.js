

  const button = document.getElementById("button");
  const stage = document.querySelector(".stage");


button.addEventListener("click", () => {
  const isOpen = stage.classList.toggle("open");
  button.textContent = isOpen ? "Close" : "Open";
});

