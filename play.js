const intro = document.querySelector("#intro");
const choices = document.querySelectorAll("button[data-swf]");
const mode = document.querySelector("#mode");
let selectedChoice;
const status = document.querySelector("#status");
const game = document.querySelector("#game");
const stage = document.querySelector("#stage");
const spin = document.querySelector("#spin");
const back = document.querySelector("#back");

function showGame(visible) {
  intro.hidden = visible;
  game.hidden = !visible;
  document.body.classList.toggle("playing", visible);
}

async function startGame(event) {
  selectedChoice = event.currentTarget;
  const { swf } = selectedChoice.dataset;
  mode.textContent = selectedChoice.textContent;
  if (location.protocol === "file:") {
    status.hidden = false;
    status.textContent = "請關閉此頁，在解壓後的資料夾開啟 start-local.bat，或使用 GitHub Pages 的試玩網址。";
    return;
  }

  choices.forEach(button => { button.disabled = true; });
  status.hidden = false;
  status.textContent = "正在載入遊戲…";
  try {
    const source = window.RufflePlayer?.newest();
    if (!source) throw new Error("Ruffle failed to load");
    const player = source.createPlayer();
    stage.replaceChildren(player);
    showGame(true);
    back.disabled = true;
    await player.ruffle().load({
      url: "./" + swf,
      autoplay: "on",
      letterbox: "on",
      allowScriptAccess: false
    });
    status.hidden = true;
    spin.disabled = false;
    spin.focus();
  } catch (error) {
    console.error(error);
    stage.replaceChildren();
    showGame(false);
    status.textContent = `遊戲載入失敗。請確認 ${swf} 與 index.html 放在同一層。`;
    selectedChoice.focus();
  } finally {
    back.disabled = false;
    choices.forEach(button => { button.disabled = false; });
  }
}

choices.forEach(button => button.addEventListener("click", startGame));

spin.addEventListener("click", () => {
  const player = stage.firstElementChild;
  if (!player) return;
  player.focus();
  const options = { key: " ", code: "Space", keyCode: 32, bubbles: true, cancelable: true };
  player.dispatchEvent(new KeyboardEvent("keydown", options));
  player.dispatchEvent(new KeyboardEvent("keyup", options));
});

back.addEventListener("click", () => {
  spin.disabled = true;
  stage.replaceChildren();
  showGame(false);
  selectedChoice.focus();
});
