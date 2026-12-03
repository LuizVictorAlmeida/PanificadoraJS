const JS_WA = "5511966087316";

document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  initLiveHours();
  initOrderForm();
});

function initMenu() {
  const btn = document.getElementById("menuToggle");
  const nav = document.getElementById("mobileNav");
  if (!btn || !nav) return;
  const setOpen = (o) => {
    btn.setAttribute("aria-expanded", String(o));
    nav.setAttribute("aria-hidden", String(!o));
    nav.classList.toggle("is-open", o);
  };
  btn.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
}

function initLiveHours() {
  const dot = document.querySelector(".status-dot");
  const txt = document.getElementById("statusText");
  if (!dot || !txt) return;

  try {
    const spHour = Number(
      new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        hour12: false
      }).format(new Date())
    );
    const isOpen = spHour >= 6 && spHour < 22;
    dot.classList.toggle("is-closed", !isOpen);
    txt.textContent = isOpen
      ? "Aberto agora (até 22h) · Rua Luís Góis, 304"
      : "Abre amanhã às 06h · Encomende já pelo WhatsApp";
  } catch {
    // Keep default label
  }
}

function initOrderForm() {
  const form = document.getElementById("jsOrderForm");
  const dateInput = document.getElementById("oDate");
  const err = document.getElementById("oErr");
  if (!form) return;

  const today = new Date().toISOString().split("T")[0];
  if (dateInput) {
    dateInput.min = today;
    dateInput.value = today;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    err.textContent = "";

    const name = document.getElementById("oName").value.trim();
    const type = document.getElementById("oType").value;
    const qty = document.getElementById("oQty").value;
    const rawDate = dateInput.value;
    const notes = document.getElementById("oNotes").value.trim();

    if (!name) {
      err.textContent = "Informe seu nome para enviar a encomenda.";
      document.getElementById("oName").focus();
      return;
    }

    const formatted = rawDate ? rawDate.split("-").reverse().join("/") : "A combinar";
    const lines = [
      "Olá Panificadora JS! Gostaria de fazer uma *encomenda pelo site*:",
      "",
      `*Nome:* ${name}`,
      `*Pedido:* ${type}`,
      `*Quantidade / Porte:* ${qty}`,
      `*Data da retirada:* ${formatted}`
    ];
    if (notes) lines.push(`*Detalhes:* ${notes}`);

    window.open(
      `https://wa.me/${JS_WA}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  });
}
