import * as satellite from 'satellite.js';

var offset = 0;
var omm = '';
var positionAndVelocity;
var lat;
var lon;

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

function update_table() {
    // Updates the data table from the celesetrack data
    document.getElementById('t-name').textContent = omm[0]['OBJECT_NAME'];
    document.getElementById('t-norad').textContent = omm[0]['NORAD_CAT_ID'];
    document.getElementById('t-intr').textContent = omm[0]['OBJECT_ID'];
    document.getElementById('t-incl').textContent = omm[0]['INCLINATION'];
    document.getElementById('t-eccent').textContent = omm[0]['ECCENTRICITY'];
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

    // Pulled from the sat.js example docs
    const gmst = satellite.gstime(new Date(Date.now() + offset));
    const positionGd = satellite.eciToGeodetic(
        positionAndVelocity.position,
        gmst
    );

    var tmp_lat = positionGd.latitude;
    var tmp_lon = positionGd.longitude;

    // Convert rad -> degrees to play well with leaflet
    // In theory could be slightly different per browser, so I am pulling in my own pi. with more precision than what is probably needed
    // Hoping this does not come back to bite me with weird type stuff.
    const PI = 3.141592653589793238462643383279;
    // rad*180/pi
    lat = (tmp_lat * 180) / PI;
    lon = (tmp_lon * 180) / PI;
    console.log('Lat:', lat, 'Lon:', lon);

    // Save lat-lon to localstorage for leaflet to take in seperate script
    // Weird issues when use the setter, so mannualy setting
    localStorage['lat'] = lat;
    localStorage['lon'] = lon;

    // Update the data table
    update_table();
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
    document.getElementById('clock').textContent = getClock()
    now.toLocaleTimeString();
}

function getClock() {
    // Returns the clock string
    const now = new Date(Date.now() + offset);
    return now.toTimeString().slice(0, 8);

}
updateClock();
// Update the clock every 100ms
setInterval(updateClock, 100);
// Set to auto refresh location every 500ms
setInterval(last_pos, 200);
get_osm(25544);


// Hacky but it works
// Export to window
window.lookup_button = lookup_button;
window.editDelta = editDelta;
window.resetDelta = resetDelta;
window.get_osm = get_osm;
window.last_pos = last_pos;

window.getClock = getClock;