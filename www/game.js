const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");

const WORLD = { width: 3000, height: 2400 };

let W = innerWidth;
let H = innerHeight;
let started = false;
let selectedPlayer = "";
let money = 7000;
let minutes = 480;
let toastTimer;

const player = {
  x: 1450,
  y: 1200,
  speed: 3.2,
  moving: false
};

const camera = { x: 0, y: 0 };
const joystick = { x: 0, y: 0, active: false, pointer: null };
const keys = {};

function resize() {
  W = innerWidth;
  H = innerHeight;
  canvas.width = W * devicePixelRatio;
  canvas.height = H * devicePixelRatio;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

addEventListener("resize", resize);
resize();

const npcs = [
  { name: "Marina", x: 1250, y: 1100, color: "#e9a7c4", text: "Oi! Que bom te ver! Como você está?" },
  { name: "Lucas", x: 1600, y: 1250, color: "#91a8c5", text: "Estou pensando em tomar um café. Quer me acompanhar?" },
  { name: "Sofia", x: 1050, y: 1300, color: "#bba4dc", text: "Adoro passear por aqui. A cidade está linda!" },
  { name: "Enzo", x: 1800, y: 1100, color: "#8d9fba", text: "A Valentina saiu para fazer compras!" },
  { name: "Valentina", x: 1850, y: 1170, color: "#e6a1bd", text: "O Enzo me tira do sério, mas eu amo aquele garoto!" }
];

const buildings = [
  { x: 250, y: 250, w: 230, h: 160, name: "Casa da Marina", color: "#e8b5c9", type: "house" },
  { x: 600, y: 250, w: 230, h: 160, name: "Casa do Lucas", color: "#a9c2d9", type
