var offset = 0;
var osm = "";

function get_osm(catalogue_id) {
  // Attempt to get an osm value from the celestrack db
  //celestrak.org/NORAD/elements/gp.php?{QUERY}=VALUE[&FORMAT=VALUE]
  https: url =
    "https://celestrak.org/NORAD/elements/gp.php?CATNR=" +
    catalogue_id.toUpperCase() +
    "&FORMAT=JSON-PRETTY";
  alert("Target url is: ", url);
}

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
setInterval(updateClock, 100);
