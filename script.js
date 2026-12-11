console.log("script.js подключён");

//Задание 1: кнопка показывает и скрывает блок
const moreButton = document.querySelector("#more-button");
const moreInfo = document.querySelector("#more-info");

moreButton.addEventListener("click", () => {
  // toggle возвращает true, если класс после вызова есть у элемента
  const isShown = moreInfo.classList.toggle("show");
  moreButton.textContent = isShown ? "Скрыть" : "Показать больше обо мне";
  moreButton.setAttribute("aria-expanded", String(isShown));
});

//Задание 2: меню-бургер
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// После выбора пункта меню закрываем его
siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

//Задание 3: правила проверки полей
// Каждая функция получает значение поля и возвращает текст ошибки или ""
const rules = {
  name(value) {
    const text = value.trim();
    if (text === "") return "Введите имя";
    if (text.length < 2) return "Имя — не короче 2 символов";
    return "";
  },

  email(value) {
    const text = value.trim();
    if (text === "") return "Введите e-mail";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
      return "Проверьте формат: name@example.ru";
    }
    return "";
  },

  phone(value) {
    if (value.trim() === "") return "Введите телефон";
    // оставляем только цифры
    const digits = value.replace(/\D/g, "");
    if (digits.length !== 11) return "Номер должен содержать 11 цифр";
    return "";
  },

  message(value) {
    if (value.trim().length < 10) return "Опишите вопрос: не меньше 10 символов";
    return "";
  },

  // для флажка передаём checked (true или false)
  consent(checked) {
    return checked ? "" : "Нужно согласие на обработку данных";
  },
};

//Задание 4: вывод ошибки под полем
// Проверяет одно поле, показывает или убирает ошибку, возвращает true, если поле верное
function validateField(field) {
  const rule = rules[field.name];
  if (!rule) return true;

  const value = field.type === "checkbox" ? field.checked : field.value;
  const errorText = rule(value);
  const errorBox = field.closest(".field").querySelector(".error");

  errorBox.textContent = errorText; // только textContent, без innerHTML
  field.classList.toggle("invalid", errorText !== "");
  field.setAttribute("aria-invalid", String(errorText !== ""));

  return errorText === "";
}

//Задание 5: отправка формы
const form = document.querySelector("#feedback-form");
const formFields = form.querySelectorAll("input[name], textarea[name]");
const successMessage = document.querySelector("#form-success");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // страница не перезагружается

  let firstInvalidField = null;
  formFields.forEach((field) => {
    const isValid = validateField(field);
    if (!isValid && firstInvalidField === null) {
      firstInvalidField = field;
    }
  });

  if (firstInvalidField !== null) {
    successMessage.hidden = true;
    firstInvalidField.focus();
    return;
  }

  successMessage.hidden = false;
  form.reset();
  updateCounter(); // reset() не вызывает событие input, обновляем счётчик сами
});

//Задание 6: счётчик символов
const messageField = document.querySelector("#message");
const messageCounter = document.querySelector("#message-counter");

function updateCounter() {
  messageCounter.textContent = `${messageField.value.length} / ${messageField.maxLength}`;
}

messageField.addEventListener("input", updateCounter);

//Задание 10: проверка при вводе (обработчики на форме)
// focusout всплывает, поэтому один обработчик на форме ловит выход из любого поля
form.addEventListener("focusout", (event) => {
  validateField(event.target);
});

// Если ошибка уже показана, проверяем поле при каждом изменении
form.addEventListener("input", (event) => {
  if (event.target.classList.contains("invalid")) {
    validateField(event.target);
  }
  successMessage.hidden = true; // пользователь снова что-то вводит
});

//Задание 7: вопросы-аккордеон (делегирование)
const faq = document.querySelector(".faq");

faq.addEventListener("click", (event) => {
  // ищем вопрос, даже если щёлкнули по вложенному элементу
  const question = event.target.closest(".faq-question");
  if (question === null) return;

  const item = question.closest(".faq-item");
  const isOpen = item.classList.toggle("open");
  question.setAttribute("aria-expanded", String(isOpen));
});

//Задание 8: модальное окно
const modal = document.querySelector("#contact-modal");
const openModalButton = document.querySelector("#open-modal");
const closeModalButton = document.querySelector(".modal-close");

function openModal() {
  modal.hidden = false;
  closeModalButton.focus();
}

function closeModal() {
  modal.hidden = true;
  openModalButton.focus();
}

openModalButton.addEventListener("click", openModal);
closeModalButton.addEventListener("click", closeModal);

// Закрытие по щелчку на затемнённый фон: сам .modal-backdrop, а не окно внутри
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

// Закрытие клавишей Esc
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});

//Задание 9: кнопка «Наверх»
const toTopButton = document.querySelector("#to-top");

function updateToTopButton() {
  toTopButton.classList.toggle("visible", window.scrollY > 400);
}

window.addEventListener("scroll", updateToTopButton);
updateToTopButton(); // на случай, если страница открылась уже прокрученной

toTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
