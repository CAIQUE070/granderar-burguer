document.addEventListener("DOMContentLoaded", function () {
  if (!window.gsap) {
    console.warn("GSAP não carregado.");
    return;
  }

  // Dados dos 3 lanches mais vendidos
  const burgers = [
    {
      rank: "#1 Mais Vendido",
      emoji: "🍔",
      peso: "Blend 180g na Brasa",
      titulo: "Gran Dera Clássico",
      desc: "Pão brioche selado na manteiga, blend 180g na brasa, cheddar duplo derretido, bacon crocante e molho especial da casa.",
      tags: ["Pão Brioche", "Cheddar Duplo", "Bacon Crocante"],
      preco: "R$ 34,90"
    },
    {
      rank: "#2 Mais Vendido",
      emoji: "🔥",
      peso: "2x Blends 160g",
      titulo: "Duplo Brasa",
      desc: "Dois blends de 160g, dobro de cheddar, cebola caramelizada no shoyu e maionese defumada.",
      tags: ["Carne Dupla", "Cebola Caramelizada", "Maionese Defumada"],
      preco: "R$ 42,90"
    },
    {
      rank: "#3 Mais Vendido",
      emoji: "🥓",
      peso: "Blend 180g + Cream Cheese",
      titulo: "Bacon Supreme",
      desc: "Pão australiano, blend 180g, fatias generosas de bacon defumado, cream cheese e barbecue artesanal.",
      tags: ["Pão Australiano", "Cream Cheese", "Barbecue Artesanal"],
      preco: "R$ 38,90"
    }
  ];

  let current = 0;

  const cardVisual = document.querySelector(".destaque-card-visual");
  const infoBox = document.querySelector(".destaque-info");
  const rankEl = document.getElementById("destaque-rank");
  const emojiEl = document.getElementById("destaque-emoji");
  const pesoEl = document.getElementById("destaque-peso");
  const tituloEl = document.getElementById("destaque-titulo");
  const descEl = document.getElementById("destaque-desc");
  const tagsEl = document.getElementById("destaque-tags");
  const precoEl = document.getElementById("destaque-preco");
  const whatsEl = document.getElementById("destaque-whats");
  const dots = document.querySelectorAll(".destaque-dots .dot");
  const prevBtn = document.getElementById("prev-burger");
  const nextBtn = document.getElementById("next-burger");

  function showBurger(index) {
    current = (index + burgers.length) % burgers.length;
    const item = burgers[current];

    dots.forEach((d, i) => d.classList.toggle("active", i === current));

    gsap.to([cardVisual, infoBox], {
      opacity: 0,
      y: 14,
      duration: 0.22,
      ease: "power2.in",
      onComplete: () => {
        if (rankEl) rankEl.textContent = item.rank;
        if (emojiEl) emojiEl.textContent = item.emoji;
        if (pesoEl) pesoEl.textContent = item.peso;
        if (tituloEl) tituloEl.textContent = item.titulo;
        if (descEl) descEl.textContent = item.desc;
        if (precoEl) precoEl.textContent = item.preco;
        if (tagsEl) {
          tagsEl.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join("");
        }
        if (whatsEl) {
          whatsEl.href = `https://wa.me/5500000000000?text=${encodeURIComponent("Olá! Quero pedir o " + item.titulo)}`;
        }

        gsap.to([cardVisual, infoBox], {
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: "power2.out"
        });
      }
    });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => { showBurger(current - 1); resetAutoPlay(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { showBurger(current + 1); resetAutoPlay(); });
  dots.forEach((dot) => {
    dot.addEventListener("click", () => { showBurger(Number(dot.dataset.index)); resetAutoPlay(); });
  });

  // Auto-play suave do carrossel a cada 4 segundos
  let autoPlayTimer = setInterval(() => showBurger(current + 1), 4000);
  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = setInterval(() => showBurger(current + 1), 4000);
  }

  // Marquee infinito suave com GSAP
  const marqueeTrack = document.querySelector(".marquee-track");
  if (marqueeTrack) {
    gsap.to(marqueeTrack, {
      xPercent: -50,
      repeat: -1,
      duration: 18,
      ease: "none"
    });
  }

  // Flutuação suave contínua no card em destaque
  if (cardVisual) {
    gsap.to(cardVisual, {
      y: -10,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }

  // Animações suaves com GSAP para Header, Hero, Cardápio e Quem Somos
  gsap.from("header .logo", {
    y: -24,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out"
  });

  gsap.from(".navbar", {
    y: -24,
    xPercent: window.innerWidth > 768 ? -50 : 0,
    opacity: 0,
    duration: 0.8,
    delay: 0.1,
    ease: "power2.out"
  });

  gsap.from(".hero-titulo, .hero-subtitulo, .hero-btn", {
    y: 28,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    delay: 0.2,
    ease: "power2.out"
  });

  gsap.from(".burger-card", {
    y: 30,
    opacity: 0,
    duration: 0.7,
    stagger: 0.12,
    delay: 0.3,
    ease: "power2.out"
  });

  gsap.from(".sobre-content, .info-box", {
    y: 24,
    opacity: 0,
    duration: 0.7,
    stagger: 0.12,
    delay: 0.4,
    ease: "power2.out"
  });

  // Filtro de categorias do cardápio com transição suave em GSAP
  const filtroBtns = document.querySelectorAll(".filtro-btn");
  const burgerCards = gsap.utils.toArray(".burger-card");

  filtroBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filtroBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.cat;

      const toShow = [];
      burgerCards.forEach((card) => {
        const match = cat === "todos" || card.dataset.category === cat;
        if (match) {
          card.style.display = "flex";
          toShow.push(card);
        } else {
          card.style.display = "none";
        }
      });

      gsap.fromTo(
        toShow,
        { opacity: 0, y: 18, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.08, ease: "power2.out" }
      );
    });
  });
});
