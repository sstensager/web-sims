const countInput = document.getElementById("count");
const countValue = document.getElementById("countValue");
const bars = document.getElementById("bars");

function render() {
  const n = Number(countInput.value);
  countValue.textContent = n;

  bars.innerHTML = "";
  for (let i = 0; i < n; i++) {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = `${20 + Math.random() * 80}%`;
    bars.appendChild(bar);
  }
}

countInput.addEventListener("input", render);
render();
