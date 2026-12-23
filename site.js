/* Fills contact details from config.js */
const links = {
  whatsapp: CONFIG.whatsapp,
  email: "mailto:" + CONFIG.email,
  phone: "tel:" + CONFIG.phone.replace(/\D/g, "")
};
document.querySelectorAll("[data-link]").forEach(a => { a.href = links[a.dataset.link]; });
document.querySelectorAll("[data-text]").forEach(el => { el.textContent = CONFIG[el.dataset.text]; });

/* Registration form: send to Netlify without leaving the page */
const form = document.forms.facilitators;
if (form) {
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const button = form.querySelector("button");
    button.disabled = true;
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!response.ok) throw new Error(response.status);
      const sent = document.getElementById("sent");
      form.hidden = true;
      sent.hidden = false;
      sent.focus();
    } catch {
      /* Never claim success on a failure: hand over to a normal browser submit */
      button.disabled = false;
      form.submit();
    }
  });
}
