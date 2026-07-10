// Open invitation
const openBtn = document.getElementById("openBtn");
const welcome = document.getElementById("welcome");
const invitation = document.getElementById("invitation");

openBtn.addEventListener("click", () => {
    welcome.style.display = "none";
    invitation.style.display = "block";

    invitation.animate(
        [
            { opacity: 0, transform: "translateY(40px)" },
            { opacity: 1, transform: "translateY(0)" }
        ],
        {
            duration: 1000,
            easing: "ease-out"
        }
    );
});

// Countdown Timer
const eventDate = new Date("July 18, 2026 16:00:00").getTime();

const timer = setInterval(() => {

    const now = new Date().getTime();

    const distance = eventDate - now;

    if (distance < 0) {
        clearInterval(timer);

        document.getElementById("countdown").innerHTML =
        "<h2>The Lord's Feast Has Begun! 🎉</h2>";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60))
        / 1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}, 1000);
