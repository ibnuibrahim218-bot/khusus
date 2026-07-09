onload = () => {

    document.body.classList.remove("container");

    setTimeout(() => {
        document.getElementById("pesan").classList.add("show");
    }, 4000);

    const music = document.getElementById("bgMusic");
const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");

startBtn.addEventListener("click", () => {

    // Mulai musik
    music.play();

    // Hilangkan layar awal
    startScreen.style.display = "none";

    // Jalankan animasi bunga
    document.body.classList.remove("container");

});
};