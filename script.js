const leadForm = document.getElementById("leadForm");
const formNote = document.getElementById("formNote");

if (leadForm && formNote) {
  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(leadForm);
    const name = String(formData.get("name") || "").trim();
    const contact = String(formData.get("contact") || "").trim();

    if (!name || !contact) {
      formNote.textContent = "Пожалуйста, заполните обязательные поля.";
      return;
    }

    formNote.textContent = "Спасибо! Заявка отправлена. Мы скоро свяжемся с вами.";
    leadForm.reset();
  });
}
