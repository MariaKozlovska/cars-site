// Все JS запускаємо після завантаження DOM
document.addEventListener("DOMContentLoaded", function () {
  const mainActionBtn = document.getElementById("main-action");
  const carsSection = document.getElementById("cars");

  if (mainActionBtn && carsSection) {
    mainActionBtn.addEventListener("click", function (event) {
      // На всяк випадок блокуємо стандартну поведінку
      event.preventDefault && event.preventDefault();
      carsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const priceSection = document.getElementById("price");
  const buttons = document.getElementsByClassName("car-button");

  if (priceSection && buttons.length > 0) {
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (event) {
        event.preventDefault && event.preventDefault();
        priceSection.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  const priceActionBtn = document.getElementById("price-action");
  const nameInput = document.getElementById("name");
  const phoneInput = document.getElementById("phone");
  const carInput = document.getElementById("car");

  if (priceActionBtn && nameInput && phoneInput && carInput) {
    priceActionBtn.addEventListener("click", function (event) {
      event.preventDefault && event.preventDefault();

      if (nameInput.value.trim() === "") {
        alert("Заповніть поле ім'я!");
      } else if (phoneInput.value.trim() === "") {
        alert("Заповніть поле телефон!");
      } else if (carInput.value.trim() === "") {
        alert("Заповніть поле автомобіль!");
      } else {
        alert("Спасибі за заявку. Ми зв'яжемося з Вами незабаром.");
        // Тут може бути відправка форми на сервер
      }
    });
  }

  const layer = document.querySelector(".price-image");
  const mainElem = document.querySelector(".main");

  if (layer) {
    document.addEventListener("mousemove", (event) => {
      const moveX = (event.clientX * 0.5) / 100; // число 0.5
      const moveY = (event.clientY * 0.8) / 150; // число 0.8
      layer.style.transform = `translate3d(${moveX}px,${moveY}px,0px)`;
    });
  }

  if (mainElem) {
    document.addEventListener("scroll", () => {
      const offset = 0.2 * window.pageYOffset; // число 0.2
      mainElem.style.backgroundPositionX = `${offset}px`;
    });
  }
});
