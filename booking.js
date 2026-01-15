// ✅ Вставь реальный номер WhatsApp автошколы (без + и пробелов)
// Пример: 77071234567
const WHATSAPP_NUMBER = "77077777777";

function setMinDateToday() {
  const dateInput = document.getElementById("date");
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  dateInput.min = `${yyyy}-${mm}-${dd}`;
}
setMinDateToday();

// Если пришли с index.html?course=A или ?course=B — поставим курс
(function prefillCourseFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const c = params.get("course");
  if (!c) return;

  const courseSelect = document.getElementById("course");
  if (c === "A") courseSelect.value = "Категория A";
  if (c === "B") courseSelect.value = "Категория B (МКПП)";
})();

function normalizePhone(phone) {
  return phone.replace(/\D/g, "");
}

function isValidPhone(phoneRaw) {
  const digits = normalizePhone(phoneRaw);
  // частая схема: 11 цифр и начинается с 7 или 8
  if (digits.length !== 11) return false;
  if (!(digits.startsWith("7") || digits.startsWith("8"))) return false;
  return true;
}

function showError(msg) {
  const err = document.getElementById("error");
  err.textContent = msg;
  err.style.display = "block";
}

function clearError() {
  const err = document.getElementById("error");
  err.textContent = "";
  err.style.display = "none";
}

function sendToWhatsApp() {
  clearError();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const city = document.getElementById("city").value.trim();
  const course = document.getElementById("course").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const comment = document.getElementById("comment").value.trim();

  if (!name || !phone || !city || !course || !date || !time) {
    showError("Пожалуйста, заполните все обязательные поля.");
    return;
  }

  if (!isValidPhone(phone)) {
    showError("Введите корректный номер телефона (пример: +7 777 123 45 67).");
    return;
  }

  const text =
`Здравствуйте! Хочу записаться в автошколу Shugyla.
Имя: ${name}
Телефон: ${phone}
Город: ${city}
Курс: ${course}
Дата: ${date}
Время: ${time}` + (comment ? `\nКомментарий: ${comment}` : "");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
}
