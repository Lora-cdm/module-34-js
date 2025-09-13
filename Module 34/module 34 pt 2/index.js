function moveCircle() {
    const circle = document.getElementById('circle');
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const circleSize = 100;

    const randomLeft = Math.random() * (windowWidth - circleSize);
    const randomTop = Math.random() * (windowHeight - circleSize);

    circle.style.left = `${randomLeft}px`;
    circle.style.top = `${randomTop}px`;
    circle.style.display = "flex";
}

document.addEventListener("DOMContentLoaded", function () {
    moveCircle();
    hideCircle();
    setInterval(moveCircle, 1000);
});


function hideCircle() {
    const circle = document.getElementById('circle');
    circle.addEventListener('click', function () {
        this.style.display = 'none';
    });
}

