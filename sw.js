// sw.js · o "service worker" do app: guarda o app no aparelho para ele abrir sem internet.
//
// - A página vem da rede primeiro, para cada atualização chegar sozinha. Sem rede (ou se a rede
//   demorar mais de 4 segundos), abre a cópia guardada da última vez.
// - Manifesto e ícones SVG: a cópia guardada primeiro (os PNG já vão dentro da página e do manifesto).
// - Letras do Google Fonts: guardadas na primeira vez que carregam, para o app ficar igual sem rede.
// - Os seus dados NÃO passam por aqui: ficam no armazenamento do navegador (localStorage), como antes.
//
// Mudou um ícone ou o manifesto? Troque a VERSAO: a caixa nova substitui a velha.

const VERSAO = "estoque-v1";
const CAIXA_APP = VERSAO + "-app";
const CAIXA_LETRAS = "estoque-letras";
const ESPERA_DA_REDE_MS = 4000;
const LETRAS = ["https://fonts.googleapis.com", "https://fonts.gstatic.com"];

const ARQUIVOS = ["./", "manifest.webmanifest", "icones/icone.svg", "icones/icone-mascara.svg"]; // os PNG vão dentro da página e do manifesto

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CAIXA_APP)
      // cache: "reload" pula o cache do navegador: a caixa nova recebe os arquivos do servidor
      .then((caixa) => caixa.addAll(ARQUIVOS.map((u) => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes
        .filter((n) => n.startsWith("estoque-") && n !== CAIXA_APP && n !== CAIXA_LETRAS)
        .map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

/** O caminho do pedido dentro do app ("icones/icone.svg"; "" é a página), ou null se é de fora. */
function caminhoNoApp(url) {
  const base = self.registration.scope;
  if (!url.startsWith(base)) return null;
  return url.slice(base.length).split("#")[0].split("?")[0];
}

function comPrazo(promessa, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("prazo")), ms);
    promessa.then((r) => { clearTimeout(t); resolve(r); }, (e) => { clearTimeout(t); reject(e); });
  });
}

/** Página: rede primeiro (e a cópia é renovada); sem rede, ou rede lenta, a cópia guardada. */
async function pagina(pedido) {
  const caixa = await caches.open(CAIXA_APP);
  const daRede = fetch(pedido).then(async (resposta) => {
    if (resposta && resposta.ok && resposta.type === "basic" && !resposta.redirected) {
      await caixa.put("./", resposta.clone());
    }
    return resposta;
  });
  daRede.catch(() => {}); // a falha de rede é tratada abaixo
  let resposta = null;
  try {
    resposta = await comPrazo(daRede, ESPERA_DA_REDE_MS);
  } catch {
    resposta = null;
  }
  if (resposta && resposta.ok) return resposta;
  const guardada = await caixa.match("./");
  if (guardada) return guardada;
  if (resposta) return resposta; // erro do servidor e nenhuma cópia
  return daRede; // rede lenta e nenhuma cópia: espera a rede (ou devolve o erro dela)
}

/** Manifesto e ícones SVG: a cópia guardada primeiro; o que faltar vem da rede e é guardado. */
async function doApp(pedido, chave) {
  const caixa = await caches.open(CAIXA_APP);
  const guardada = await caixa.match(chave);
  if (guardada) return guardada;
  const resposta = await fetch(pedido);
  if (resposta && resposta.ok && resposta.type === "basic") await caixa.put(chave, resposta.clone());
  return resposta;
}

/** Letras: arquivo de letra (gstatic) não muda, a cópia basta; a folha de estilo é renovada por trás. */
async function letras(evento) {
  const pedido = evento.request;
  const caixa = await caches.open(CAIXA_LETRAS);
  const guardada = await caixa.match(pedido);
  const buscar = () => fetch(pedido).then(async (resposta) => {
    if (resposta && (resposta.ok || resposta.type === "opaque")) await caixa.put(pedido, resposta.clone());
    return resposta;
  });
  if (!guardada) return buscar();
  if (pedido.url.startsWith("https://fonts.googleapis.com")) evento.waitUntil(buscar().catch(() => {}));
  return guardada;
}

self.addEventListener("fetch", (evento) => {
  const pedido = evento.request;
  if (pedido.method !== "GET") return;
  if (LETRAS.some((o) => pedido.url.startsWith(o + "/"))) {
    evento.respondWith(letras(evento));
    return;
  }
  const caminho = caminhoNoApp(pedido.url);
  if (caminho === null) return; // de fora: não intercepta
  if (pedido.mode === "navigate") {
    if (caminho === "" || caminho === "index.html") evento.respondWith(pagina(pedido));
    return;
  }
  if (ARQUIVOS.includes(caminho)) evento.respondWith(doApp(pedido, new URL(caminho, self.registration.scope).href));
});
