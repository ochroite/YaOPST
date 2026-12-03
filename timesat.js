var offset = 0;
var osm = "";

function get_osm(catalogue_id) {
  // Attempt to get an osm value from the celestrack db
  //celestrak.org/NORAD/elements/gp.php?{QUERY}=VALUE[&FORMAT=VALUE]
  var url =
    "https://celestrak.org/NORAD/elements/gp.php?CATNR=" +
    catalogue_id +
    "&FORMAT=JSON-PRETTY";
  alert(url);
}

function lookup_button() {
  var textInput = document.getElementById("catalogue").value;
  get_osm(textInput);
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
get_osm(25544);
