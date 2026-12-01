const cardapio = [
  {
    id: "autorais",
    nome: "Autorais",
    nota: "Criados aqui. O Camaleão muda de cor na mesa.",
    cor: "#a24bff",
    itens: [
      { id: "camaleao", nome: "Camaleão", desc: "Gin, flor de ervilha-borboleta, limão siciliano e tônica. Troca de cor quando o limão cai no copo.", preco: 38, casa: true },
      { id: "rei-da-noite", nome: "Rei da Noite", desc: "Vodca, licor de cassis, framboesa e limão.", preco: 36, casa: true },
      { id: "metamorfose", nome: "Metamorfose", desc: "Cachaça envelhecida, jabuticaba, mel e limão.", preco: 34 },
      { id: "lingua-longa", nome: "Língua Longa", desc: "Rum, maracujá, pimenta-rosa e hortelã.", preco: 35 },
      { id: "camuflagem", nome: "Camuflagem", desc: "Mezcal, abacaxi grelhado, manjericão e tônica.", preco: 40 },
      { id: "luar-vermelho", nome: "Luar Vermelho", desc: "Tequila, melancia, hibisco e sal de pimenta.", preco: 37 }
    ]
  },
  {
    id: "classicos",
    nome: "Clássicos",
    nota: "Do jeito que tem que ser.",
    cor: "#ff3d57",
    itens: [
      { id: "caipirinha", nome: "Caipirinha", desc: "Limão, açúcar e cachaça. Pode ser de vodca ou saquê.", preco: 24 },
      { id: "negroni", nome: "Negroni", desc: "Gin, Campari e vermute rosso, com laranja.", preco: 36 },
      { id: "aperol-spritz", nome: "Aperol Spritz", desc: "Aperol, espumante e água com gás.", preco: 34 },
      { id: "gin-tonica", nome: "Gin Tônica", desc: "Gin London Dry, tônica e especiarias.", preco: 32 },
      { id: "moscow-mule", nome: "Moscow Mule", desc: "Vodca, limão, ginger beer e hortelã.", preco: 33 },
      { id: "margarita", nome: "Margarita", desc: "Tequila, triple sec e limão, com borda de sal.", preco: 32 }
    ]
  },
  {
    id: "cervejas",
    nome: "Chopes e cervejas",
    nota: "Gelada de verdade.",
    cor: "#f0c15a",
    itens: [
      { id: "chope-pilsen", nome: "Chope Pilsen", desc: "300 ml, tirado na hora.", preco: 12 },
      { id: "chope-ipa", nome: "Chope IPA", desc: "300 ml, lupulada e de final amargo.", preco: 16 },
      { id: "long-neck", nome: "Long neck", desc: "Pergunte pelos rótulos do dia.", preco: 12 },
      { id: "artesanal", nome: "Cerveja artesanal", desc: "Garrafa de 500 ml. Rótulos mudam toda semana.", preco: 32 }
    ]
  },
  {
    id: "doses",
    nome: "Doses",
    nota: "Servidas puras, com gelo ou com refri.",
    cor: "#ff8a4c",
    itens: [
      { id: "whisky-12", nome: "Whisky 12 anos", desc: "Dose de 50 ml.", preco: 32 },
      { id: "gin-dose", nome: "Gin London Dry", desc: "Dose de 50 ml.", preco: 24 },
      { id: "vodca-premium", nome: "Vodca premium", desc: "Dose de 50 ml.", preco: 26 },
      { id: "tequila-blanco", nome: "Tequila blanco", desc: "Dose de 50 ml, com limão e sal.", preco: 30 }
    ]
  },
  {
    id: "sem-alcool",
    nome: "Sem álcool",
    nota: "Para quem vai dirigir ou só quer algo bom.",
    cor: "#34d6c2",
    itens: [
      { id: "camaleao-zero", nome: "Camaleão Zero", desc: "Chá de ervilha-borboleta, limão siciliano e tônica. Também muda de cor.", preco: 22, casa: true },
      { id: "soda-italiana", nome: "Soda italiana", desc: "Frutas vermelhas, gelo e água com gás.", preco: 18 },
      { id: "limonada-hibisco", nome: "Limonada de hibisco", desc: "Limão, hibisco e hortelã.", preco: 16 },
      { id: "refrigerante", nome: "Refrigerante", desc: "Lata de 350 ml.", preco: 8 },
      { id: "agua", nome: "Água", desc: "Com ou sem gás.", preco: 6 }
    ]
  },
  {
    id: "petiscos",
    nome: "Petiscos",
    nota: "Para dividir.",
    cor: "#e86ad0",
    itens: [
      { id: "batata-rustica", nome: "Batata rústica", desc: "Com alecrim, alho e maionese da casa.", preco: 28 },
      { id: "dadinho-tapioca", nome: "Dadinho de tapioca", desc: "Com geleia de pimenta.", preco: 32 },
      { id: "bolinho-costela", nome: "Bolinho de costela", desc: "Porção com 8, acompanha molho barbecue.", preco: 38 },
      { id: "frango-crocante", nome: "Frango crocante", desc: "Iscas empanadas com molho de mostarda e mel.", preco: 36 },
      { id: "tabua-frios", nome: "Tábua de frios", desc: "Queijos, embutidos, geleia e torradas.", preco: 62 }
    ]
  }
];

const brl = v => "R$ " + (Number.isInteger(v) ? v : v.toFixed(2).replace(".", ","));

const menu = document.getElementById("menu");
const abas = document.getElementById("abas");
const folha = document.getElementById("folha");
const foto = document.getElementById("foto");
const img = document.getElementById("f-img");

menu.innerHTML = cardapio.map(c =>
  `<section class="sec" id="${c.id}" style="--cor:${c.cor}">
    <h2>${c.nome}</h2>
    <p class="nota">${c.nota}</p>
    ${c.itens.map(i =>
      `<button class="item" type="button" data-c="${c.id}" data-i="${i.id}">
        <span class="nome">${i.nome}${i.casa ? '<em class="selo">da casa</em>' : ""}</span>
        <span class="preco">${brl(i.preco)}</span>
        <span class="desc">${i.desc}</span>
        <span class="ver">ver foto</span>
      </button>`
    ).join("")}
  </section>`
).join("");

abas.innerHTML = cardapio.map(c =>
  `<button type="button" data-a="${c.id}" style="--cor:${c.cor}">${c.nome}</button>`
).join("");

const secoes = [...document.querySelectorAll(".sec")];
const botoes = [...abas.children];

abas.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b) document.getElementById(b.dataset.a).scrollIntoView();
});

function marcar(i) {
  botoes.forEach(b => b.removeAttribute("aria-current"));
  const b = botoes[i];
  b.setAttribute("aria-current", "true");
  abas.scrollTo({ left: b.offsetLeft - (abas.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
}

if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) marcar(secoes.indexOf(e.target)); });
  }, { rootMargin: "-20% 0px -70% 0px" });
  secoes.forEach(s => obs.observe(s));
  new IntersectionObserver(es => {
    abas.classList.toggle("livre", es[0].isIntersecting);
  }).observe(document.getElementById("sentinela"));
}
botoes[0].setAttribute("aria-current", "true");

let aberta = false;
let origem = null;

function abrir(btn) {
  const c = cardapio.find(x => x.id === btn.dataset.c);
  const i = c.itens.find(x => x.id === btn.dataset.i);
  origem = btn;
  document.getElementById("f-nome").textContent = i.nome;
  document.getElementById("f-desc").textContent = i.desc;
  document.getElementById("f-preco").textContent = brl(i.preco);
  foto.className = "foto";
  img.className = "";
  img.alt = i.nome;
  img.onload = () => img.classList.add("ok");
  img.onerror = () => {
    img.onerror = null;
    foto.classList.add("vazia");
    img.alt = "";
    img.src = "img/cam-a.webp";
  };
  img.removeAttribute("src");
  img.src = i.foto || "fotos/" + i.id + ".jpg";
  folha.hidden = false;
  document.body.classList.add("trava");
  history.pushState({ folha: 1 }, "");
  aberta = true;
  folha.querySelector(".fechar").focus();
}

function esconder() {
  folha.hidden = true;
  document.body.classList.remove("trava");
  aberta = false;
  if (origem) origem.focus({ preventScroll: true });
}

function fechar() {
  if (aberta) history.back();
}

menu.addEventListener("click", e => {
  const b = e.target.closest(".item");
  if (b) abrir(b);
});

folha.addEventListener("click", e => {
  if (e.target.closest("[data-fechar]")) fechar();
});

window.addEventListener("popstate", () => {
  if (aberta) esconder();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") fechar();
});
