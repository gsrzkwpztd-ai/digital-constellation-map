const memoryStars = [
  {
    x: 52,
    y: 33,
    title: "Where it all started",
    date: "October 10",
    image: "assets/memories/star-1.png",
    text: "where it all. started, October 10"
  },
  {
    x: 59,
    y: 24,
    title: "The text that changed everything",
    date: "January 14, 2026",
    image: "assets/memories/star-2.png",
    text: "the text that changed everything - January 14, 2026, this is how we actually got to start texting and got to know each other"
  },
  {
    x: 66,
    y: 35,
    title: "The first walk",
    date: "February 5",
    image: "assets/memories/star-3.png",
    text: "the first walk, feb 5 - and from hereon we started meeting almost everyday"
  },
  {
    x: 72,
    y: 50,
    title: "The honey hut star",
    date: "March 2",
    image: "assets/memories/star-4.png",
    text: "the honey hut star, march 2 - my first proper kiss, my first proper make out, the day I realised I would never ever feel this comfortable with anyone who is not you and that's the day from which I started praying each day to god that good god, I hope he is the man I marry"
  },
  {
    x: 78,
    y: 37,
    title: "Western music through the ages",
    date: "February 25",
    image: "assets/memories/star-5.png",
    text: "when we attended the western music through the ages thing, 25th feb - that day is so special to me cause that's the first proper thing we attended together and it meant the world to me that you took the initiative and asked me to join you there and watch your friends perform."
  },
  {
    x: 84,
    y: 28,
    title: "The blue jacket",
    date: "February 7",
    image: "assets/memories/star-6.png",
    text: "feb 7, when your society was playing ra one in the auditorium, that day is so special to me cause that's the first time I wore his blue jacket ( that I fell in love w later ) and I smelled like you the entire time I had worn it and I loved that feeling"
  },
  {
    x: 90,
    y: 42,
    title: "The mirror selfie",
    date: "April 30",
    image: "assets/memories/star-7.png",
    text: "30 April - when we clicked that mirror selfie - If someone asked me what happiness looked like, I'd probably send them this."
  }
];

const noticed = [
  "the way you keep rounding back to a particular topic when I keep getting distracted while talking about it cause you need to make sure you have completed the story no matter how long it takes",
  "the way you absolutely have to press pause unpause at least 3 time when we are watching something on the phone cause of your old",
  "they way you always have to walk around when you are on a call, you could never sit down and attend a call",
  "the way you always have to make sure my dog keychain is sitting on the ground properly whenever you keep my bag down",
  "the way you fix my clothes for me",
  "the way you fidget with my rings when you notice they are not is the right position",
  "the way you gently press my inner thighs whenever I keep my legs on you"
];

const unknown = [
  "you don't know this but I slept in your blue sweatshirt every damn day until the last day no matter how hot or cold it was cause it is a constant reminder of you",
  "you don't know this but honest to god no matter where I am, what I am doing, if I notice a text from you I always IMMEDIATELY reply, this got me pretty close to being kicked out in a bunch of classes but ok",
  "you don't know this but do you remember the day when we first met during biswamil and you said I looked cute, that wasn't the first compliment I have received but that was the one that stuck with me because you know why? when we were done talking I checked my phone and it was 44 and I thought oh, what a pretty coincidence. I now know it wasn't a coincidence and it was all planned out ( told you we are litrealy destined to be together )",
  "you don't know this but throughout sem 1 and sem break I had really bad sleep paralysis and hadn't had one decent sleep since I joined college. the night I fell asleep on your chest, snuggling at the hangout behind my sh, that was the first sleep I've had without paralysis. my mind and heart feel safe with you but more importantly, even my body feels safe with you.",
  "you don't know this but ever since we went on that first walk, every single time I've gone to a mandir, I've prayed for you.",
  "you don't know this but you are the first person I've given any recommendations to, I am a hugeee gatekeeper, I gatekeep about everything but with you idk what happens, I feel like I want to share everything I have with you.",
  "you don't know this but the first time said I love you, I couldn't sleep the entire night. I went back to my sh, called shivani and told her about this, literally RAN in my sh's corridor because I had so, so much more excitement than I knew what to do with."
];

const alternate = [
  "What if I never volunteered? then I would have met you maybe in arcadia, or maybe during elections, or maybe I would've randomly sat beside you in an event. No matter when and where, I would've met you.",
  "What if I never sent that text? then we probably would've started talking because of arcadia or we would've met again randomly during this sem and started talking from there.",
  "What if I never went to that movie screening and never exchanged jackets? then we probably would've done the same during some other walk but we would've.",
  "What if you never called me cute during biswamil? then universe would've given us another chance during something else to talk to each other.",
  "What if we did meet but just didn't date due to xyz reasons? then we would've me again, probably after college, start talking again and then start dating.",
  "What if we never met randomly that day on February 5 and never went on any walks? then we would've met at some other day and would've started meeting regularly since then.",
  "None of these or any other what if's matter cause I know no matter how or when, we will always find our way back to each other."
];

const future = [
  { image: "assets/future/future-1.png", text: "Our future home 🤍💙" },
  { image: "assets/future/future-2.png", text: "Us one day" },
  { image: "assets/future/future-3.png", text: "Us so soon" },
  { image: "assets/future/future-4.png", text: "how all our evenings will look soon enough" },
  { image: "assets/future/future-5.png", text: "how all our mornings will look soon enough" },
  { image: "assets/future/future-6.png", text: "how all our nights will look soon enough" },
  { image: "assets/future/future-7.png", text: "us one day because I plan to grow old with you" }
];

const hubs = [
  { x: 32, y: 35, kind: "blue", title: "the things I noticed", items: noticed },
  { x: 72, y: 35, kind: "blue", title: "The Things You Don't Know", items: unknown },
  { x: 32, y: 64, kind: "green", title: "The Alternate Universe", items: alternate },
  { x: 72, y: 64, kind: "green", title: "The Future", items: future, hasImages: true }
];

const rpStars = [
  [23, 26], [23, 36], [23, 46], [23, 56], [23, 66], [32, 26], [39, 31], [39, 41], [32, 46], [30, 55], [38, 66],
  [50, 68],
  [63, 26], [63, 36], [63, 46], [63, 56], [63, 66], [72, 26], [79, 31], [79, 41], [72, 46]
];

const clusterPositions = [
  [18, 56], [29, 31], [43, 48], [54, 24], [66, 43], [77, 61], [86, 34]
];

const starLayer = document.querySelector("#starLayer");
const memoryLines = document.querySelector("#memoryLines");
const rpLines = document.querySelector("#rpLines");
const progressLabel = document.querySelector("#progressLabel");
const phaseLabel = document.querySelector("#phaseLabel");
const memoryDialog = document.querySelector("#memoryDialog");
const dialogFigure = document.querySelector("#dialogFigure");
const dialogEyebrow = document.querySelector("#dialogEyebrow");
const dialogTitle = document.querySelector("#dialogTitle");
const dialogText = document.querySelector("#dialogText");
const clusterDialog = document.querySelector("#clusterDialog");
const clusterTitle = document.querySelector("#clusterTitle");
const clusterStars = document.querySelector("#clusterStars");
const clusterReveal = document.querySelector("#clusterReveal");
const musicButton = document.querySelector("#musicButton");
const songUpload = document.querySelector("#songUpload");
const audio = document.querySelector("#backgroundMusic");
const opened = new Set();
let hasTriedStartingMusic = false;

function drawLine(group, from, to) {
  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line.setAttribute("x1", from.x ?? from[0]);
  line.setAttribute("y1", from.y ?? from[1]);
  line.setAttribute("x2", to.x ?? to[0]);
  line.setAttribute("y2", to.y ?? to[1]);
  group.append(line);
}

function drawMemoryConstellation() {
  memoryLines.innerHTML = "";
  rpLines.innerHTML = "";
  memoryStars.slice(0, -1).forEach((star, index) => drawLine(memoryLines, star, memoryStars[index + 1]));
}

function makeStar({ x, y, className, label, onClick }) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `star-button ${className}`;
  button.style.setProperty("--x", x);
  button.style.setProperty("--y", y);
  button.setAttribute("aria-label", label);
  button.addEventListener("click", onClick);
  starLayer.append(button);
  return button;
}

function renderMemoryStars() {
  starLayer.innerHTML = "";
  drawMemoryConstellation();
  memoryStars.forEach((star, index) => {
    const button = makeStar({
      x: star.x,
      y: star.y,
      className: `memory ${opened.has(index) ? "opened" : ""}`,
      label: `Open ${star.title}`,
      onClick: () => openMemory(index, button)
    });
  });
}

function openMemory(index, button) {
  const star = memoryStars[index];
  opened.add(index);
  button.classList.add("opened");
  progressLabel.textContent = `${opened.size} / 7 stars opened`;
  dialogFigure.innerHTML = `<img src="${star.image}" alt="">`;
  dialogEyebrow.textContent = star.date;
  dialogTitle.textContent = star.title;
  dialogText.textContent = star.text;
  memoryDialog.showModal();
}

function renderRp() {
  starLayer.innerHTML = "";
  memoryLines.innerHTML = "";
  rpLines.innerHTML = "";
  phaseLabel.textContent = "R.P. constellation";
  progressLabel.textContent = "4 special stars waiting";
  for (let i = 0; i < rpStars.length - 1; i += 1) {
    const shouldBreak = i === 10 || i === 11;
    if (!shouldBreak) drawLine(rpLines, rpStars[i], rpStars[i + 1]);
  }
  rpStars.forEach(([x, y]) => {
    makeStar({ x, y, className: "rp rp-gold", label: "R.P. star", onClick: () => {} });
  });
  hubs.forEach((hub) => {
    makeStar({
      x: hub.x,
      y: hub.y,
      className: `rp hub ${hub.kind}`,
      label: hub.title,
      onClick: () => openCluster(hub)
    });
  });
}

function openCluster(hub) {
  clusterTitle.textContent = hub.title;
  clusterStars.innerHTML = "";
  clusterReveal.innerHTML = "<p>Choose a star.</p>";
  clusterPositions.forEach(([x, y], index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cluster-mini-star";
    button.style.setProperty("--x", x);
    button.style.setProperty("--y", y);
    button.setAttribute("aria-label", `${hub.title} ${index + 1}`);
    button.addEventListener("click", () => revealClusterItem(hub, index));
    clusterStars.append(button);
  });
  clusterDialog.showModal();
}

function revealClusterItem(hub, index) {
  const item = hub.items[index];
  if (hub.hasImages) {
    clusterReveal.innerHTML = `
      <figure>
        <img src="${item.image}" alt="">
        <figcaption>${item.text}</figcaption>
      </figure>
    `;
    return;
  }
  clusterReveal.innerHTML = `<p>${item}</p>`;
}

function closeDialog(dialog) {
  dialog.close();
  if (dialog === memoryDialog && opened.size === memoryStars.length) {
    window.setTimeout(renderRp, 260);
  }
}

document.querySelectorAll(".close-button").forEach((button) => {
  button.addEventListener("click", () => closeDialog(button.closest("dialog")));
});

[memoryDialog, clusterDialog].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });
});

async function startMusic() {
  if (!audio.paused) return true;
  try {
    await audio.play();
    musicButton.textContent = "Pause song";
    return true;
  } catch {
    musicButton.textContent = "Play song";
    return false;
  }
}

function startMusicAfterFirstGesture(event) {
  if (event?.target?.closest?.("#songUpload")) return;
  if (hasTriedStartingMusic) return;
  hasTriedStartingMusic = true;
  startMusic();
}

musicButton.addEventListener("click", async (event) => {
  event.stopPropagation();
  try {
    if (audio.paused) {
      const started = await startMusic();
      if (!started) songUpload.click();
    } else {
      audio.pause();
      musicButton.textContent = "Play song";
    }
  } catch {
    musicButton.textContent = "Add song file";
    songUpload.click();
  }
});

songUpload.addEventListener("change", () => {
  const file = songUpload.files?.[0];
  if (!file) return;
  audio.src = URL.createObjectURL(file);
  audio.play();
  musicButton.textContent = "Pause song";
});

window.addEventListener("pointerdown", startMusicAfterFirstGesture, { once: true });
window.addEventListener("keydown", startMusicAfterFirstGesture, { once: true });

function animateBackground() {
  const canvas = document.querySelector("#starfield");
  const ctx = canvas.getContext("2d");
  const stars = Array.from({ length: 190 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.35 + 0.25,
    pulse: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.012 + 0.004
  }));

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function frame(time) {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    stars.forEach((star) => {
      const alpha = 0.32 + Math.sin(time * star.speed * 0.01 + star.pulse) * 0.26;
      ctx.beginPath();
      ctx.fillStyle = `rgba(232, 237, 248, ${alpha})`;
      ctx.arc(star.x * window.innerWidth, star.y * window.innerHeight, star.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(frame);
}

renderMemoryStars();
animateBackground();
