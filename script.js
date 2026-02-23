// WhatsApp com DDI + DDD + número (sem espaços)
const WHATSAPP_PHONE = "5562981699455";
const DEFAULT_TEXT = "Olá! Quero um orçamento para serviços em geral.";
const COMPANY_NAME = "S.O.S Mão de Obra Serviços em Geral";

function waLink(text) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}
function setHref(id, text) {
  const el = document.getElementById(id);
  if (el) el.href = waLink(text);
}
function openWhats(text) {
  window.open(waLink(text), "_blank", "noopener,noreferrer");
}

document.getElementById("year").textContent = new Date().getFullYear();

function formatPhoneBR(num) {
  const n = String(num).replace(/\D/g, "");
  // 55 + DD + 9xxxxxxxx (13 dígitos)
  if (!n.startsWith("55") || n.length < 12) return "+55 (62) 99302-3993";
  const ddd = n.slice(2, 4);
  const rest = n.slice(4);
  const first = rest.slice(0, 5);
  const last = rest.slice(5, 9);
  return `+55 (${ddd}) ${first}-${last}`;
}

const phoneText = document.getElementById("phoneText");
if (phoneText) phoneText.textContent = formatPhoneBR(WHATSAPP_PHONE);

// Botões WhatsApp
setHref("btnWhatsTop", `${DEFAULT_TEXT}\nEmpresa: ${COMPANY_NAME}`);
setHref("btnWhatsHero", DEFAULT_TEXT);
setHref("btnWhatsTipos", "Olá! Tenho uma dúvida sobre um serviço. Pode me ajudar?");
setHref("btnWhatsContact", "Olá! Quero um orçamento. Minha cidade/bairro é: Goiânia - ");

// Form rápido
const quickForm = document.getElementById("quickForm");
if (quickForm) {
  quickForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(quickForm).entries());

    const msg =
      `Olá! Quero um orçamento.\n` +
      `Serviço: ${data.servico || ""}\n` +
      `Local: ${data.local || ""}\n\n` +
      `Pode me informar valores e disponibilidade?`;

    openWhats(msg);
    quickForm.reset();
  });
}

// Clique nos cards
// ===== Tipos por serviço (edite aqui quando quiser) =====
const SERVICE_TYPES = {
  "Reforma": ["Reforma de cômodo", "Reforma de banheiro", "Reforma de cozinha", "Ajustes e melhorias"],
  "Elétrica": ["Tomadas e interruptores", "Troca de disjuntor", "Instalação de luminárias", "Chuveiro/ventilador"],
  "Hidráulica": ["Vazamento", "Troca de torneira", "Troca de sifão", "Registro/descarga"],
  "Pintura": ["Pintura interna", "Pintura externa", "Massa corrida", "Retoques e acabamento"],
  "Alvenaria": ["Reparo em reboco", "Assentamento de piso", "Pequenas obras", "Correções estruturais leves"],
  "Manutenção": ["Instalações", "Fixações", "Portas e dobradiças", "Pequenos reparos"]
};

// ===== Modal de tipos =====
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalSub = document.getElementById("modalSub");
const modalBody = document.getElementById("modalBody");
const modalWhats = document.getElementById("modalWhats");

let currentService = null;
let currentType = null;

function openModal(service) {
  currentService = service;
  currentType = null;

  modalTitle.textContent = service;
  modalSub.textContent = "Selecione um tipo para enviar no WhatsApp.";
  modalBody.innerHTML = "";

  const types = SERVICE_TYPES[service] || ["Serviço geral"];
  types.forEach((t) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "typebtn";
    b.textContent = t;
    b.addEventListener("click", () => {
      currentType = t;
      document.querySelectorAll(".typebtn").forEach((x) => x.classList.remove("is-active"));
      b.classList.add("is-active");

      const msg =
        `Olá! Quero um orçamento.\n` +
        `Serviço: ${currentService}\n` +
        `Tipo: ${currentType}\n` +
        `Local: Goiânia - \n\n` +
        `Pode me informar valores e disponibilidade?`;

      modalWhats.href = waLink(msg);
    });
    modalBody.appendChild(b);
  });

  // Default do Whats sem tipo
  modalWhats.href = waLink(
    `Olá! Quero um orçamento.\nServiço: ${currentService}\nLocal: Goiânia - \n\nPode me informar valores e disponibilidade?`
  );

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

// Fechar modal
modal.addEventListener("click", (e) => {
  const close = e.target?.getAttribute?.("data-close");
  if (close === "true") closeModal();
});
window.addEventListener("keydown", (e) => {
  if (!modal.hidden && e.key === "Escape") closeModal();
});

// Cards -> abre modal
document.querySelectorAll(".cardx").forEach((card) => {
  card.addEventListener("click", () => {
    const servico = card.getAttribute("data-servico") || "Serviço";
    // se você estiver usando o modal:
    if (typeof openModal === "function") {
      openModal(servico);
      return;
    }
    // fallback: abre direto no WhatsApp
    const msg =
      `Olá! Quero um orçamento.\n` +
      `Serviço: ${servico}\n` +
      `Local: Goiânia - \n\n` +
      `Pode me informar valores e disponibilidade?`;
    openWhats(msg);
  });
});


