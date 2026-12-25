
const target = new Date(
    "2027-02-24T00:00:00+07:00"
).getTime();

function updateCountdown() {
    const difference = target - Date.now();
    const display = document.getElementById("countdown");

    if (difference <= 0) {
        display.textContent = "ENERGY EXPO 2027!";
        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor(difference / 3600000) % 24;
    const minutes = Math.floor(difference / 60000) % 60;
    const seconds = Math.floor(difference / 1000) % 60;

    display.textContent =
        days + " ngày : " +
        hours + " giờ : " +
        minutes + " phút : " +
        seconds + " giây";
}

updateCountdown();
setInterval(updateCountdown, 1000);
