// Navegación de pantallas
const screenButtons = document.querySelectorAll('button[data-screen], a[data-screen]');
const screens = document.querySelectorAll(".screen");
const viewport = document.querySelector(".viewport");
const hudButtons = document.querySelectorAll(".hud-btn");

function openScreen(target) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === `screen-${target}`);
  });
  viewport.dataset.screen = target;
  hudButtons.forEach((btn) => {
    const isActive = btn.dataset.screen === target;
    btn.classList.toggle("active", isActive);
    if (isActive) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
  if (target === "home") {
    playBgm("menu");
  }
}

screenButtons.forEach((btn) => {
  const target = btn.dataset.screen;
  if (!target) return;
  btn.addEventListener("click", () => openScreen(target));
});

// Referencias del juego
const storyBg = document.getElementById("storyBg");
const portraitLeft = document.getElementById("portraitLeft");
const portraitRight = document.getElementById("portraitRight");
const dialogueCard = document.getElementById("dialogueCard");
const speakerEl = document.getElementById("speaker");
const bubbleEl = document.getElementById("bubble");
const avatarImg = document.getElementById("avatarImg");
const affectionEl = document.getElementById("affectionValue");
const choicesEl = document.getElementById("choices");
const nextBtn = document.getElementById("nextBtn");
const skipBtn = document.getElementById("skipBtn");

// Audio manager simple con fundidos
const BGM = {
  menu: "audio/menu.mp3",
  ending_romantic: "audio/love.mp3",
  ending_spicy: "audio/spicy.mp3",
};

const audioEl = new Audio();
audioEl.loop = true;
audioEl.volume = 0;
let currentTrack = null;
let fading = null;

function fadeTo(volume, duration = 600) {
  if (fading) cancelAnimationFrame(fading);
  const start = audioEl.volume;
  const delta = Math.max(0, Math.min(1, volume)) - start;
  const t0 = performance.now();
  function step(now) {
    const p = Math.min(1, (now - t0) / duration);
    audioEl.volume = start + delta * p;
    if (p < 1) fading = requestAnimationFrame(step);
  }
  fading = requestAnimationFrame(step);
}

async function playBgm(key) {
  if (!key || !BGM[key]) return;
  if (currentTrack === key) return;
  currentTrack = key;
  try {
    fadeTo(0, 400);
    await new Promise((r) => setTimeout(r, 420));
    audioEl.src = BGM[key];
    await audioEl.play().catch(() => {});
    fadeTo(0.5, 900);
  } catch (_e) {
    // si falla, seguir sin música
  }
}

// desbloquear audio en primera interacción
window.addEventListener("pointerdown", () => {
  // si no hay pista, reproducir menú; si ya hay, reintentar play (desbloqueo)
  if (!currentTrack) {
    playBgm("menu");
  } else {
    audioEl.play().catch(() => {});
  }
}, { once: true });

// Estado del juego
const storyScenes = window.storyScenes || [];
let affection = 0;
let sceneIndex = 0;
let lineIndex = 0;
let resultPlayback = null;
let isEnding = false;
let skipMode = "skip";

function setBackground(image) {
  storyBg.style.backgroundImage = image ? `url("${image}")` : "none";
}

function setPortrait(imgEl, src) {
  if (!src) {
    imgEl.parentElement.style.display = "none";
    imgEl.src = "";
  } else {
    imgEl.parentElement.style.display = "flex";
    if (imgEl.getAttribute("src") !== src) {
      imgEl.src = src;
    }
  }
}

function renderScene(index) {
  const scene = storyScenes[index];
  if (!scene) return;
  sceneIndex = index;
  lineIndex = 0;
  resultPlayback = null;
  isEnding = false;
  skipMode = "skip";
  setBackground(scene.background);
  if (scene.portraitMode) {
    setPortrait(portraitLeft, scene.left || "img/angel_neutral.png");
    setPortrait(portraitRight, scene.right || "img/fedra_smile.png");
  } else {
    setPortrait(portraitLeft, null);
    setPortrait(portraitRight, null);
  }
  if (scene.portraitMode) {
    dialogueCard.classList.remove("panel");
  } else {
    dialogueCard.classList.add("panel");
  }
  // con solo 3 pistas, dejamos silencio durante escenas de juego
  updateDialogue(scene.lines[0]);
  choicesEl.innerHTML = "";
  nextBtn.disabled = false;
  nextBtn.style.display = "inline-flex";
  nextBtn.textContent = "Continuar ▸";
  skipBtn.textContent = "Saltar final";
  affectionEl.textContent = affection;
}

function updateDialogue(line) {
  if (!line) return;
  speakerEl.textContent = line.who || "";
  bubbleEl.textContent = line.text || "";
  const scene = storyScenes[sceneIndex];
  if (!scene || !scene.portraitMode) {
    portraitLeft.classList.add("dim");
    portraitRight.classList.add("dim");
    const who = (line.who || "").toLowerCase();
    if (who.includes("ángel")) {
      avatarImg.src = "img/angel_smile.png";
      avatarImg.style.display = "block";
    } else if (who.includes("fedra")) {
      avatarImg.src = "img/fedra_smile.png";
      avatarImg.style.display = "block";
    } else {
      avatarImg.style.display = "none";
    }
    return;
  }
  if (line.who && line.who.toLowerCase().includes("ángel")) {
    portraitLeft.classList.remove("dim");
    portraitRight.classList.add("dim");
  } else if (line.who && line.who.toLowerCase().includes("fedra")) {
    portraitRight.classList.remove("dim");
    portraitLeft.classList.add("dim");
  } else {
    portraitLeft.classList.add("dim");
    portraitRight.classList.add("dim");
  }
}

function advanceLine() {
  const scene = storyScenes[sceneIndex];
  if (!scene) return;
  if (resultPlayback) {
    const { lines, position } = resultPlayback;
    const nextPosition = position + 1;
    if (nextPosition < lines.length) {
      resultPlayback.position = nextPosition;
      updateDialogue(lines[nextPosition]);
    } else {
      resultPlayback = null;
      goToScene(sceneIndex + 1);
    }
    return;
  }
  if (lineIndex < scene.lines.length - 1) {
    lineIndex += 1;
    updateDialogue(scene.lines[lineIndex]);
    return;
  }
  if (scene.choices && scene.choices.length) {
    showChoices(scene.choices);
  } else if (typeof scene.after === "function") {
    scene.after();
  } else {
    goToScene(sceneIndex + 1);
  }
}

function showChoices(options) {
  choicesEl.innerHTML = "";
  nextBtn.style.display = "none";
  options.forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice";
    btn.textContent = choice.text;
    btn.addEventListener("click", () => {
      if (typeof choice.effect === "number") {
        affection += choice.effect;
      }
      affectionEl.textContent = affection;
      choicesEl.innerHTML = "";
      if (choice.result && choice.result.length) {
        resultPlayback = { lines: choice.result, position: 0 };
        updateDialogue(choice.result[0]);
        nextBtn.style.display = "inline-flex";
      } else {
        nextBtn.style.display = "inline-flex";
        goToScene(sceneIndex + 1);
      }
    });
    choicesEl.appendChild(btn);
  });
}

function goToScene(nextIndex) {
  if (nextIndex >= storyScenes.length) {
    showEnding();
  } else {
    renderScene(nextIndex);
  }
}

function showEnding() {
  isEnding = true;
  skipMode = "share";
  setPortrait(portraitLeft, null);
  setPortrait(portraitRight, null);
  dialogueCard.classList.add("panel");
  choicesEl.innerHTML = "";
  nextBtn.style.display = "inline-flex";
  nextBtn.textContent = "Volver a jugar";
  skipBtn.textContent = "Compartir";
  let title = "Final romántico";
  let text = "La noche quedó con promesas suaves y sonrisas cómplices.";
  let key = "ending_romantic";
  let bg = "img/scene_final.png";
  if (affection >= 9) {
    title = "Final picante";
    text = "Entre susurros y miradas intensas, pactaron un siguiente capítulo mucho más atrevido.";
    key = "ending_spicy";
    bg = "img/spicy_final.png";
  }
  setBackground(bg);
  playBgm(key);
  speakerEl.textContent = title;
  // Dedicatoria formateada al final de todos los finales
  const dedication = '<strong>Fedra</strong>, eres una mujer brillante y talentosa. Lo mínimo que puedo hacer es amarte. Te amo ❤';
  bubbleEl.innerHTML = text + '<div class="dedication">' + dedication + '</div>';
}

function shareStory() {
  alert("Comparte esta demo exportando la carpeta del proyecto o integrándola en tu portafolio web. 💌");
}

function restartStory() {
  affection = 0;
  affectionEl.textContent = affection;
  isEnding = false;
  skipMode = "skip";
  nextBtn.textContent = "Continuar ▸";
  skipBtn.textContent = "Saltar final";
  renderScene(0);
}

function handleNextClick() {
  if (isEnding) {
    restartStory();
  } else {
    advanceLine();
  }
}

function handleSkipClick() {
  if (skipMode === "share") {
    shareStory();
  } else {
    showEnding();
  }
}

nextBtn.addEventListener("click", handleNextClick);
skipBtn.addEventListener("click", handleSkipClick);

// iniciar
openScreen("home");
renderScene(0);
playBgm("menu");

