// ============================================================
// VERDE VIVO PAISAGISMO — script.js
// ============================================================

document.addEventListener("DOMContentLoaded", () => {

  // ----- Menu mobile -----
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  navToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    navToggle.classList.toggle("open");
  });

  // Fecha o menu ao clicar em um link
  nav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.classList.remove("open");
    });
  });

  // ----- Link ativo conforme a rolagem -----
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const setActiveLink = () => {
    const scrollY = window.scrollY + 140;
    let currentId = "inicio";

    sections.forEach((section) => {
      if (scrollY >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  // ----- Animação de entrada (reveal) -----
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ----- Máscara simples de telefone -----
  const telefone = document.getElementById("telefone");

  telefone.addEventListener("input", () => {
    let valor = telefone.value.replace(/\D/g, "").slice(0, 11);

    if (valor.length > 6) {
      valor = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
    } else if (valor.length > 2) {
      valor = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
    } else if (valor.length > 0) {
      valor = `(${valor}`;
    }

    telefone.value = valor;
  });

  // ----- Formulário de contato -----
  const form = document.getElementById("contatoForm");
  const formSuccess = document.getElementById("formSuccess");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Aqui você pode integrar com um serviço de e-mail ou WhatsApp.
    formSuccess.classList.add("visible");
    form.reset();

    setTimeout(() => {
      formSuccess.classList.remove("visible");
    }, 6000);
  });

  // ----- Ano automático no rodapé -----
  const ano = document.getElementById("ano");
  if (ano) {
    ano.textContent = new Date().getFullYear();
  }
});
