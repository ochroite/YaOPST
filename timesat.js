import * as satellite from 'satellite.js';

var offset = 0;
var omm = '';
var positionAndVelocity;

async function get_osm(catalogue_id) {
    // Attempt to get an osm value from the celestrack db
    //celestrak.org/NORAD/elements/gp.php?{QUERY}=VALUE[&FORMAT=VALUE]
    // Check in browser first
    if (localStorage.getItem(catalogue_id) != null) {
        // Ideally long term should also have an expirey value)
        omm = JSON.parse(localStorage.getItem(catalogue_id));
        console.log('Cache hit');
        return;
    }
    console.log('Cache miss. Retrieving celestetrack data');
    // Formulate url with catalogue value
    var url =
        'https://celestrak.org/NORAD/elements/gp.php?CATNR=' +
        catalogue_id +
        '&FORMAT=JSON-PRETTY';
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        omm = await response.json();
        console.log(omm);
        // example processing - old but might need later
        /*
        document.getElementById('dataPanel').textContent = JSON.stringify(
            omm[0],
            null,
            2
        );*/
        // Set value in cache
        localStorage.setItem(catalogue_id, JSON.stringify(await omm, null, 2));
    } catch (error) {
        alert(
            'Could not fetch celestrack data; check internet connection and catalogue id, as well as if conenction is blocked'
        );
    }
}

function last_pos() {
    // Get the current position for the timestamp and the omm data provided
    // Similear to the documentation for sattelite.js
    console.log(omm[0]);
    const satrecFromOmm = satellite.json2satrec(omm[0]);
    positionAndVelocity = satellite.propagate(
        satrecFromOmm,
        new Date(Date.now() + offset)
    );
    console.log(positionAndVelocity['position']);
}

function lookup_button() {
    // Button to search in the celestrack catalogue for a specific sattelite given the norad id
    var textInput = document.getElementById('catalogue').value;
    get_osm(textInput);
}

function editDelta(amount) {
    // Edit the timedelta by xyz, for buttons
    offset += amount;
}

function resetDelta() {
    // Reset the time offset delta
    offset = 0;
}
function updateClock() {
    // Update the clock on screen with the delta and current time.
    const now = new Date(Date.now() + offset);
    document.getElementById('clock').textContent = now
        .toTimeString()
        .slice(0, 8);
    now.toLocaleTimeString();
}

updateClock();
// Update the clock every 100ms
setInterval(updateClock, 100);
// Set to auto refresh location every 500ms
setInterval(last_pos, 500);
get_osm(25544);


// Hacky but it works
// Export to window
window.lookup_button = lookup_button;
window.editDelta = editDelta;
window.resetDelta = resetDelta;