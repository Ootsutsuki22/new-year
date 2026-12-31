// Замени значение в кавычках на свой подарочный код.
const giftCode = "8YK9-D96E-7Z8";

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
