var offset = 0;

function editDelta(amount) {
  offset += amount;
}

function resetDelta() {
  offset = 0;
}
function updateClock() {
  const now = new Date(Date.now() + offset);
  document.getElementById("clock").textContent = now.toTimeString().slice(0, 8);
  now.toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);
