const cars = [
    { name: "BALTRAN CX-90", image: "SUV1.png" },
    { name: "BALTRAN SQ-70", image: "SUV2.png" },
    { name: "BALDOM TQ-25", image: "SUV3.png" },
    { name: "BELUDAS UP-11", image: "SUV4.png" }
];

let index = 0;

const carName = document.getElementById("carName");
const carImage = document.getElementById("carImage");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const popupOverlay = document.getElementById("popupOverlay");

/* RENDER CAR */
function renderCar() {
    carImage.style.opacity = 0;

    setTimeout(() => {
        carName.textContent = cars[index].name;
        carImage.src = cars[index].image;
        carImage.style.opacity = 1;
    }, 200);
}

/* SLIDER CONTROLS */
nextBtn.onclick = () => {
    index = (index + 1) % cars.length;
    renderCar();
};

prevBtn.onclick = () => {
    index = (index - 1 + cars.length) % cars.length;
    renderCar();
};

/* AUTO SLIDE */
setInterval(() => {
    index = (index + 1) % cars.length;
    renderCar();
}, 4500);

/* POPUP OPEN */
carImage.addEventListener("click", () => {
    popupOverlay.classList.add("active");
});

/* POPUP CLOSE (tap outside) */
popupOverlay.addEventListener("click", (e) => {
    if (e.target === popupOverlay) {
        popupOverlay.classList.remove("active");
    }
});

/* NAV ACTIVE */
const navButtons = document.querySelectorAll(".navBtns");

navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        navButtons.forEach(b => b.classList.remove("navSelected"));
        btn.classList.add("navSelected");
    });
});

/* INIT */
renderCar();
