// Display current time in milliseconds
const timeElement = document.getElementById('current-time');
function updateTime() {
  timeElement.textContent = Date.now();
}
updateTime();

// Optionally update every second
setInterval(updateTime, 1000);
