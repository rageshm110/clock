function updateClock() {
    const now = new Date();
    // Get time string in 12-hour format with AM/PM
    let time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
    // Ensure AM/PM is uppercase
    time = time.replace(/(am|pm)$/i, match => match.toUpperCase());
    const date = now.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    document.getElementById('time').textContent = time;
    document.getElementById('date').textContent = date;
}

setInterval(updateClock, 1000);
updateClock();
