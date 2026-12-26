// sala/index.js
import { DurableObject as DurableObject2 } from "cloudflare:workers";

// sala/vivo.js
import { DurableObject } from "cloudflare:workers";

// sala/motor.js
function criaMotor(envia, acabou) {
  "use strict";
  const TAU = Math.PI * 2, R = Math.random, cl = (v, a, b) => Math.max(a, Math.min(b, v)), hyp = Math.hypot;
  const nada = () => {
  }, vazio = new Proxy({ append: nada, classList: { add: nada, remove: nada }, style: {} }, { get: (t, k) => k in t ? t[k] : "", set: () => true }), $ = () => vazio, document = { createElement: () => vazio }, localStorage = { getItem: () => null, setItem: nada }, calmo = false, dedo = false;
  const bip = nada, cortina = nada, placaN = nada, solta = nada, pinta = nada, avisa = nada, api = nada, controla = nada, tutorial = nada, passoG = nada, conv = () => false, pedeG = nada, mandaS = (x) => {
    if (typeof x != "string") envia(x);
  }, fimS = (x) => acabou(x, J);
  const FRS = ["Vamos juntos!", "Preciso de ajuda!", "Boa jogada!", "Recuar!", "Ataquem o centro!", "Valeu!"], frases = () => FRS, z = (v) => Math.round((v || 0) * 100), fin = (v) => Number.isFinite(+v) ? +v : 0, mapaT = () => M.map((l) => l.join("")).join(""), SL = {}, AB0 = 0;
  let RS = 0;
  const HER = {
    mestre: { n: "Cavaleiro", d: "L\xE2mina de luz que atravessa", s: "Tremor", hp: 4200, vel: 3.3, alc: 6, dano: 950, rec: 1.35, tiro: "marreta", qt: 1, esp: 0, v: 10, r: 0.36, fura: 1, sup: "tremor", g: [["Escudo", "escudo", "Corta 60% do dano por 3 segundos"], ["Tr\xEAs l\xE2minas", "triplo", "Solta tr\xEAs l\xE2minas de uma vez"]], cap: "#c3cbd9", cam: "#1f7ae0", pele: "#c98a5e", barba: 2 },
    faisca: { n: "Maga", d: "Leque de fogo de perto", s: "Rastro de fogo", hp: 3800, vel: 3.7, alc: 3.9, dano: 430, rec: 1.2, tiro: "faisca", qt: 5, esp: 0.62, v: 12, r: 0.2, sup: "arrancada", g: [["Esquiva", "esquiva", "Corre r\xE1pido para onde est\xE1 andando"], ["C\xEDrculo de fogo", "anel", "Chamas para todos os lados"]], cap: "#7a3fc4", cam: "#7a3fc4", pele: "#8a5636", barba: 0 },
    betao: { n: "Taberneiro", d: "Barril por cima da parede", s: "Banquete (cura)", hp: 6e3, vel: 2.8, alc: 5.8, dano: 900, rec: 1.7, tiro: "massa", qt: 1, esp: 0, v: 7, r: 0.3, lob: 1.25, sup: "marmita", g: [["Barricada", "muro", "Levanta uma cerca na sua frente"], ["Ch\xE3o melado", "piso", "Machuca e deixa lento quem est\xE1 perto"]], cap: "#8b93a8", cam: "#e0412b", pele: "#e8b48c", barba: 1 },
    prumo: { n: "Arqueira", d: "Flecha de longe", s: "Chuva de flechas", hp: 2900, vel: 3.3, alc: 9, dano: 1250, rec: 1.75, tiro: "prego", qt: 1, esp: 0, v: 17, r: 0.22, sup: "rajada", g: [["Pulo pra tr\xE1s", "salto", "Recua e recarrega a arma"], ["Flecha-bomba", "bomba", "Explode e quebra cerca"]], cap: "#4f8f3a", cam: "#4f8f3a", pele: "#f0c6a2", barba: 0 },
    anao: { n: "An\xE3o Ferreiro", d: "Machado pesado que atravessa", s: "Terremoto", hp: 5200, vel: 2.95, alc: 4.7, dano: 1200, rec: 1.5, tiro: "machado", qt: 1, esp: 0, v: 9, r: 0.42, fura: 1, sup: "tremor", g: [["Barricada", "muro", "Levanta uma cerca na sua frente"], ["Escudo", "escudo", "Corta 60% do dano por 3 segundos"]], cap: "#8b93a8", cam: "#8a4f26", pele: "#e8b48c", barba: 2, cartas: 10, gem: 60 },
    bardo: { n: "Bardo", d: "Tr\xEAs notas que se espalham", s: "Balada (cura)", hp: 3600, vel: 3.5, alc: 6.6, dano: 480, rec: 1.25, tiro: "nota", qt: 3, esp: 0.34, v: 11, r: 0.24, sup: "marmita", g: [["Esquiva", "esquiva", "Corre r\xE1pido para onde est\xE1 andando"], ["Nota grave", "piso", "Machuca e deixa lento quem est\xE1 perto"]], cap: "#e0412b", cam: "#ff8a1f", pele: "#8a5636", barba: 1, cartas: 14, gem: 90 },
    sombra: { n: "Sombra", d: "Duas adagas de perto", s: "Bote", hp: 3300, vel: 4, alc: 4.4, dano: 720, rec: 1.1, tiro: "adaga", qt: 2, esp: 0.14, v: 14, r: 0.2, sup: "arrancada", g: [["Esquiva", "esquiva", "Corre r\xE1pido para onde est\xE1 andando"], ["Chuva de adagas", "triplo", "Solta adagas em leque"]], cap: "#343856", cam: "#343856", pele: "#c98a5e", barba: 0, cartas: 18, gem: 130 },
    druida: { n: "Druida", d: "Po\xE7\xE3o que cai em \xE1rea", s: "Tempestade verde", hp: 3500, vel: 3.2, alc: 6.8, dano: 950, rec: 1.6, tiro: "pocao", qt: 1, esp: 0, v: 8, r: 0.28, lob: 1.45, sup: "rajada", g: [["Pulo pra tr\xE1s", "salto", "Recua e recarrega a arma"], ["Roda de po\xE7\xF5es", "anel", "Po\xE7\xF5es para todos os lados"]], cap: "#4f8f3a", cam: "#3d7a4a", pele: "#f0c6a2", barba: 2, cartas: 22, gem: 170 }
  };
  const BASE = ["mestre", "faisca", "betao", "prumo"], NARMA = { marreta: "Espada", faisca: "Cajado", massa: "Barril", prego: "Arco", machado: "Machado", nota: "Ala\xFAde", adaga: "Adagas", pocao: "Po\xE7\xE3o" };
  const CLS = { tanque: [5600, 2.85, 0.9], lutador: [4600, 3.3, 1], ligeiro: [3350, 3.95, 0.95], atirador: [3050, 3.3, 1.04], mago: [3500, 3.4, 1], suporte: [4e3, 3.4, 0.96] };
  const TPL = {
    marreta: [6, 950, 1.35, 1, 0, 10, 0.36, 1],
    faisca: [3.9, 430, 1.2, 5, 0.62, 12, 0.2],
    massa: [5.8, 900, 1.7, 1, 0, 7, 0.3, 0, 1.25],
    prego: [9, 1250, 1.75, 1, 0, 17, 0.22],
    machado: [4.7, 1200, 1.5, 1, 0, 9, 0.42, 1],
    nota: [6.6, 480, 1.25, 3, 0.34, 11, 0.24],
    adaga: [4.4, 720, 1.1, 2, 0.14, 14, 0.2],
    pocao: [6.8, 950, 1.6, 1, 0, 8, 0.28, 0, 1.45],
    presente: [6.4, 980, 1.65, 1, 0, 8, 0.3, 0, 1.35],
    ovo: [6.2, 500, 1.25, 3, 0.3, 11.5, 0.24],
    petala: [4.6, 400, 1.2, 5, 0.55, 12, 0.22],
    marretao: [5.2, 1130, 1.5, 1, 0, 9.5, 0.42, 1],
    piao: [7.4, 820, 1.2, 1, 0, 13, 0.28],
    pedra: [7.2, 900, 1.3, 1, 0, 14, 0.24],
    lanca: [7.6, 1080, 1.55, 1, 0, 15, 0.26, 1],
    folha: [5, 470, 1.15, 4, 0.42, 12, 0.22],
    gelo: [6.4, 520, 1.25, 3, 0.26, 11, 0.24],
    raio: [8.2, 1150, 1.7, 1, 0, 19, 0.24],
    bolha: [6, 560, 1.2, 2, 0.2, 9, 0.3],
    estrela: [5.8, 420, 1.1, 4, 0.3, 14, 0.2],
    pao: [6, 940, 1.6, 1, 0, 8, 0.3, 0, 1.4],
    onda: [5, 1e3, 1.4, 1, 0, 9.5, 0.5, 1]
  };
  const GL = { escudo: ["Escudo", "Corta 60% do dano por 3 segundos"], triplo: ["Golpe triplo", "Solta tr\xEAs golpes de uma vez"], esquiva: ["Esquiva", "Corre r\xE1pido para onde est\xE1 andando"], anel: ["Roda", "Golpes para todos os lados"], muro: ["Barricada", "Levanta uma cerca na sua frente"], piso: ["Ch\xE3o pesado", "Machuca e deixa lento quem est\xE1 perto"], salto: ["Pulo pra tr\xE1s", "Recua e recarrega a arma"], bomba: ["Bomba", "Explode e quebra cerca"] };
  const RAR = { c: ["Comum", 12, 60, "#8b93a8"], r: ["Raro", 20, 110, "#1f7ae0"], e: ["\xC9pico", 32, 180, "#7a3fc4"], l: ["Lend\xE1rio", 50, 280, "#e8a500"], f: ["Festa", 0, 120, "#d8412f"] };
  const novoH = (id, n, d, s, cl2, t, arma, na, sup, g1, g2, rar, pele, cap, cam2, barba, ch, co = [], x = {}) => {
    const [hp, vel, m] = CLS[cl2], [alc, dano2, rec, qt2, esp, v, r, fura, lob] = TPL[t], R2 = RAR[rar], q = [...id].reduce((a, c) => a + c.charCodeAt(0), 0) % 5 - 2, g = (k) => [GL[k][0], k, GL[k][1]];
    HER[id] = { n, d, s, hp: hp - q * 100, vel: Math.round((vel + q * 0.04) * 100) / 100, alc, dano: Math.round(dano2 * m / 10) * 10, rec, tiro: t, qt: qt2, esp, v, r, fura: fura || 0, lob: lob || 0, sup, g: [g(g1), g(g2)], cap, cam: cam2, pele, barba, rar, fixo: 1, arma, na, ch: ch || [], co, cartas: R2[1], gem: R2[2], ...x };
    if (!lob) delete HER[id].lob;
    if (!fura) delete HER[id].fura;
  };
  for (const a of [
    ["saltador", "Sir Saltador", "Tr\xEAs ovos pintados que se espalham", "Disparada", "ligeiro", "ovo", "ovo", "Ovo pintado", "arrancada", "salto", "triplo", "f", "#f0c6a2", "#f4f6fb", "#ff9ec4", 0, 0, [], { festa: "pascoa" }],
    ["rosa", "Rosa de Ferro", "P\xE9talas afiadas de perto", "Abra\xE7o que cura", "suporte", "petala", "petala", "Buqu\xEA", "marmita", "anel", "escudo", "f", "#a8693f", "#ff5c93", "#c22f6a", 0, 0, [], { festa: "maes", pelo: "#4a2618", cil: 1 }],
    ["paizao", "Mestre Construtor", "Marret\xE3o que atravessa", "Martelada no ch\xE3o", "tanque", "marretao", "marretao", "Marret\xE3o", "tremor", "muro", "bomba", "f", "#c98a5e", "#ffc21a", "#1f5fa8", 0, 0, [], { festa: "pais" }],
    ["pipo", "Pipo do Pi\xE3o", "Pi\xE3o r\xE1pido de longe", "Festa dos pi\xF5es", "ligeiro", "piao", "piao", "Pi\xE3o", "rajada", "esquiva", "bomba", "f", "#8a5636", "#e0412b", "#2f9a57", 0, 0, [], { festa: "criancas", tm: 0.9 }],
    ["nicolau", "Nicolau", "Presente-surpresa por cima da parede", "Avalanche", "tanque", "presente", "presente", "Presente", "tremor", "piso", "escudo", "f", "#f0c6a2", "#d8262f", "#d8262f", 0, 0, [], { festa: "natal" }],
    /* comuns */
    ["pastor", "Pastorzinho", "Pedra de funda, reta e certeira", "Chuva de pedras", "atirador", "pedra", "estilingue", "Funda", "rajada", "salto", "triplo", "c", "#c98a5e", "#e9d6a8", "#b98a4a", 0, ["cabelo #5b3722", "faixa #e9d6a8"], ["capa #e9d6a8"], { tm: 0.92 }],
    ["padeira", "Dona Fornada", "P\xE3o quente por cima da parede", "Fornada para o time", "suporte", "pao", "panela", "Assadeira", "marmita", "muro", "piso", "c", "#8a5636", "#ffffff", "#e8b04a", 0, ["cabelo #3a2418", "touca #ffffff"], ["avental #ffffff"], { cil: 1 }],
    ["pescador", "Seu Anzol", "Arp\xE3o que atravessa", "Mar\xE9 alta", "lutador", "lanca", "tridente", "Arp\xE3o", "roda", "esquiva", "piso", "c", "#a8693f", "#e2c169", "#2f7f9a", 1, ["palha #e2c169"], [], { pelo: "#8b8b8b" }],
    ["lenhadora", "Lenhadora", "Machado largo de perto", "Derruba-\xE1rvore", "lutador", "machado", "machado", "Machado", "furia", "muro", "triplo", "c", "#f0c6a2", "#c2452f", "#c2452f", 0, ["longo #d9692a", "faixa #4f8f3a"], [], { cil: 1, pelo: "#d9692a" }],
    ["mensageiro", "Mensageiro Real", "Cartas voadoras em leque", "Entrega urgente", "ligeiro", "folha", "leque", "Cartas", "arrancada", "esquiva", "anel", "c", "#e8b48c", "#1f7ae0", "#1f5fa8", 0, ["cabelo #3a2418", "boina #1f7ae0", "pena #ffffff"], ["mochila #a5672f"]],
    ["guarda", "Guarda-Noturno", "Clar\xE3o de lampi\xE3o de perto", "Luz da madrugada", "tanque", "faisca", "lampiao", "Lampi\xE3o", "muralha", "escudo", "piso", "c", "#e8b48c", "#4b5570", "#343856", 2, ["capacete #4b5570"], ["capa #343856"], { pelo: "#6b6b6b" }],
    ["cozinheiro", "Mestre Panela", "Caldeirada que cai em \xE1rea", "Banquete", "tanque", "pao", "panela", "Panel\xE3o", "marmita", "piso", "anel", "c", "#c98a5e", "#ffffff", "#f4f6fb", 1, ["chef #ffffff"], ["avental #e0412b"]],
    ["espantalho", "Palha\xE7o de Palha", "Foice de folhas secas", "Ventania", "lutador", "folha", "foice", "Foice", "roda", "triplo", "salto", "c", "#e0bd72", "#c79a3c", "#7a5a2e", 0, ["palha #c79a3c", "franja #ffe08a"], ["gola #ffe08a"], { pelo: "#5a3a24" }],
    ["tamborim", "Tamborim", "Batida em onda", "Samba do castelo", "suporte", "onda", "tambor", "Tambor", "marmita", "piso", "esquiva", "c", "#5b3722", "#ffc21a", "#ff8a1f", 0, ["turbante #ffc21a #e0412b"], ["colar #6fe08a"]],
    ["marinheira", "Marinheira", "\xC2ncora pesada", "Tempestade no cais", "tanque", "marretao", "ancora", "\xC2ncora", "tremor", "muro", "escudo", "c", "#e8b48c", "#ffffff", "#1f5fa8", 0, ["longo #ffc861", "marinheiro #ffffff #1f5fa8"], ["gola #ffffff"], { cil: 1, pelo: "#c98a2a" }],
    ["acrobata", "Pirueta", "Estrelas em leque", "Giro no ar", "ligeiro", "estrela", "leque", "Estrelas", "roda", "esquiva", "salto", "c", "#f0c6a2", "#ff5c93", "#7a3fc4", 0, ["coque #ff5c93", "mascara #7a3fc4"], ["gola #ffc21a"], { cil: 1, tm: 0.94, pelo: "#ff5c93" }],
    ["mineiro", "Mineiro", "Pedra bruta lan\xE7ada com for\xE7a", "Desabamento", "lutador", "pedra", "picareta", "Picareta", "tremor", "bomba", "muro", "c", "#a8693f", "#ffc21a", "#6b5a48", 2, ["capacete #ffc21a", "vela"], ["mochila #6b3f22"]],
    /* raros */
    ["raposa", "Raposa Ligeira", "Garras duplas", "Bote da raposa", "ligeiro", "adaga", "garra", "Garras", "arrancada", "esquiva", "triplo", "r", "#f08a3c", "#f08a3c", "#4f8f3a", 0, ["pontudas #f08a3c #fff3dc", "focinho #fff3dc #1b1e3c"], ["cauda #f08a3c #ffffff"], { pelo: "#8a3f14", tm: 0.95 }],
    ["urso", "Urso Guardi\xE3o", "Patada em onda", "Abra\xE7o de urso", "tanque", "onda", "garra", "Patas", "muralha", "piso", "escudo", "r", "#8a5a34", "#8a5a34", "#a53a2a", 0, ["redondas #8a5a34 #d9b08a", "focinho #d9b08a #1b1e3c"], [], { tm: 1.12, pelo: "#4a2c16" }],
    ["coruja", "Mestra Coruja", "Raio de sabedoria, de longe", "Biblioteca voadora", "mago", "raio", "livro", "Livr\xE3o", "rajada", "salto", "piso", "r", "#b98a5a", "#6b4a2c", "#4b3a7a", 0, ["pontudas #6b4a2c #b98a5a", "bico #ffa52a", "oculosr #ffc21a"], ["asas #6b4a2c #b98a5a"], { pelo: "#4a2c16" }],
    ["jangadeiro", "Jangadeiro", "Remo que vai longe", "Onda grande", "atirador", "lanca", "remo", "Remo", "roda", "salto", "esquiva", "r", "#8a5636", "#f2e2b0", "#ffffff", 0, ["palha #f2e2b0", "faixa #e0412b"], ["colar #ffc21a"], { pelo: "#1b1b1b" }],
    ["ginga", "Mestre Ginga", "Rasteira em onda", "Roda de capoeira", "ligeiro", "onda", "berimbau", "Berimbau", "roda", "esquiva", "triplo", "r", "#5b3722", "#ffffff", "#f4f6fb", 1, ["trancas #1b1b1b", "faixa #ffc21a"], ["colar #4f8f3a"], { pelo: "#1b1b1b" }],
    ["vaqueiro", "Vaqueiro do Sert\xE3o", "La\xE7o r\xE1pido", "Estouro da boiada", "lutador", "piao", "laco", "La\xE7o", "arrancada", "esquiva", "muro", "r", "#a8693f", "#9a5a2a", "#7a4420", 1, ["aba #9a5a2a #ffc21a"], ["colar #e0412b"], { pelo: "#2a1a10" }],
    ["pintora", "Pintora", "Bolhas de tinta", "Quadro vivo", "mago", "bolha", "pincel", "Pincel\xE3o", "furia", "anel", "piso", "r", "#e8b48c", "#7a3fc4", "#ffffff", 0, ["longo #2f9ad0", "boina #7a3fc4"], ["avental #ff8a1f"], { cil: 1, pelo: "#1f6a9a" }],
    ["alquimista", "Alquimista", "Frasco que cai em \xE1rea", "Mistura inst\xE1vel", "mago", "pocao", "orbe", "Frascos", "roda", "bomba", "salto", "r", "#f0c6a2", "#e6e6ee", "#2f9a8a", 0, ["arrepiado #e6e6ee", "oculos #ffc21a"], ["avental #6b3f22"], { pelo: "#c9c9d6" }],
    ["escudeira", "Escudeira", "Corte protegido", "Muralha viva", "tanque", "marreta", "escudo", "Escudo", "muralha", "escudo", "triplo", "r", "#8a5636", "#7fb0e8", "#2f5fa8", 0, ["elmo #7fb0e8 #ffffff"], ["capa #e0412b"], { cil: 1 }],
    ["falcoeiro", "Falcoeiro", "Virote de longe", "Voo rasante", "atirador", "prego", "besta", "Besta", "rajada", "salto", "bomba", "r", "#c98a5e", "#4f6f3a", "#6b5a2e", 1, ["aba #4f6f3a #a5672f", "pena #e0412b"], ["capa #4f6f3a"]],
    ["sapo", "Sapo Cavaleiro", "Bolhas que grudam", "Pulo do brejo", "suporte", "bolha", "lanca", "Lan\xE7a", "tremor", "salto", "piso", "r", "#6cc45a", "#6cc45a", "#7a3fc4", 0, ["olhosapo #6cc45a", "coroinha #ffc21a"], ["capa #7a3fc4"], { tm: 0.95, pelo: "#3f8a34" }],
    ["pirata", "Capit\xE3 Mar\xE9", "Bala de canh\xE3o", "Abordagem", "lutador", "pedra", "cimitarra", "Canh\xE3o de m\xE3o", "rajada", "bomba", "esquiva", "r", "#a8693f", "#2a2d4a", "#b3261a", 0, ["longo #1b1b1b", "tricornio #2a2d4a #ffc21a", "tapaolho"], ["gola #ffffff"], { cil: 1 }],
    /* épicos */
    ["rochedo", "Rochedo", "Pedregulho", "Terremoto", "tanque", "pedra", "punho", "Punhos de pedra", "tremor", "muro", "piso", "e", "#8f99ae", "#8f99ae", "#6d7689", 0, ["pedras #737d94 #4f9440"], ["ombros #737d94"], { tm: 1.14, pelo: "#4b5570", olho: "#ff8a1f" }],
    ["princesa", "Princesa Valente", "Estrelas de cristal", "Coroa brilhante", "lutador", "estrela", "cimitarra", "Sabre", "furia", "esquiva", "anel", "e", "#c98a5e", "#ffd23c", "#ff5c93", 0, ["longo #4a2618", "coroa #ffd23c #ff5c93"], ["capa #b06bff", "saia #ff5c93"], { cil: 1 }],
    ["gladiador", "Gladiador", "Tridente que atravessa", "Arena em chamas", "lutador", "lanca", "tridente", "Tridente", "furia", "triplo", "escudo", "e", "#a8693f", "#d9a441", "#9a2a1a", 0, ["elmo #d9a441 #b3261a", "crista #e0412b"], ["ombros #d9a441"]],
    ["inventora", "Inventora", "Raio el\xE9trico", "M\xE1quina maluca", "mago", "raio", "engrenagem", "Engenhoca", "roda", "bomba", "muro", "e", "#f0c6a2", "#e0692a", "#8a5a2e", 0, ["coque #e0692a", "oculos #7fd8ff"], ["mochila #8b93a8", "avental #5a3420"], { cil: 1, pelo: "#a5441a" }],
    ["monge", "Monge do Punho", "Punho de vento", "Mil punhos", "lutador", "onda", "punho", "Punhos", "furia", "esquiva", "triplo", "e", "#e8b48c", "#ff8a1f", "#ff8a1f", 0, ["faixa #ffffff"], ["colar #8a4f26"], { barba: 1 }],
    ["domador", "Domador", "Chicote duplo", "O maior show", "lutador", "adaga", "laco", "Chicote", "roda", "triplo", "esquiva", "e", "#f0c6a2", "#b3261a", "#b3261a", 1, ["cartola #b3261a #ffc21a", "bigode #2a1a10"], ["gola #ffc21a"]],
    ["onca", "On\xE7a-Pintada", "Garras velozes", "Salto da mata", "ligeiro", "adaga", "garra", "Garras", "arrancada", "salto", "triplo", "e", "#f2b84a", "#f2b84a", "#3d7a4a", 0, ["redondas #f2b84a #ffe9b8", "pintas #5a3414", "focinho #ffe9b8 #1b1e3c"], ["cauda #f2b84a #5a3414"], { pelo: "#5a3414" }],
    ["nevasca", "Filha da Neve", "Lascas de gelo", "Nevasca", "mago", "gelo", "orbe", "Orbe gelado", "roda", "piso", "escudo", "e", "#e6f2ff", "#bfe6ff", "#4aa8e0", 0, ["longo #ffffff", "capuz #bfe6ff"], ["capa #ffffff"], { cil: 1, pelo: "#8fb8d8", olho: "#1f9ae0" }],
    ["rino", "Rino Blindado", "Chifrada em onda", "Investida", "tanque", "onda", "clava", "Clava", "arrancada", "muro", "escudo", "e", "#9aa3b5", "#9aa3b5", "#4b5570", 0, ["redondas #9aa3b5 #d6dbe6", "rino #f4efe0"], ["ombros #6d7689"], { tm: 1.15, pelo: "#5c6478" }],
    ["ilusionista", "Ilusionista", "Cartas m\xE1gicas", "Sumi\xE7o", "mago", "estrela", "leque", "Baralho", "arrancada", "anel", "salto", "e", "#e8b48c", "#343856", "#5a2a8a", 0, ["cartola #343856 #b06bff", "bigode #1b1b1b"], ["capa #b3261a", "gola #ffffff"]],
    /* lendários */
    ["leao", "Le\xE3o Coroado", "Rugido em onda", "Rugido do rei", "lutador", "onda", "cimitarra", "Sabre real", "muralha", "triplo", "piso", "l", "#f2b84a", "#c9762a", "#b3261a", 0, ["juba #c9762a", "focinho #ffe9b8 #1b1e3c", "coroa #ffd23c #e0412b"], ["capa #e0412b", "cauda #f2b84a #c9762a"], { tm: 1.08, pelo: "#8a4a14" }],
    ["dragoa", "Cavaleira do Drag\xE3o", "Sopro de fogo em leque", "F\xFAria do drag\xE3o", "lutador", "faisca", "lanca", "Lan\xE7a de fogo", "rajada", "esquiva", "anel", "l", "#c98a5e", "#b3261a", "#7a1f1f", 0, ["elmo #b3261a #ffc21a", "chifres #fff3dc", "longo #1b1b1b"], ["asas #e0412b #ffb45a", "cauda #b3261a #ffc21a"], { cil: 1 }],
    ["trovoada", "Filho do Raio", "Raio certeiro", "C\xE9u em tempestade", "mago", "raio", "cajado", "Cajado do c\xE9u", "rajada", "escudo", "bomba", "l", "#8a5636", "#ffffff", "#1f3f9a", 2, ["arrepiado #ffffff", "coroinha #ffe95c"], ["capa #ffe95c", "ombros #ffe95c"], { pelo: "#ffffff", olho: "#ffe95c" }],
    ["relojoeiro", "Relojoeiro do Tempo", "Engrenagem que gira", "Volta no tempo", "suporte", "piao", "engrenagem", "Engrenagem", "marmita", "salto", "piso", "l", "#f0c6a2", "#5a3420", "#a5672f", 0, ["cartola #5a3420 #ffc21a", "oculosr #ffc21a", "barbona #e6e6ee"], ["mochila #ffc21a"], { pelo: "#c9c9d6" }],
    ["gigante", "Gigante Gentil", "Clava enorme", "Pisada", "tanque", "marretao", "clava", "Clava", "tremor", "muro", "piso", "l", "#a9c47a", "#6b4a2c", "#8a5a2e", 0, ["pontudas #a9c47a #d6e8b0", "topete #5a3a24", "dentes"], ["ombros #6b4a2c"], { tm: 1.24, pelo: "#5a3a24" }],
    ["aguia", "\xC1guia Dourada", "Penas em leque", "Mergulho do c\xE9u", "atirador", "folha", "garra", "Penas de ouro", "arrancada", "salto", "triplo", "l", "#fff3dc", "#e8a500", "#e8a500", 0, ["penas #ffffff #ffc21a", "bico #ff9a1f"], ["asas #e8a500 #ffd23c", "cauda #e8a500 #ffffff"], { pelo: "#8a5a14", olho: "#c9762a" }],
    ["aurora", "Guardi\xE3o da Aurora", "L\xE2mina de luz", "Amanhecer", "tanque", "marreta", "lanca", "Lan\xE7a de luz", "muralha", "escudo", "anel", "l", "#c98a5e", "#ffe08a", "#f4f6fb", 0, ["elmo #ffe08a #ffffff", "halo #ffe95c"], ["asas #ffffff #ffe08a", "ombros #ffe08a"]]
  ]) novoH(...a);
  HER.nicolau.barba = 0;
  for (const k of ["anao", "bardo", "sombra", "druida"]) HER[k].rar = k == "anao" || k == "bardo" ? "c" : "r";
  const nArma = (h) => h.na || NARMA[h.tiro];
  const ALVOS = () => Object.keys(HER).filter((k) => !HER[k].festa && !S.hd.includes(k)).slice(0, 4);
  const fixa = (h, k) => h.fixo ? { ...k, pele: h.pele, cap: h.cap, cam: h.cam, barba: h.barba } : k;
  const COI = { moe: ["moeda", "moedas"], ouro: ["ouro", "ouro"], gem: ["gema", "gemas"] }, qt = (q, m) => q + " " + COI[m][q == 1 ? 0 : 1];
  const ARMD = [["couro", "Couro batido", "+6% de vida", 40, "ouro", "#a5672f", 0.06], ["malha", "Cota de malha", "+10% de vida", 90, "ouro", "#aeb6c6", 0.1], ["placas", "Placas reais", "+16% de vida, 4% mais lento", 180, "ouro", "#ffd23c", 0.16], ["runas", "Armadura de runas", "+12% de vida e cura mais r\xE1pida", 90, "gem", "#7fe3ff", 0.12]];
  const FIOS = [["amolar", "Pedra de amolar", "+6% de dano", 60, "ouro", "#ffffff"], ["fogo", "L\xE2mina flamejante", "Queima por 2 segundos", 120, "ouro", "#ff7a1f"], ["gelo", "A\xE7o congelado", "Deixa o alvo lento", 120, "ouro", "#7fd8ff"], ["sangue", "Fio vampiro", "Recupera 10% do dano", 110, "gem", "#d12a5a"]];
  const PETS = [["gosma", "Gosma", "Cura um pouco sempre", 90, "ouro"], ["lobo", "Lobo cinzento", "Morde quem chega perto", 120, "ouro"], ["golem", "Golem de pedra", "Protege quando voc\xEA apanha", 160, "ouro"], ["ogro", "Ogrinho", "Porrete forte que atrasa", 200, "ouro"], ["coruja", "Coruja s\xE1bia", "Carrega o seu super", 80, "gem"], ["dragao", "Drag\xE3ozinho", "Cospe fogo de longe", 140, "gem"], ["anciao", "Drag\xE3o anci\xE3o", "Fogo grande e forte", 320, "gem"]];
  const PACR = [[1e3, "moe", 4.9], [3e3, "moe", 12.9], [8e3, "moe", 29.9], [100, "ouro", 4.9], [320, "ouro", 14.9], [900, "ouro", 37.9], [80, "gem", 9.9], [270, "gem", 29.9], [600, "gem", 59.9]];
  const PSK = [["Pacote do Inverno", ["gelo", "samurai"], 200], ["Pacote Alado", ["anjo", "fenix"], 320], ["Pacote das Sombras", ["caveira", "robo", "ninja"], 220], ["Pacote da Coroa", ["rei", "ouro"], 260]];
  const reais = (v) => "R$ " + v.toFixed(2).replace(".", ",");
  const NG = [2, 4], NP = 6, NT = 8;
  const MODOS = { time: "Batalha 3x3", ouro: "Corrida do Ouro", laje: "Dono do Trono", solo: "\xDAltimo de p\xE9" };
  const REG = [["Normal", "Sem mudan\xE7a"], ["P\xE9 ligeiro", "Todos correm 20% mais"], ["Vida curta", "Todos com 30% menos vida"], ["Super na veia", "O super carrega em dobro"], ["M\xE3o pesada", "Todo dano 25% maior"], ["Golpe livre", "Golpes voltam na metade do tempo"]];
  const SK = [["padrao", "Cl\xE1ssico", 0], ["bone", "Bobo da corte", 250], ["cangaco", "Viking", 500], ["ninja", "Ladr\xE3o da noite", 800], ["robo", "Cavaleiro sombrio", 1200], ["astro", "Filho do drag\xE3o", 1700], ["rei", "Majestade", 2400], ["ouro", "Ouro maci\xE7o", 4e3], ["samurai", "Samurai", 120, "gem"], ["gelo", "Rei do gelo", 120, "gem"], ["caveira", "Senhor dos ossos", 150, "gem"], ["fenix", "F\xEAnix", 180, "gem"], ["anjo", "Guardi\xE3o alado", 220, "gem"], ["coelho", "Coelhinho", 90, "gem", "pascoa"], ["florida", "Jardim em flor", 90, "gem", "maes"], ["heroipai", "Super-pai", 90, "gem", "pais"], ["soldadinho", "Soldadinho de chumbo", 90, "gem", "criancas"], ["natalino", "Rena encantada", 90, "gem", "natal"]];
  const NIV = [["Vila", 0], ["Cidade", 150], ["Estado", 400], ["Brasil", 800], ["Mundial", 1500]];
  const COD = ["Trov\xE3o", "Lobo Cinza", "Punho de Ferro", "Dona F\xFAria", "Corvo", "Escudo Torto", "Dragonete", "Sir Coragem", "Barba Ruiva", "Espinho", "Falc\xE3o", "Muralha", "Machado Cego", "Tempestade", "Rei Sem Trono", "Coruja", "Urso Bravo", "Flecha Certa", "Rel\xE2mpago", "Capa Preta", "Javali", "Brasa", "Conde Zica", "Lan\xE7a Longa", "Marqu\xEAs", "Tuf\xE3o", "P\xE9 de Vento", "Alcateia", "Rapadura", "Sete Vidas"];
  const RIV = [["Ordem do Drag\xE3o", "DRAG"], ["Lobos do Norte", "LOBO"], ["Guarda Real", "REAL"], ["Corvos Negros", "CORV"], ["Punhos de Ferro", "FERR"]];
  const novo = { cod: COD[R() * COD.length | 0], her: "mestre", modo: "time", rank: 1, pts: 0, som: 1, look: { pele: "#c98a5e", cap: "#c3cbd9", cam: "#1f7ae0", barba: "2", foto: "" }, liga: { n: "Os Valentes", s: "VAL", i: 0, c: "#e0412b", p: 0 }, j: 0, v: 0, d: 0, seq: 0, mel: 0, xp: 0, moe: 200, up: {}, sk: ["padrao"], mus: 1, ouro: 40, gem: 20, hc: {}, hd: [...BASE], arm: [], fio: [], pet: [], mas: "", fes: {}, pas: { x: 0, pr: 0, g: [], p: [] } };
  const ZERO = JSON.stringify(novo), COF = ["moe", "ouro", "gem", "xp", "hc", "hd", "sk", "arm", "fio", "pet", "up", "pas", "fes"];
  let S = novo;
  try {
    const o = JSON.parse(localStorage.getItem("marretas1"));
    if (o) S = { ...novo, ...o, look: { ...novo.look, ...o.look }, liga: { ...novo.liga, ...o.liga } };
  } catch (e) {
  }
  if (S.liga.n == "Os Marretas") {
    S.liga.n = "Os Valentes";
    if (S.liga.s == "MRT") S.liga.s = "VAL";
  }
  if (!HER[S.her] || !S.hd.includes(S.her)) S.her = "mestre";
  if (!MODOS[S.modo]) S.modo = "time";
  for (const h in HER) S.up[h] = { a: 1, p: 1, v: 1, ...S.up[h] };
  const nivX = (x) => {
    let n = 1;
    while (x >= 80 + 40 * n) {
      x -= 80 + 40 * n;
      n++;
    }
    return { n, f: x / (80 + 40 * n), r: 80 + 40 * n - x };
  }, NV = () => nivX(S.xp).n, custo = (l) => 40 * l + 10 * l * l;
  const poder = (h) => {
    const u = S.up[h];
    return u.a + u.p + u.v - 2;
  }, topo = () => Object.keys(HER).reduce((a, b) => poder(b) > poder(a) ? b : a), LP = 2500, LQ = 500, nmD = (n) => n < 5 ? NIV[n][0] : "Lenda " + (n - 4), iniD = (n) => n < 5 ? NIV[n][1] : LP + (n - 5) * LQ, nf = (n) => n < 1e5 ? String(n) : n < 1e6 ? Math.floor(n / 1e3) + " mil" : (n / 1e6).toFixed(1).replace(".", ",") + " mi";
  const salva = () => {
    S.ts = Date.now();
    try {
      localStorage.setItem("marretas1", JSON.stringify(S));
    } catch (e) {
    }
    if (ON.eu) ON.agenda();
  };
  if (!S.gfxV) {
    S.gfxV = 2;
    S.gfx = "";
    S.gfxQ = 0;
  }
  const ON = { eu: null, rede: 0, agenda() {
  } };
  const niv = (p) => {
    let i = 0;
    if (p >= LP) return 5 + Math.floor((p - LP) / LQ);
    NIV.forEach((n, k) => {
      if (p >= n[1]) i = k;
    });
    return i;
  };
  const MEIO = ["..................", "..mm..........mm..", "..mm...TTTT...mm..", ".......T..........", "###..........mm...", ".....mm......mmTT.", ".....mm..##.......", "..T......##....#..", "..T..AA.....m..#..", "mmm..AA..T..m.....", "mmm......T.....mmm", "....TT.......##.mm", "......mm.........."];
  const MAPAS = [["P\xE1tio do Castelo", MEIO], ["Floresta Velha", ["..................", ".TT..mm....mm..TT.", ".T....m....m....T.", "......#....#......", "mm................", "mm..TTT....TTT..mm", "........mm........", ".##.....mm.....##.", ".....A......A.....", "..m..A......A..m..", "..mm....TT....mm..", "T................T", "T...mm......mm...T"]], ["Fosso do Drag\xE3o", ["..................", "...TT........TT...", "...T..........T...", ".m....mm..mm....m.", ".mm...##..##...mm.", "..................", "AAAA..........AAAA", "AAAA...mTTm...AAAA", "........TT........", "..T............T..", "..Tmm........mmT..", "....m..#..#..m....", ".................."]]];
  const MW = 26, MH = 18;
  let M;
  const novoMapa = (m = MEIO) => {
    const a = m.map((l) => [...l]), b = [...m].reverse().map((l) => [...l].reverse());
    const m2 = a.concat(b);
    M = m2[0].map((_, y) => m2.map((l) => l[y]));
  };
  novoMapa();
  const tl = (x, y) => x < 0 || y < 0 || x >= MW || y >= MH ? "#" : M[y | 0][x | 0];
  const pareT = (t) => t == "#" || t == "T" || t == "C", soli = (t) => pareT(t) || t == "A";
  const livre = (x, y, r) => !soli(tl(x - r, y - r)) && !soli(tl(x + r, y - r)) && !soli(tl(x - r, y + r)) && !soli(tl(x + r, y + r));
  function visao(a, b) {
    const d = hyp(b.x - a.x, b.y - a.y), n = Math.ceil(d * 4);
    for (let i = 1; i < n; i++) {
      const x = a.x + (b.x - a.x) * i / n, y = a.y + (b.y - a.y) * i / n;
      if (pareT(tl(x, y)) && !((x | 0) == (b.x | 0) && (y | 0) == (b.y | 0))) return false;
    }
    return true;
  }
  function rota(f, gx, gy) {
    const s = (f.y | 0) * MW + (f.x | 0), t = (gy | 0) * MW + (gx | 0);
    if (s == t) return null;
    const de = new Int16Array(MW * MH).fill(-1), q = [t];
    de[t] = t;
    for (let i = 0; i < q.length; i++) {
      const p2 = q[i];
      if (p2 == s) break;
      const x = p2 % MW, y = p2 / MW | 0;
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const X = x + a, Y = y + b, n = Y * MW + X;
        if (X < 0 || Y < 0 || X >= MW || Y >= MH || de[n] >= 0 || soli(M[Y][X])) continue;
        de[n] = p2;
        q.push(n);
      }
    }
    const p = de[s];
    return p < 0 ? null : { x: p % MW + 0.5, y: (p / MW | 0) + 0.5 };
  }
  function bateC(x, y, q) {
    const c = J.cx.find((c2) => c2.x == (x | 0) && c2.y == (y | 0));
    if (!c) return;
    c.hp -= q;
    po(x, y, "#d9a058", 4);
    if (c.hp <= 0) {
      J.cx.splice(J.cx.indexOf(c), 1);
      M[c.y][c.x] = ".";
      po(c.x + 0.5, c.y + 0.5, "#a5672f", 12, 4);
      solta1(c.x + 0.5, c.y + 0.5, "forca");
    }
  }
  const solta1 = (x, y, k) => {
    let a = x, b = y;
    for (let i = 0; i < 8; i++) {
      a = x + (R() - 0.5) * 1.6;
      b = y + (R() - 0.5) * 1.6;
      if (livre(a, b, 0.25)) break;
      a = x;
      b = y;
    }
    J.it.push({ x: a, y: b, k, t: 0 });
  };
  const caixaP = (f, m) => {
    let o = null;
    for (const c of J.cx) {
      const x = c.x + 0.5, y = c.y + 0.5, d = hyp(x - f.x, y - f.y);
      if (d < m && visao(f, { x, y })) {
        m = d;
        o = { x, y, vx: 0, vy: 0, h: { vel: 0 } };
      }
    }
    return o && { o, d: m };
  };
  function quebra(x, y, r) {
    for (let j = Math.floor(y - r); j <= y + r; j++) for (let i = Math.floor(x - r); i <= x + r; i++) if (tl(i + 0.5, j + 0.5) == "T" && i >= 0 && j >= 0 && i < MW && j < MH && hyp(i + 0.5 - x, j + 0.5 - y) < r + 0.3) {
      M[j][i] = ".";
      po(i + 0.5, j + 0.5, "#a5672f", 7);
    }
  }
  let AB = { t: 0, on: false }, J = null, cam = { x: 9, y: 13 }, treme = 0, T = 0;
  const po = (x, y, c, n = 6, v = 3) => {
    if (J.part.length < 260) for (let i = 0; i < n; i++) {
      const a = R() * TAU, k = R() * v;
      J.part.push({ x, y, vx: Math.cos(a) * k, vy: Math.sin(a) * k - 1, t: 0.5 + R() * 0.3, c, r: 0.05 + R() * 0.09 });
    }
  };
  const feed = (t) => {
    $("feed").textContent = t;
    J.feedT = 2.2;
  };
  function comeca(X = { modo: S.modo, mapa: R() * 3 | 0, reg: 0 }) {
    novoMapa(MAPAS[X.mapa][1]);
    const on = X.on, solo = X.modo == "solo", dif = on ? X.dif ?? 0.35 : S.rank ? cl(S.pts / 1500, 0, 1) : 0.2, ks = Object.keys(HER), nomes = COD.filter((n) => n != S.cod).sort(() => R() - 0.5), riv = RIV[R() * RIV.length | 0];
    J = { solo, mapa: X.mapa, modo: X.modo, reg: X.reg, it: [], cx: [], gt: 2, cont: 15, zona: [0, 0], rank: !on && !X.tut && !!S.rank, eu: 0, apr: 6.2, on: on ? { host: 1, ev: [], n: 0, m: "" } : null, dif, f: [], tiros: [], part: [], nums: [], ond: [], t: solo ? 150 : X.modo == "time" ? 120 : 180, pl: [0, 0], ini: 6.2, fim: 0, feedT: 0, zr: 17, ko: 0 };
    cortina(200);
    const N = solo ? 8 : 6;
    for (let i = 0; i < N; i++) {
      const hu = on ? on[i] : null, eu2 = on ? hu?.s === 0 : !i, hk = hu ? hu.h : eu2 ? X.her || S.her : R() < 0.4 ? ks[R() * 4 | 0] : ks[R() * ks.length | 0], h = HER[hk], time = solo ? i : i < 3 ? 0 : 1;
      const py = solo ? [9, 2, 15.5, 3, 15, 2, 9, 15.5][i] : [9, 5, 13][i % 3], px = solo ? [1.5, 4.5, 8, 13, 18, 21.5, 24.5, 24.5][i] : time ? 24.5 : 1.5;
      if (eu2) J.eu = i;
      const u = hu ? hu.u || { a: 5, p: 5, v: 5 } : eu2 ? S.up[hk] : null, bl = 1 + Math.round(dif * 8) + (S.rank && !on ? Math.max(0, Math.floor((S.pts - 1500) / 120)) : 0), max = Math.round(h.hp * (1 + 0.06 * ((u ? u.v : bl) - 1)) * (X.reg == 2 ? 0.7 : 1)), ro = () => !eu2 && R() < dif * 0.6 + 0.1, kk = hu ? hu.k : eu2 ? { ...S.look, skin: X.skin || S.look.skin } : { ...h, skin: R() < dif * 0.6 + 0.12 ? SK[1 + (R() * (SK.length - 1) | 0)][0] : "padrao", arm: ro() ? ARMD[R() * 4 | 0][0] : "", fio: ro() ? FIOS[R() * 4 | 0][0] : "" }, pk = hu ? hu.p : eu2 ? S.mas : ro() ? PETS[R() * PETS.length | 0][0] : "", va = Math.round(max * (1 + (ARMD.find((a) => a[0] == kk.arm)?.[6] || 0)));
      const f = { i, eu: eu2, h, time, hp: va, max: va, pet: pk ? { k: pk, x: px, y: py, t: 1, d: 1 } : null, fala: null, bl, sl: hu ? hu.s : null, rem: hu && hu.s ? { x: 0, y: 0, t: T } : null, ma: u ? 1 + 0.06 * (u.a - 1) : (0.55 + dif * 0.3) * (1 + 0.05 * (bl - 1)), mp: u ? 1 + 0.06 * (u.p - 1) : (0.55 + dif * 0.45) * (1 + 0.05 * (bl - 1)), nv: hu ? hu.nv || 8 : eu2 ? NV() : bl, pod: hu ? hu.o || 0 : on && !X.dif ? 0 : eu2 ? poder(hk) : bl * 3 - 2, cd: [0, 0], tur: 0, turT: 0, esc: 0, escq: 0, ouro: 0, forca: 0, x: px, y: py, bx: px, by: py, ang: px < 13 ? 0 : Math.PI, mun: 3, sup: 0, passo: 0, fl: 0, rev: 0, dor: 9, morto: 0, lento: 0, arr: 0, vx: 0, vy: 0, k: kk, nome: hu ? hu.n : eu2 ? S.cod : nomes[i], sig: hu ? hu.g : solo ? eu2 ? S.liga.s : RIV[i % 5][1] : time ? riv[1] : S.liga.s, pen: R(), rt: null, lado: R() < 0.5 ? 1 : -1, ko: 0 };
      if (!livre(f.x, f.y, 0.3)) {
        let b;
        for (let r = 1; r < 5 && !b; r++) for (let a = 0; a < 12 && !b; a++) {
          const x = cl(px + Math.cos(a / 12 * TAU) * r, 0.5, MW - 0.5), y = cl(py + Math.sin(a / 12 * TAU) * r, 0.5, MH - 0.5);
          if (livre(x, y, 0.3)) b = [x, y];
        }
        if (b) {
          f.x = f.bx = b[0];
          f.y = f.by = b[1];
        }
      }
      J.f.push(f);
    }
    if (solo) for (let i = 0, n = 0; i < 400 && n < 10; i++) {
      const x = 1 + R() * (MW - 2) | 0, y = 1 + R() * (MH - 2) | 0;
      let ok = 1;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if ("#TAC".includes(tl(x + a, y + b))) ok = 0;
      if (ok && !J.f.some((f) => hyp(f.x - x - 0.5, f.y - y - 0.5) < 2)) {
        M[y][x] = "C";
        J.cx.push({ x, y, hp: 2500 });
        n++;
      }
    }
    cam.x = eu().x;
    cam.y = eu().y;
    if (ON.eu && !on && !X.tut) J.pid = api("partida", { modo: X.modo, treino: !S.rank }).then((x) => x.id).catch((e) => {
      avisa(e.message + " Esta partida n\xE3o vai valer.");
      return null;
    });
    $("lobby").hidden = true;
    $("tFim").hidden = true;
    $("hud").hidden = false;
    $("frs").hidden = true;
    $("tSor").hidden = true;
    feed(X.modo == "ouro" ? "Junte 10 pepitas e segure" : X.modo == "laje" ? "Domine o c\xEDrculo do centro" : solo ? "Seja o \xFAltimo de p\xE9" : S.liga.n + "\ncontra " + riv[0]);
  }
  const eu = () => J.f[J.eu | 0];
  const noMato = (f) => tl(f.x, f.y) == "m";
  const ve = (a, b) => a.time == b.time || !noMato(b) || b.rev > 0 || hyp(a.x - b.x, a.y - b.y) < 2.4;
  function perto(f, max = 99, los) {
    let m, md = max;
    for (const o of J.f) if (o.time != f.time && !o.morto && ve(f, o)) {
      const d = hyp(o.x - f.x, o.y - f.y);
      if (d < md && (!los || visao(f, o))) {
        md = d;
        m = o;
      }
    }
    return m && { o: m, d: md };
  }
  const MD = (f) => f.ma * F0(f) * (f.k.fio == "amolar" ? 1.06 : 1), MS = (f) => f.mp * F0(f), F0 = (f) => (1 + f.forca * 0.1) * (f.turT > 0 ? 1.25 : 1) * (J.reg == 4 ? 1.25 : 1);
  function dano(f, q, de, seco) {
    if (f.morto || J.fim) return;
    if (f.esc > 0) q *= 1 - f.escq;
    if (f.turT > 0) q *= 0.8;
    if (J.solo && de) q *= 0.7;
    if (q <= 0) return;
    f.hp -= q;
    if (de && !seco) {
      const w = de.k.fio;
      if (w == "fogo") {
        f.qm = 2;
        f.qd = q * 0.09;
        f.qe = de;
      } else if (w == "gelo") f.lento = Math.max(f.lento, 0.7);
      else if (w == "sangue") de.hp = Math.min(de.max, de.hp + q * 0.1);
    }
    f.fl = 0.7;
    f.dor = 0;
    f.rev = Math.max(f.rev, 0.8);
    if (de) {
      de.sup = cl(de.sup + q / 4200 * (J.reg == 3 ? 2 : 1), 0, 1);
      if (J.on) J.on.ev.push([0, f.i, de.i, Math.round(q)]);
      if (de.eu || f.eu) J.nums.push({ x: f.x + (R() - 0.5) * 0.5, y: f.y - 1.4, t: 0.8, v: Math.round(q), c: f.eu ? "#ff8d78" : "#fff" });
    }
    if (f.eu) {
      treme = 0.15;
      bip(150, 0.12, "sawtooth", 0.05);
    } else if (de?.eu) bip(420, 0.06, "square", 0.03);
    if (f.hp <= 0) {
      f.hp = 0;
      f.morto = J.solo ? 999 : 3;
      if (J.on) J.on.ev.push([1, f.i, de ? de.i : -1]);
      po(f.x, f.y - 0.5, f.k.cam, 16, 5);
      J.ond.push({ x: f.x, y: f.y, r: 1.2, t: 0.35, c: "#fff" });
      if (de) {
        de.ko++;
        if (!de.eu && R() < 0.3) diz(de, ["Boa!", "Mais um!", "Pela honra!", "Segura essa!"][R() * 4 | 0]);
        if (J.modo == "time" && !J.tut) J.pl[de.time]++;
        if (de.nv >= NP) {
          de.hp = Math.min(de.max, de.hp + de.max * 0.2);
          po(de.x, de.y - 0.8, "#6fe08a", 8);
        }
      }
      for (let i = 0; i < f.ouro; i++) solta1(f.x, f.y, "ouro");
      f.ouro = 0;
      if (J.solo) for (let i = 0; i <= Math.min(4, f.forca); i++) solta1(f.x, f.y, "forca");
      placaN(de, f);
      bip(f.eu ? 200 : 620, 0.3, "triangle", 0.09, f.eu ? 50 : 900);
      if (J.tut) return;
      if (J.solo) {
        const v = J.f.filter((o) => !o.morto);
        f.pos = v.length + 1;
        if (J.on) {
          if (v.length < 2 || !v.some((o) => o.sl != null)) acaba(1);
        } else if (f.eu) acaba(v.length + 1);
        else if (v.length == 1) acaba(1);
      } else if (J.modo == "time" && J.pl[de?.time] >= 8) acaba();
    }
  }
  function acaba(pos) {
    if (J.fim) return;
    J.fim = 1.6;
    J.pos = pos;
  }
  function fecha() {
    if (J.on) return fechaOn();
    const m = eu(), p = J.pos;
    let q = 0, tit, res;
    if (J.solo) {
      res = p <= 3 ? 1 : -1;
      q = [35, 24, 15, -2, -5, -8, -11, -15][p - 1];
      tit = p == 1 ? "\xDAltimo de p\xE9!" : p + "\xBA lugar";
    } else {
      const [a, b] = J.pl;
      res = a > b ? 1 : a < b ? -1 : 0;
      q = [-15, 5, 30][res + 1];
      tit = ["Derrota", "Empate", "Vit\xF3ria!"][res + 1];
    }
    RS = res;
    const pid = J.pid;
    premia(res, q + (q > 0 ? Math.min(m.ko, J.solo ? 7 : 15) : 0), m.ko, tit, J.rank);
    if (pid) fimOn(pid, { res, pos: p || 1, ko: m.ko }, 1);
    $("hud").hidden = true;
    $("tFim").hidden = false;
    pinta();
    solta();
  }
  function premia(res, q, ko, tit, rk) {
    if (ON.eu) {
      $("fT").textContent = tit;
      $("rG").textContent = "...";
      $("fD").textContent = "Conferindo o resultado no servidor.";
      $("fN").textContent = $("fL").textContent = "";
      $("fC").hidden = true;
      $("fV").hidden = $("fD2").hidden = true;
      setTimeout(() => {
        if (!J && !$("tFim").hidden && $("fC").hidden && $("fD2").hidden) $("fV").hidden = $("fD2").hidden = false;
      }, 14e3);
      return;
    }
    const n0 = niv(S.pts), l0 = NV();
    S.j++;
    if (res > 0) {
      S.v++;
      S.seq = Math.max(1, S.seq + 1);
      S.mel = Math.max(S.mel, S.seq);
    } else if (res < 0) {
      S.d++;
      S.seq = Math.min(-1, S.seq - 1);
    }
    const bon = res > 0 ? 10 * Math.min(5, S.seq - 1) : 0;
    let moe = (res > 0 ? 60 : res < 0 ? 20 : 35) + ko * 5 + bon, xp = (res > 0 ? 100 : 45) + ko * 10;
    if (!rk) {
      moe = Math.round(moe / 2);
      xp = Math.round(xp / 2);
    }
    if (rk) {
      const a = S.pts;
      if (res > 0 && S.seq >= 3) q += Math.min(10, S.seq);
      S.pts = Math.max(0, a + q);
      q = S.pts - a;
      if (q > 0) S.liga.p += q;
    } else q = 0;
    const our = rk ? (res > 0 ? 8 : 3) + ko : 2, gm = rk && res > 0 ? 1 : 0;
    S.ouro += our;
    S.gem += gm;
    S.pas.x += xp;
    S.xp += xp;
    const l = NV(), n = niv(S.pts);
    let L = [];
    for (let i = l0 + 1; i <= l; i++) {
      moe += 50 * i;
      L.push("N\xEDvel " + i + "! " + (i == 2 ? "Primeiro golpe liberado." : i == 4 ? "Segundo golpe liberado." : i == 6 ? "F\xF4lego de campe\xE3o liberado." : i == 8 ? "Turbo liberado." : "") + " +" + 50 * i + " moedas");
    }
    if (n > n0) L.push("Subiu para a divis\xE3o " + nmD(n) + "!");
    if (n < n0) L.push("Caiu para a divis\xE3o " + nmD(n));
    S.moe += moe;
    salva();
    $("fT").textContent = tit;
    $("rG").textContent = rk ? (q >= 0 ? "+" : "") + q : "Treino";
    $("fD").textContent = (rk ? Math.abs(q) == 1 ? "trof\xE9u" : "trof\xE9us" : "Treino vale metade das moedas e n\xE3o mexe nos trof\xE9us") + (bon && rk ? ". B\xF4nus pela sequ\xEAncia inclu\xEDdo." : "");
    num($("fN"), [["Moedas", "+" + moe], ["Ouro", "+" + our], ["Gemas", "+" + gm], ["Experi\xEAncia", "+" + xp], ["Nocautes", ko], seqT()]);
    $("fL").textContent = L.join("\n");
    $("fL").style.whiteSpace = "pre-line";
    sorteiaC(rk ? res > 0 ? 3 : 2 : 1);
  }
  const seqT = () => [S.seq < 0 ? "Derrotas seguidas" : "Vit\xF3rias seguidas", Math.abs(S.seq)];
  const num = (e, l) => {
    e.textContent = "";
    for (const [a, b] of l) {
      const s = document.createElement("span"), x = document.createElement("b");
      x.textContent = b;
      s.append(x, a);
      e.append(s);
    }
  };
  function golpe(f, i) {
    if (conv()) {
      if (f.eu && f.nv >= NG[i] && !(f.cd[i] > 0)) {
        f.cd[i] = 0.5;
        pedeG(f, { a: "g", i });
        bip(520, 0.18, "triangle", 0.07, 900);
      }
      return;
    }
    if (f.nv < NG[i] || f.cd[i] > 0 || f.morto || J.ini > 0 || J.fim || f.arr > 0) return;
    const h = f.h, k = h.g[i][1], p = perto(f, 8), a = p ? Math.atan2(p.o.y - f.y, p.o.x - f.x) : f.ang;
    f.cd[i] = [10, 14][i] * (J.reg == 5 ? 0.5 : 1);
    bip(520, 0.18, "triangle", f.eu ? 0.07 : 0.02, 900);
    if (k != "esquiva") f.ang = a;
    if (k == "escudo") {
      f.esc = 3;
      f.escq = 0.6;
    } else if (k == "triplo") for (const z2 of [-0.3, 0, 0.3]) solT(f, a + z2, h.alc, h, 0.8);
    else if (k == "anel") for (let j = 0; j < 12; j++) solT(f, j / 12 * TAU, 3.4, h);
    else if (k == "esquiva" || k == "salto") {
      f.arr = 0.22;
      f.inof = 1;
      f.ja = /* @__PURE__ */ new Set();
      f.aa = k == "salto" ? a + Math.PI : hyp(f.vx, f.vy) > 0.1 ? Math.atan2(f.vy, f.vx) : f.ang;
      if (k == "salto") f.mun = 3;
    } else if (k == "muro") {
      const s = /* @__PURE__ */ new Set();
      for (const z2 of [-1, 0, 1]) {
        const x = f.x + Math.cos(a) * 1.8 - Math.sin(a) * z2 | 0, y = f.y + Math.sin(a) * 1.8 + Math.cos(a) * z2 | 0;
        if (x >= 0 && y >= 0 && x < MW && y < MH && M[y][x] == "." && !J.f.some((o) => !o.morto && Math.abs(o.x - x - 0.5) < 0.83 && Math.abs(o.y - y - 0.5) < 0.83)) {
          M[y][x] = "T";
          po(x + 0.5, y + 0.5, "#a5672f", 5);
        }
      }
    } else if (k == "piso") {
      J.ond.push({ x: f.x, y: f.y, r: 2.6, t: 0.5, c: "#c6cad3" });
      area(f, f.x, f.y, 2.6, 700 * MD(f), (o) => o.lento = 2.5);
    } else {
      solT(f, a, Math.min(p ? p.d : 6, 8), { ...h, lob: 1.7, v: 12, tiro: "massa", dano: 1100 });
      J.tiros.at(-1).q = 1;
    }
  }
  function turbo(f) {
    if (conv()) {
      if (f.tur >= 1) pedeG(f, { a: "t" });
      return;
    }
    if (f.nv < NT || f.tur < 1 || f.morto || J.ini > 0 || J.fim) return;
    f.tur = 0;
    f.turT = 6;
    J.ond.push({ x: f.x, y: f.y, r: 1.6, t: 0.5, c: "#b06bff" });
    bip(300, 0.5, "sawtooth", f.eu ? 0.08 : 0.02, 1200);
  }
  function ataca(f, a, dist) {
    if (conv()) {
      if (f.eu && f.mun >= 1 && !(f.rec > 0) && !f.morto && !(J.ini > 0)) {
        f.mun--;
        f.rec = 0.28;
        f.ang = a;
        f.atq = 0.3;
        pedeG(f, { a: "a", g: z(a) / 100, d: z(dist) / 100 });
        bip(300, 0.09, "square", 0.04);
      }
      return;
    }
    if (f.mun < 1 || f.rec > 0 || f.morto || J.ini > 0 || J.fim) {
      if (f.eu && f.mun < 1 && !f.morto && J.ini <= 0 && !J.fim && !J.tut) feed("Sem golpes! Recarregando...");
      return;
    }
    f.mun--;
    f.rec = 0.28;
    f.ang = a;
    f.rev = 1;
    f.dor = Math.min(f.dor, 1);
    const h = f.h;
    f.atq = 0.3;
    for (let i = 0; i < h.qt; i++) {
      const b = a + (h.qt > 1 ? (i / (h.qt - 1) - 0.5) * h.esp : 0);
      solT(f, b, h.lob ? cl(dist || h.alc, 1, h.alc) : h.alc, h);
    }
    bip({ marreta: 240, faisca: 900, massa: 130, prego: 700 }[h.tiro] || 480, 0.09, "square", f.eu ? 0.04 : 0.012);
  }
  function solT(f, a, alc, h, m = 1) {
    J.tiros.push({ x: f.x + Math.cos(a) * 0.3, y: f.y + Math.sin(a) * 0.3, vx: Math.cos(a) * h.v, vy: Math.sin(a) * h.v, a, d: 0, max: alc, dano: h.dano * m * MD(f), r: h.r, k: h.tiro, f, fura: h.fura, lob: h.lob, ja: /* @__PURE__ */ new Set() });
  }
  function area(f, x, y, r, q, ex) {
    for (const c of [...J.cx]) if (hyp(c.x + 0.5 - x, c.y + 0.5 - y) < r + 0.4) bateC(c.x, c.y, q);
    for (const o of J.f) if (o.time != f.time && !o.morto && hyp(o.x - x, o.y - y) < r + 0.3) {
      dano(o, q, f);
      if (ex) ex(o);
    }
  }
  function superG(f, a, dist) {
    if (conv()) {
      if (f.eu && f.sup >= 1) {
        f.sup = 0;
        f.ang = a;
        f.atq = 0.3;
        pedeG(f, { a: "s", g: z(a) / 100, d: z(dist) / 100 });
        bip(180, 0.45, "sawtooth", 0.07, 700);
      }
      return;
    }
    if (f.sup < 1 || f.morto || J.ini > 0 || J.fim) return;
    f.sup = 0;
    f.rev = 1.5;
    f.ang = a;
    const h = f.h, m = MS(f);
    f.tur = Math.min(1, f.tur + 0.34);
    bip(180, 0.45, "sawtooth", 0.07, 700);
    if (h.sup == "tremor") {
      J.ond.push({ x: f.x, y: f.y, r: 3.2, t: 0.5, c: "#ffc21a" });
      quebra(f.x, f.y, 3);
      area(f, f.x, f.y, 3.2, 1500 * m, (o) => o.lento = 2);
      if (f.eu) treme = 0.35;
    } else if (h.sup == "arrancada") {
      f.arr = 0.38;
      f.inof = 0;
      f.aa = a;
      f.ja = /* @__PURE__ */ new Set();
    } else if (h.sup == "marmita") {
      J.ond.push({ x: f.x, y: f.y, r: 4, t: 0.6, c: "#6fe08a" });
      for (const o of J.f) if (o.time == f.time && !o.morto && hyp(o.x - f.x, o.y - f.y) < 4) {
        o.hp = Math.min(o.max, o.hp + 2400 * f.mp);
        po(o.x, o.y - 0.8, "#6fe08a", 8);
      }
    } else if (h.sup == "roda") {
      J.ond.push({ x: f.x, y: f.y, r: 1.4, t: 0.5, c: "#ffc21a" });
      for (let i = 0; i < 12; i++) solT(f, a + i * TAU / 12, Math.min(6, h.alc), h, (h.lob ? 0.85 : 1.25) * m / MD(f));
    } else if (h.sup == "furia") {
      f.turT = Math.max(f.turT, 5);
      f.hp = Math.min(f.max, f.hp + 1300 * f.mp);
      J.ond.push({ x: f.x, y: f.y, r: 1.8, t: 0.5, c: "#ff8a1f" });
    } else if (h.sup == "muralha") {
      J.ond.push({ x: f.x, y: f.y, r: 4, t: 0.6, c: "#7fd8ff" });
      for (const o of J.f) if (o.time == f.time && !o.morto && hyp(o.x - f.x, o.y - f.y) < 4) {
        o.esc = 4;
        o.escq = 0.6;
        o.hp = Math.min(o.max, o.hp + 700 * f.mp);
      }
    } else for (let i = 0; i < 6; i++) f.fila = (f.fila || []).concat({ t: i * 0.07, a: a + (i - 2.5) * 0.07 });
  }
  const diz = (f, t) => {
    f.fala = { t, s: 2.6 };
  };
  function petz(f, dt) {
    const p = f.pet;
    if (!p) return;
    const lado = Math.cos(f.ang) < 0 ? 1 : -1, X = f.x + lado * 0.85, Y = f.y + 0.25, q = Math.min(1, dt * 5);
    if (Math.abs(X - p.x) > 0.05) p.d = X > p.x ? 1 : -1;
    p.x += (X - p.x) * q;
    p.y += (Y - p.y) * q;
    if ((p.t -= dt) > 0) return;
    const k = p.k, m = MD(f);
    if (k == "gosma") {
      p.t = 1.5;
      if (f.hp < f.max) {
        f.hp = Math.min(f.max, f.hp + f.max * 0.025);
        po(p.x, p.y - 0.4, "#b06bff", 3, 2);
      }
      return;
    }
    if (k == "coruja") {
      p.t = 1;
      f.sup = Math.min(1, f.sup + 0.03);
      return;
    }
    if (k == "golem") {
      if (f.dor < 0.5 && !(f.esc > 0)) {
        f.esc = 1.5;
        f.escq = 0.5;
        p.t = 9;
      } else p.t = 0.2;
      return;
    }
    const longe = k == "dragao" || k == "anciao", e = perto(f, longe ? 5.5 : 2.6, true);
    if (!e) {
      p.t = 0.25;
      return;
    }
    p.d = e.o.x > p.x ? 1 : -1;
    if (longe) {
      const a = Math.atan2(e.o.y - 0.25 - p.y, e.o.x - p.x);
      solT(f, a, 6.5, { ...f.h, v: 11, lob: 0, fura: 0, dano: k == "dragao" ? 240 : 420, r: k == "dragao" ? 0.2 : 0.32, tiro: "faisca" });
      const b = J.tiros.at(-1);
      b.x = p.x;
      b.y = p.y - 0.3;
      p.t = k == "dragao" ? 1.6 : 1.9;
    } else {
      p.x = e.o.x - p.d * 0.6;
      p.y = e.o.y;
      po(e.o.x, e.o.y - 0.5, "#fff", 5);
      dano(e.o, (k == "lobo" ? 300 : 420) * m, f, 1);
      if (k == "ogro") e.o.lento = 0.9;
      p.t = k == "lobo" ? 1.6 : 2.5;
    }
  }
  function anda(f, dx, dy, dt) {
    const l = hyp(dx, dy);
    if (l < 0.05) {
      f.vx = f.vy = 0;
      return;
    }
    if (l > 1) {
      dx /= l;
      dy /= l;
    }
    const v = f.h.vel * (f.lento > 0 ? 0.6 : 1) * (f.turT > 0 ? 1.25 : 1) * (J.reg == 1 ? 1.2 : 1) * (f.k.arm == "placas" ? 0.96 : 1) * dt;
    f.vx = dx;
    f.vy = dy;
    if (livre(f.x + dx * v, f.y, 0.3)) f.x += dx * v;
    if (livre(f.x, f.y + dy * v, 0.3)) f.y += dy * v;
    f.passo += dt * 11;
    if (!(f.atq > 0)) f.ang = Math.atan2(dy, dx);
  }
  function robo(f, dt) {
    f.pen -= dt;
    const p = perto(f, J.solo ? 99 : 99), h = f.h, cz = { x: 13, y: 9 };
    if (f.pen <= 0) {
      f.pen = 0.25 + R() * 0.25;
      if (R() < 0.25) f.lado *= -1;
      let alvo;
      const fora = J.solo && hyp(f.x - 13, f.y - 9) > J.zr - 1.5;
      f.foge = f.hp < f.max * 0.3 && f.dor < 4 && R() < 0.85;
      if (fora) alvo = cz;
      else if (f.foge && p) {
        const a = Math.atan2(f.y - p.o.y, f.x - p.o.x);
        for (let i = 0; i < 7 && !alvo; i++) {
          const b = a + (i % 2 ? 1 : -1) * i * 0.35, x = cl(f.x + Math.cos(b) * 4, 1, MW - 1), y = cl(f.y + Math.sin(b) * 4, 1, MH - 1);
          if (livre(x, y, 0.3)) alvo = { x, y };
        }
      } else {
        let it, md = J.solo ? 5 : 8;
        for (const o of J.it) {
          const d = hyp(o.x - f.x, o.y - f.y);
          if (d < md) {
            md = d;
            it = o;
          }
        }
        const cx = J.solo && (!p || p.d > 5) && f.forca < 4 && J.cx.reduce((m, c) => {
          const d = hyp(c.x + 0.5 - f.x, c.y + 0.5 - f.y);
          return d < 9 && (!m || d < m.d) ? { x: c.x + 0.5, y: c.y + 0.5, d } : m;
        }, null);
        if (J.modo == "ouro" && f.ouro >= 3 && J.pl[f.time] >= 10) alvo = { x: f.bx, y: f.by };
        else if (it && (!p || p.d > 2.5)) alvo = it;
        else if (cx) alvo = cx;
        else if (J.modo == "laje" && hyp(f.x - 13, f.y - 9) > 1.6) alvo = cz;
        else if (J.modo == "ouro" && (!p || p.d > 6)) alvo = cz;
        else if (p) alvo = p.o;
        else alvo = J.solo ? cz : { x: f.time ? 6 : 20, y: f.by };
      }
      if (alvo && soli(tl(alvo.x, alvo.y)) && tl(alvo.x, alvo.y) != "C") alvo = cz;
      f.rt = alvo && rota(f, alvo.x, alvo.y);
      f.fo = fora;
    }
    const vis = p && (h.lob || visao(f, p.o));
    let dx = 0, dy = 0;
    if (p && vis && p.d < h.alc * 0.8 && !f.foge && !f.fo) {
      const a = Math.atan2(p.o.y - f.y, p.o.x - f.x), k = p.d < h.alc * 0.5 && h.alc > 4 ? -0.6 : 0.25;
      dx = Math.cos(a) * k - Math.sin(a) * f.lado * 0.8;
      dy = Math.sin(a) * k + Math.cos(a) * f.lado * 0.8;
    } else if (f.rt) {
      dx = f.rt.x - f.x;
      dy = f.rt.y - f.y;
      const l = hyp(dx, dy);
      if (l < 0.12) {
        f.pen = 0;
      } else {
        dx /= l;
        dy /= l;
      }
    }
    anda(f, dx, dy, dt);
    if (J.solo && !(p && vis && p.d < h.alc) && R() < dt * 3) {
      const c = caixaP(f, h.alc * 0.8);
      if (c) ataca(f, Math.atan2(c.o.y - f.y, c.o.x - f.x), c.d);
    }
    if (p && p.d < 4.5 && R() < dt * 0.35) golpe(f, R() < 0.5 ? 0 : 1);
    if (p && p.d < 5) turbo(f);
    if (p && vis && p.d < h.alc * 0.95) {
      const t = p.d / h.v * J.dif * 0.9, o = p.o, ex = o.x + o.vx * o.h.vel * t, ey = o.y + o.vy * o.h.vel * t, a = Math.atan2(ey - f.y, ex - f.x) + (R() - 0.5) * (0.5 - J.dif * 0.38);
      if (f.sup >= 1 && (h.sup == "tremor" ? p.d < 2.8 : h.sup == "marmita" ? f.hp < f.max * 0.6 : h.sup == "arrancada" ? p.d < 4 : 1)) superG(f, a);
      if (R() < dt * (1.1 + J.dif * 2.6)) ataca(f, a, p.d);
    }
  }
  function regras(dt) {
    if (J.modo == "ouro") {
      if ((J.gt -= dt) < 0 && J.it.length + J.f.reduce((s, f) => s + f.ouro, 0) < 26) {
        J.gt = 4.5;
        solta1(13, 9, "ouro");
      }
      J.pl = [0, 1].map((t) => J.f.reduce((s, f) => s + (f.time == t ? f.ouro : 0), 0));
      const [a, b] = J.pl, w = a >= 10 && a > b ? 0 : b >= 10 && b > a ? 1 : -1;
      if (w != J.w) {
        J.w = w;
        J.cont = 15;
        if (w >= 0) feed(w ? "O rival tem o ouro. Derrube quem carrega!" : "Segure o ouro!");
      }
      if (w >= 0 && (J.cont -= dt) <= 0) acaba();
    }
    if (J.modo == "laje") {
      const n = [0, 0];
      for (const f of J.f) if (!f.morto && hyp(f.x - 13, f.y - 9) < 2.6) n[f.time]++;
      J.dono = n[0] && !n[1] ? 0 : n[1] && !n[0] ? 1 : -1;
      if (J.dono >= 0) {
        J.zona[J.dono] = Math.min(100, J.zona[J.dono] + dt * 2.4);
        if (J.zona[J.dono] >= 100) {
          J.pl = J.zona.map(Math.floor);
          acaba();
        }
      }
      J.pl = J.zona.map(Math.floor);
    }
    J.it = J.it.filter((o) => {
      o.t += dt;
      if (o.t < 0.35) return true;
      const f = J.f.find((f2) => !f2.morto && hyp(f2.x - o.x, f2.y - o.y) < 0.75);
      if (!f) return true;
      if (o.k == "ouro") f.ouro++;
      else {
        f.forca++;
        f.max += 400;
        f.hp += 400;
      }
      if (f.eu) bip(780, 0.1, "triangle", 0.07, 1200);
      return false;
    });
  }
  function passo(dt) {
    if (conv()) return passoG(dt);
    if (J.on) estado(dt);
    if (J.tut) {
      tutorial(dt);
      if (!J) return;
    }
    if (J.ini > 0) {
      const a = Math.ceil(J.ini);
      J.ini -= dt;
      if (Math.ceil(J.ini) != a && a < 5 && !J.tut) bip(J.ini <= 0 ? 880 : 440, 0.15, "triangle", 0.08, J.ini <= 0 ? 880 : 440);
    } else if (!J.fim) {
      J.t -= dt;
      regras(dt);
      if (J.t <= 0) {
        if (J.solo) J.t = 0;
        else acaba();
      }
    }
    if (J.fim) {
      J.fim -= dt;
      if (J.fim <= 0) {
        fecha();
        J = null;
        return;
      }
    }
    if (J.solo && J.ini <= 0) J.zr = Math.max(1.5, 17 - Math.max(0, 150 - J.t - 12) * 0.16);
    if ((J.feedT -= dt) < 0) $("feed").textContent = "";
    const jogando = J.ini <= 0 && !J.fim;
    for (const f of J.f) {
      if (f.morto) {
        if (!J.solo && (f.morto -= dt) <= 0) {
          f.morto = 0;
          f.hp = f.max;
          f.esc = 2;
          f.escq = 1;
          f.x = f.bx;
          f.y = f.by;
          f.mun = 3;
          f.dor = 9;
          f.arr = 0;
          f.fila = null;
          f.qm = 0;
          if (f.pet) {
            f.pet.x = f.x;
            f.pet.y = f.y;
          }
        }
        continue;
      }
      f.fl = Math.max(0, f.fl - dt * 5);
      f.rev -= dt;
      f.rec = (f.rec || 0) - dt;
      f.atq = (f.atq || 0) - dt;
      f.lento -= dt;
      f.dor += dt;
      f.cd[0] -= dt;
      f.cd[1] -= dt;
      f.esc -= dt;
      f.turT -= dt;
      f.mun = Math.min(3, f.mun + dt / (f.h.rec * (f.eu || f.sl != null ? 0.5 : 1)));
      if (f.dor > 3.2) f.hp = Math.min(f.max, f.hp + f.max * (f.k.arm == "runas" ? 0.24 : 0.16) * dt);
      if (f.fala && (f.fala.s -= dt) < 0) f.fala = null;
      if (!jogando) continue;
      if (f.qm > 0) {
        const a = Math.ceil(f.qm * 2);
        f.qm -= dt;
        if (Math.ceil(f.qm * 2) != a) {
          po(f.x, f.y - 0.6, "#ff7a1f", 4);
          dano(f, f.qd, f.qe, 1);
          if (f.morto) continue;
        }
      }
      petz(f, dt);
      if (J.solo && hyp(f.x - 13, f.y - 9) > J.zr) {
        dano(f, 900 * dt);
        if (f.morto) continue;
      }
      if (f.arr > 0) {
        f.arr -= dt;
        for (let i = 0; i < 3; i++) {
          const v = 13 * dt / 3, x = f.x + Math.cos(f.aa) * v, y = f.y + Math.sin(f.aa) * v;
          if (!f.inof) quebra(x, y, 0.5);
          if (livre(x, f.y, 0.3)) f.x = x;
          if (livre(f.x, y, 0.3)) f.y = y;
        }
        po(f.x, f.y - 0.3, "#ffc21a", 2);
        if (!f.inof) {
          for (const o of J.f) if (o.time != f.time && !o.morto && !f.ja.has(o) && hyp(o.x - f.x, o.y - f.y) < 1) {
            f.ja.add(o);
            dano(o, 1300 * MS(f), f);
          }
        }
        continue;
      }
      if (f.fila) {
        f.fila = f.fila.filter((q) => {
          if ((q.t -= dt) > 0) return true;
          solT(f, q.a, 9, f.h, 0.6 * f.mp / f.ma);
          return false;
        });
        if (!f.fila.length) f.fila = null;
      }
      if (f.eu) controla(f, dt);
      else if (f.rem) {
        if (T - f.rem.t > 1.5) f.rem.x = f.rem.y = 0;
        anda(f, f.rem.x, f.rem.y, dt);
      } else if (!f.esp) robo(f, dt);
    }
    J.tiros = J.tiros.filter((b) => {
      const v = hyp(b.vx, b.vy) * dt, n = Math.ceil(v / 0.2);
      for (let i = 0; i < n; i++) {
        b.x += b.vx * dt / n;
        b.y += b.vy * dt / n;
        b.d += v / n;
        if (b.lob) {
          if (b.d >= b.max) {
            if (b.q) quebra(b.x, b.y, 1.4);
            J.ond.push({ x: b.x, y: b.y, r: b.lob, t: 0.35, c: "#c6cad3" });
            po(b.x, b.y, "#9aa0ab", 9);
            area(b.f, b.x, b.y, b.lob, b.dano, (o) => o.lento = 1.2);
            return false;
          }
          continue;
        }
        if (pareT(tl(b.x, b.y))) {
          if (tl(b.x, b.y) == "C") bateC(b.x, b.y, b.dano);
          po(b.x, b.y, "#ffe95c", 4);
          return false;
        }
        for (const o of J.f) if (o.time != b.f.time && !o.morto && !b.ja.has(o) && hyp(o.x - b.x, o.y - 0.25 - b.y) < b.r + 0.42) {
          b.ja.add(o);
          dano(o, b.dano, b.f);
          po(b.x, b.y, "#fff", 4);
          if (!b.fura) return false;
        }
        if (b.d >= b.max) return false;
      }
      return true;
    });
    resto(dt);
  }
  function resto(dt) {
    if (J.kf) for (const k of J.kf) k.t -= dt;
    for (const p of J.part) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 6 * dt;
      p.t -= dt;
    }
    J.part = J.part.filter((p) => p.t > 0);
    for (const o of J.ond) o.t -= dt;
    J.ond = J.ond.filter((o) => o.t > 0);
    for (const n of J.nums) {
      n.t -= dt;
      n.y -= dt * 1.2;
    }
    J.nums = J.nums.filter((n) => n.t > 0);
    treme = Math.max(0, treme - dt);
    const s = Math.max(0, Math.ceil(J.modo == "ouro" && J.w >= 0 ? J.cont : J.t)), un = J.modo == "laje" ? "%" : "", pl = $("placar");
    const mt = eu().time, txt = J.tut ? "Treino" : J.solo ? "Restam " + J.f.filter((f) => !f.morto).length : `${J.pl[mt] + un}|${Math.floor(s / 60)}:${String(s % 60).padStart(2, 0)}|${J.pl[1 - mt] + un}`;
    if (txt != J.txt) {
      J.txt = txt;
      pl.textContent = "";
      if (J.solo || J.tut) pl.textContent = txt;
      else {
        const [a, b, c] = txt.split("|"), i = document.createElement("i"), u = document.createElement("u");
        i.textContent = a;
        u.textContent = c;
        pl.append(i, "  " + b + "  ", u);
      }
    }
  }
  function doConv(s, m) {
    const f = J?.on?.host && J.f.find((f2) => f2.sl === s);
    if (!f || !m) return;
    f.rem.t = T;
    if (Array.isArray(m.m)) {
      f.rem.x = cl(fin(m.m[0]), -1, 1);
      f.rem.y = cl(fin(m.m[1]), -1, 1);
      return;
    }
    const a = fin(m.g), d = cl(fin(m.d), 0, 30) || void 0;
    if (m.a == "a") ataca(f, a, d);
    else if (m.a == "s") superG(f, a, d);
    else if (m.a == "g") golpe(f, m.i == 1 ? 1 : 0);
    else if (m.a == "t") turbo(f);
    else if (m.a == "f") {
      const i = m.i | 0, t = frases()[i];
      if (t && !f.fala) {
        diz(f, t);
        J.on.ev.push([2, f.i, i]);
      }
    }
  }
  function estado(dt) {
    const o = J.on;
    if ((o.n += dt) < 1 / 15) return;
    o.n = 0;
    const mp = mapaT(), x = {
      t: "s",
      i: z(J.ini),
      T: z(J.t),
      p: J.pl,
      w: J.w ?? -1,
      c: z(J.cont),
      d: J.dono ?? -1,
      z: z(J.zr),
      q: J.fim ? 1 : 0,
      f: J.f.map((f) => [z(f.x), z(f.y), z(f.ang), Math.ceil(f.hp), Math.ceil(f.max), z(f.mun), z(f.sup), z(f.morto), z(Math.max(0, f.esc)), z(Math.max(0, f.turT)), z(Math.max(0, f.lento)), z(Math.max(0, f.rev)), z(f.arr > 0 ? 0 : f.vx), z(f.arr > 0 ? 0 : f.vy), f.ouro, f.forca, z(Math.max(0, f.cd[0])), z(Math.max(0, f.cd[1])), z(f.tur), z(f.pet?.x), z(f.pet?.y), f.pet?.d || 1]),
      b: J.tiros.map((b) => [z(b.x), z(b.y), z(b.vx), z(b.vy), z(b.a), z(b.d), z(b.max), b.k, z(b.lob), b.q ? 1 : 0, b.f.i]),
      o: J.ond.filter((o2) => !o2.en).map((o2) => (o2.en = 1, [z(o2.x), z(o2.y), z(o2.r), z(o2.t), o2.c])),
      g: J.it.map((o2) => [z(o2.x), z(o2.y), o2.k]),
      e: o.ev
    };
    if (mp != o.m) x.m = o.m = mp;
    o.ev = [];
    mandaS(x);
  }
  function fechaOn() {
    const x = { t: "f", p: J.pl, o: J.f.map((f) => f.pos || 1), k: J.f.map((f) => f.ko) };
    mandaS(x);
    mandaS("#0");
    fimS(x);
  }
  return {
    comeca(X) {
      S.rank = 1;
      S.pts = 0;
      comeca(X);
      J.on.m = mapaT();
      return { t: "i", modo: J.modo, mapa: J.mapa, reg: J.reg, m: J.on.m, f: J.f.map((f) => ({ h: Object.keys(HER).find((k) => HER[k] == f.h), e: f.time, x: z(f.x), y: z(f.y), v: f.max, k: f.k, n: f.nome, g: f.sig, p: f.pet?.k || "", s: f.sl, nv: f.nv, o: f.pod })) };
    },
    passo(dt) {
      if (!J) return false;
      T += dt;
      passo(dt);
      return !!J;
    },
    manda(s, m) {
      doConv(s, m);
    },
    liga(s, on) {
      const f = J?.f.find((f2) => f2.sl === s);
      if (f) f.rem = on ? { x: 0, y: 0, t: T } : null;
    },
    vivo: () => !!J,
    estado: () => J
  };
}

// sala/vivo.js
var le = (req) => JSON.parse(decodeURIComponent(req.headers.get("x-sala") ?? "%7B%7D"));
var par = () => {
  const [a, b] = Object.values(new WebSocketPair());
  b.accept();
  return [a, b];
};
var DICA = { SA: "sam", NA: "enam", EU: "weur", AS: "apac", OC: "oc", AF: "afr" };
var Fila = class extends DurableObject {
  constructor(c, e) {
    super(c, e);
    this.l = [];
    this.espera = 7e3;
    this.so = 9e3;
  }
  async fetch(req) {
    if (req.headers.get("upgrade") !== "websocket") return new Response("fila", { status: 426 });
    const x = le(req), [cli, w] = par();
    if (x.espera) {
      this.espera = x.espera;
      this.so = x.so;
    }
    for (const v of this.l.filter((q2) => q2.j === x.j)) this.tira(v, 4e3);
    const q = { w, j: x.j, pts: x.info.pts | 0, info: x.info, reg: x.reg, t: Date.now() };
    this.l.push(q);
    const sai = () => {
      this.l = this.l.filter((v) => v !== q);
    };
    w.addEventListener("close", () => {
      sai();
      try {
        w.close();
      } catch {
      }
    });
    w.addEventListener("error", sai);
    this.relogio ??= setInterval(() => this.junta().catch((e) => console.error(e)), 1e3);
    this.conta();
    return new Response(null, { status: 101, webSocket: cli });
  }
  tira(q, cod = 1e3) {
    this.l = this.l.filter((v) => v !== q);
    setTimeout(() => {
      try {
        q.w.close(cod, "fim");
      } catch {
      }
    }, 1500);
  }
  conta() {
    for (const q of this.l) try {
      q.w.send(JSON.stringify({ n: this.l.length }));
    } catch {
    }
  }
  async junta() {
    const agora = Date.now();
    this.l.sort((a, b) => a.t - b.t);
    for (let i = 0; i < 40 && this.l.length; i++) {
      const v = this.l[0], esp = agora - v.t, tol = 150 + esp / 1e3 * 70, g = [v, ...this.l.slice(1).filter((q) => Math.abs(q.pts - v.pts) <= tol).sort((a, b) => Math.abs(a.pts - v.pts) - Math.abs(b.pts - v.pts))].slice(0, 6);
      if (g.length >= 6 || g.length >= 2 && esp >= this.espera) await this.abre(g);
      else if (esp >= this.so) {
        try {
          v.w.send('{"so":1}');
        } catch {
        }
        this.tira(v);
      } else break;
    }
    if (!this.l.length) {
      clearInterval(this.relogio);
      this.relogio = null;
    } else this.conta();
  }
  async abre(g) {
    this.l = this.l.filter((q) => !g.includes(q));
    const id = crypto.randomUUID(), r = (n) => Math.floor(Math.random() * n), me = g.reduce((s, q) => s + q.pts, 0) / g.length;
    const cfg = { modo: ["time", "ouro", "laje", "solo"][r(4)], mapa: r(3), reg: r(6), dif: Math.max(0.15, Math.min(1, me / 1500)), jog: g.map((q) => ({ j: q.j, info: q.info })) };
    const a = this.env.ARENA;
    await a.get(a.idFromName(id), { locationHint: DICA[g[0].reg] }).fetch("https://arena/prepara", { method: "POST", body: JSON.stringify(cfg) });
    for (const q of g) {
      try {
        q.w.send(JSON.stringify({ vai: id }));
      } catch {
      }
      this.tira(q);
    }
  }
};
var Arena = class extends DurableObject {
  async fetch(req) {
    const u = new URL(req.url);
    if (u.pathname === "/prepara") {
      if (this.cfg) return new Response("j\xE1", { status: 409 });
      this.cfg = await req.json();
      this.ws = /* @__PURE__ */ new Map();
      this.fecha = setTimeout(() => this.comeca(), 5e3);
      return new Response("ok");
    }
    const x = le(req);
    if (u.pathname === "/tem") return Response.json({ ok: !!this.cfg?.jog.some((q) => q.j === x.j) && !this.r });
    if (u.pathname === "/resultado") {
      const r = this.r ?? await this.ctx.storage.get("r");
      return Response.json(r?.[x.j] ?? null);
    }
    if (req.headers.get("upgrade") !== "websocket") return new Response("arena", { status: 426 });
    const [cli, w] = par(), i = this.cfg?.jog.findIndex((q) => q.j === x.j) ?? -1;
    if (i < 0 || this.r) {
      w.send('!{"t":"erro","m":"Esta batalha j\xE1 acabou."}');
      w.close(4e3, "fim");
      return new Response(null, { status: 101, webSocket: cli });
    }
    const s = i + 1, velho = this.ws.get(s);
    this.ws.set(s, w);
    if (velho) try {
      velho.close(4e3, "fim");
    } catch {
    }
    let seg = 0, n = 0;
    w.addEventListener("message", (e) => {
      const m = e.data;
      if (typeof m !== "string" || this.ws.get(s) !== w) return;
      if (m === "p") return w.send("P");
      const a = Math.floor(Date.now() / 1e3);
      if (a !== seg) {
        seg = a;
        n = 0;
      }
      if (++n > 60 || m[0] !== "{" || m.length > 400) return;
      try {
        this.motor?.manda(s, JSON.parse(m));
      } catch {
      }
    });
    const sai = () => {
      if (this.ws.get(s) === w) {
        this.ws.delete(s);
        this.motor?.liga(s, false);
      }
      try {
        w.close();
      } catch {
      }
    };
    w.addEventListener("close", sai);
    w.addEventListener("error", sai);
    w.send(`!{"t":"oi","slot":${s},"cod":""}`);
    if (this.ini) {
      this.motor.liga(s, true);
      w.send(this.ini);
    } else if (this.ws.size === this.cfg.jog.length) this.comeca();
    return new Response(null, { status: 101, webSocket: cli });
  }
  todos(x) {
    const t = JSON.stringify(x);
    for (const w of this.ws.values()) try {
      w.send(t);
    } catch {
    }
  }
  comeca() {
    if (this.motor || !this.cfg) return;
    clearTimeout(this.fecha);
    const { modo, mapa, reg, dif, jog } = this.cfg, vaga = modo === "solo" ? [0, 7, 3, 4, 1, 6] : [0, 3, 1, 4, 2, 5], on = [];
    jog.forEach((q, i2) => on[vaga[i2]] = { ...q.info, s: i2 + 1 });
    this.motor = criaMotor((x) => this.todos(x), (x, J) => this.acaba(x, J));
    const i = this.motor.comeca({ modo, mapa, reg, dif, on });
    this.ini = JSON.stringify(i);
    this.todos(i);
    jog.forEach((_, k) => {
      if (!this.ws.has(k + 1)) this.motor.liga(k + 1, false);
    });
    let ult = Date.now(), so = 0;
    this.roda = setInterval(() => {
      const a = Date.now();
      let d = Math.min(0.25, (a - ult) / 1e3);
      ult = a;
      so = this.ws.size ? 0 : so + d;
      if (so > 15) return this.para();
      try {
        for (; d > 1e-3; d -= 0.034) if (!this.motor.passo(Math.min(d, 0.034))) return this.para();
      } catch (e) {
        console.error("arena", e);
        this.todos({ t: "x" });
        this.para();
      }
    }, 33);
  }
  acaba(x, J) {
    const r = {};
    for (const f of J.f) if (f.sl) {
      const pos = x.o[f.i] | 0, a = x.p[f.time] | 0, b = x.p[1 - f.time] | 0;
      r[this.cfg.jog[f.sl - 1].j] = { modo: J.modo, res: J.solo ? pos <= 3 ? 1 : -1 : Math.sign(a - b), pos: pos || 1, ko: x.k[f.i] | 0 };
    }
    this.r = r;
    this.ctx.storage.put("r", r);
    this.ctx.storage.setAlarm(Date.now() + 36e5);
  }
  para() {
    clearInterval(this.roda);
    this.r ??= {};
    setTimeout(() => {
      for (const w of this.ws.values()) try {
        w.close(1e3, "fim");
      } catch {
      }
    }, 4e3);
  }
  async alarm() {
    await this.ctx.storage.deleteAll();
  }
};

// sala/index.js
var MAX = 6;
var MyDurableObject = class extends DurableObject2 {
  constructor(ctx, env) {
    super(ctx, env);
    this.conta = /* @__PURE__ */ new Map();
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("p", "P"));
  }
  dentro(menos) {
    return this.ctx.getWebSockets().filter((w) => w !== menos && w.readyState === 1).map((w) => ({ w, a: w.deserializeAttachment() })).filter((x) => x.a && !x.a.fora);
  }
  diz(w, x) {
    try {
      w.send("!" + JSON.stringify(x));
    } catch {
    }
  }
  lista(menos) {
    const l = this.dentro(menos), x = { t: "lista", l: l.map((q) => ({ s: q.a.slot, ...q.a.info })).sort((a, b) => a.s - b.s) };
    for (const q of l) this.diz(q.w, x);
  }
  tira(w, motivo) {
    const a = w.deserializeAttachment();
    if (a) w.serializeAttachment({ ...a, fora: 1 });
    this.diz(w, { t: "erro", m: motivo });
    try {
      w.close(4e3, "fim");
    } catch {
    }
  }
  async fetch(req) {
    if (req.headers.get("upgrade") !== "websocket") return new Response("sala", { status: 426 });
    const { j, cod, criar, info } = JSON.parse(decodeURIComponent(req.headers.get("x-sala") ?? "%7B%7D")), [cli, srv] = Object.values(new WebSocketPair());
    let l = this.dentro();
    const dono = l.find((x) => x.a.slot === 0);
    let erro = "";
    if (!j || !info) erro = "Entrada inv\xE1lida.";
    else if (criar) {
      if (l.length) erro = "Tente criar a sala de novo.";
    } else if (!dono) erro = "Sala n\xE3o encontrada. Confira o c\xF3digo com quem criou.";
    else if (dono.a.j === j) erro = "Esta conta j\xE1 \xE9 a dona da sala. Use outra conta neste aparelho.";
    else if (dono.a.jogando) erro = "A batalha j\xE1 come\xE7ou. Tente de novo quando ela acabar.";
    else {
      const velho = l.find((x) => x.a.j === j);
      if (velho) {
        this.tira(velho.w, "Voc\xEA entrou por outro aparelho.");
        l = this.dentro(velho.w);
      }
      if (l.length >= MAX) erro = "A sala est\xE1 cheia.";
    }
    if (erro) {
      srv.accept();
      this.diz(srv, { t: "erro", m: erro });
      srv.close(4e3, "fim");
      return new Response(null, { status: 101, webSocket: cli });
    }
    let slot = 0;
    if (!criar) for (slot = 1; l.some((x) => x.a.slot === slot); ) slot++;
    this.ctx.acceptWebSocket(srv);
    srv.serializeAttachment({ j, slot, info });
    this.diz(srv, { t: "oi", slot, cod });
    this.lista();
    return new Response(null, { status: 101, webSocket: cli });
  }
  webSocketMessage(w, m) {
    const a = w.deserializeAttachment();
    if (!a || a.fora || typeof m !== "string" || !m) return;
    const s = Math.floor(Date.now() / 1e3), c = this.conta.get(w);
    if (!c || c.s !== s) this.conta.set(w, { s, n: 1 });
    else if (++c.n > 60) {
      if (c.n > 400) this.tira(w, "Mensagens demais.");
      return;
    }
    if (a.slot === 0) {
      if (m === "#1" || m === "#0") return w.serializeAttachment({ ...a, jogando: m === "#1" });
      if (m[0] !== "{" || m.length > 2e4) return;
      for (const x of this.dentro(w)) try {
        x.w.send(m);
      } catch {
      }
    } else if (m[0] === "{" && m.length <= 400) {
      const d = this.dentro(w).find((x) => x.a.slot === 0);
      if (d) try {
        d.w.send(a.slot + ":" + m);
      } catch {
      }
    }
  }
  sai(w) {
    this.conta.delete(w);
    const a = w.deserializeAttachment();
    if (!a || a.fora) return;
    w.serializeAttachment({ ...a, fora: 1 });
    if (a.slot === 0) for (const x of this.dentro(w)) this.tira(x.w, "Quem criou a sala saiu.");
    else this.lista(w);
  }
  webSocketClose(w) {
    this.sai(w);
    try {
      w.close(1e3, "fim");
    } catch {
    }
  }
  webSocketError(w) {
    this.sai(w);
  }
};
var index_default = { fetch: () => new Response("Valentes: salas de batalha.") };
export {
  Arena,
  Fila,
  MyDurableObject,
  index_default as default
};
