// js/contacto.js
// Todavía no hay backend, así que el form arma un mailto: con los datos
// cargados. El día que quieras mandarlo de verdad sin abrir el cliente de
// mail, esto se reemplaza fácil por un fetch a un servicio tipo Formspree
// o EmailJS, o a tu propio endpoint.

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      status.textContent = "Completá los tres campos antes de enviar.";
      status.dataset.state = "error";
      return;
    }

    const subject = encodeURIComponent(`Contacto desde el portfolio — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);

    window.location.href = `mailto:gasparalbisetti@gmail.com?subject=${subject}&body=${body}`;

    status.textContent = "Abriendo tu cliente de mail...";
    status.dataset.state = "ok";
  });
}
