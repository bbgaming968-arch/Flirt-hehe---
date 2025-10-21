const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

yesBtn.addEventListener("click", () => {
    question.innerHTML = "Yayyyy that right 💎❤️";
    gif.src = "https://media.tenor.com/Rh2GZjVhteYAAAAj/tonton-friends-tonton.gif";
});

noBtn.addEventListener("mouseover", () => {
    const noBtnReac = noBtn.getBoundingClientRect();
    const maxX = window.innerWidth - noBtnReac.width;
    const maxY = window.innerHeight - noBtnReac.height;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    // lowercase "style" and correct coordinates
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});
