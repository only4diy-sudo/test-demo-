const intro = document.querySelector("#intro");
const start = document.querySelector("#start");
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

start.addEventListener("click", async () => {
  if (location.protocol === "file:") {
    status.hidden = false;
    status.textContent = "請關閉此頁，在解壓後的資料夾開啟 start-local.bat，或使用 GitHub Pages 的試玩網址。";
    return;
  }

  start.disabled = true;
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
      url: "./cockbladeV3.swf",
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
    status.textContent = "遊戲載入失敗。請確認 cockbladeV3.swf 與 index.html 放在同一層。";
  } finally {
    back.disabled = false;
    start.disabled = false;
  }
});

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
  start.focus();
});
