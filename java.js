document.addEventListener("DOMContentLoaded", () => {

  /* انیمیشن متن */
const p = document.querySelector(".text-inner");
  let grow = true;

  setInterval(() => {
    if (grow) {
      p.style.transform = "scale(1.25)";
      p.style.textShadow =
        "0 0 5px rgba(0,0,0,1)," +
        "0 0 10px rgba(0,0,0,0.9)," +
        "0 0 20px rgba(0,0,0,0.7)," +
        "0 0 30px rgba(0,0,0,0.5)," +
        "0 0 40px rgba(0,0,0,0.3)";
      grow = false;
    } else {
      p.style.transform = "scale(1)";
      p.style.textShadow =
        "0 0 3px rgba(0,0,0,0.9)," +
        "0 0 6px rgba(0,0,0,0.7)," +
        "0 0 12px rgba(0,0,0,0.5)," +
        "0 0 18px rgba(0,0,0,0.35)," +
        "0 0 25px rgba(0,0,0,0.25)";
      grow = true;
    }
  }, 800);


  /* شمارنده و پاپ‌آپ */
  const btn = document.getElementById("counterBtn");
  const popup = document.getElementById("popup");
  const popupBox = document.querySelector(".popup-box");
  const closePopup = document.getElementById("closePopup");
  const popupSound = document.getElementById("popupSound");

  let count = 0;
  let started = false;

  btn.textContent = "Start";

  btn.addEventListener("click", () => {

    if (!started) {
      started = true;
      count = 1;
      btn.textContent = count;
      return;
    }

    count++;
    btn.textContent = count;

    if (count === 15) {
      popup.classList.add("show");
      fireConfettiInsidePopup();

      /* 🔊 پخش صدای GAME OVER */
      popupSound.currentTime = 0;
      popupSound.play();
    }
  });

  closePopup.addEventListener("click", () => {
    popup.classList.remove("show");
    count = 0;
    started = false;
    btn.textContent = "Start";
  });


  /* کاغذ رنگی داخل پاپ‌آپ */
  function fireConfettiInsidePopup() {
    const rect = popupBox.getBoundingClientRect();

    const centerX = (rect.left + rect.right) / 2 / window.innerWidth;
    const centerY = (rect.top + rect.bottom) / 2 / window.innerHeight;

    const duration = 1500;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 10,
        startVelocity: 35,
        spread: 360,
        ticks: 60,
        origin: { x: centerX, y: centerY }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }

});
