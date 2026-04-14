const TELEGRAM_BOT_TOKEN = "8580918832:AAEaV0LzpEm0SIcOgfJ1YS94pZknJQNjCtg";
const TELEGRAM_CHAT_ID = "279130354";

const leadForm = document.getElementById("leadForm");
const formNote = document.getElementById("formNote");

function isTelegramConfigured() {
  return (
    TELEGRAM_BOT_TOKEN !== "8580918832:AAEaV0LzpEm0SIcOgfJ1YS94pZknJQNjCtg" &&
    TELEGRAM_CHAT_ID !== "279130354"
  );
}

async function sendToTelegram(text) {
  const response = await fetch(`https://api.telegram.org/bot${8580918832:AAEaV0LzpEm0SIcOgfJ1YS94pZknJQNjCtg}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      chat_id: 279130354,
      text,
    }),
  });

  if (!response.ok) {
    throw new Error("Telegram API error");
  }
}

if (leadForm && formNote) {
  leadForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(leadForm);
    const name = String(formData.get("name") || "").trim();
    const contact = String(formData.get("contact") || "").trim();

    if (!name || !contact) {
      formNote.textContent = "Пожалуйста, заполните обязательные поля.";
      return;
    }

    if (!isTelegramConfigured()) {
      formNote.textContent =
        "Нужно настроить Telegram в script.js: укажите BOT_TOKEN и CHAT_ID.";
      return;
    }

    formNote.textContent = "Отправляем заявку...";

    const message = [
      "Новая заявка с лендинга",
      `Имя: ${name}`,
      `Контакт: ${contact}`,
      `Дата: ${new Date().toLocaleString("ru-RU")}`,
    ].join("\n");

    try {
      await sendToTelegram(message);
      formNote.textContent = "Спасибо! Заявка отправлена. Я скоро свяжусь с вами.";
      leadForm.reset();
    } catch (error) {
      formNote.textContent =
        "Не удалось отправить заявку. Попробуйте позже или напишите напрямую в Telegram.";
    }
  });
}
