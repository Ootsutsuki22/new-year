// Замени значение в кавычках на свой подарочный код.
const giftCode = "ПРИМЕР-2027";

const slot = document.querySelector(".gift-slot");
const button = slot.querySelector(".open-gift");
const gift = document.querySelector("#gift");
const code = document.querySelector("#gift-code");

code.textContent = giftCode;
slot.hidden = false;

button.addEventListener("click", () => {
  gift.hidden = false;
  button.hidden = true;
  gift.focus({ preventScroll: true });
});
