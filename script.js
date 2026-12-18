// デフォルトの設定
const defaultSettings = {
  structure: [
    {
      type: "blind",
      small: 1,
      big: 2,
      time: 30,
    },

    {
      type: "blind",
      small: 2,
      big: 3,
      time: 30,
    },

    {
      type: "blind",
      small: 3,
      big: 5,
      time: 30,
    },

    {
      type: "blind",
      small: 5,
      big: 10,
      time: 30,
    },

    {
      type: "blind",
      small: 10,
      big: 15,
      time: 30,
    },

    {
      type: "blind",
      small: 10,
      big: 20,
      time: 30,
    },

    {
      type: "blind",
      small: 15,
      big: 30,
      time: 30,
    },

    {
      type: "blind",
      small: 20,
      big: 40,
      time: 30,
    },

    {
      type: "blind",
      small: 30,
      big: 60,
      time: 30,
    },

    {
      type: "blind",
      small: 40,
      big: 80,
      time: 30,
    },

    {
      type: "blind",
      small: 50,
      big: 100,
      time: 30,
    },

    {
      type: "blind",
      small: 100,
      big: 150,
      time: 30,
    },

    {
      type: "blind",
      small: 100,
      big: 200,
      time: 30,
    },
  ],
  playerCount: 30,

  startingStack: 400,
};

// localStorageから設定を取得
const savedSettings = localStorage.getItem("pokerSettings");

// 保存された設定があれば使う
// なければデフォルト設定を使う
const settings = savedSettings ? JSON.parse(savedSettings) : defaultSettings;

// BLINDとBREAKの構成
const structure = settings.structure;

// 現在の位置
let structureIndex = 0;

// タイマー
let timer = null;

// 現在の時間
let time = 0;

// HTMLの要素を取得
const timeElement = document.getElementById("time");

const currentBlindElement = document.getElementById("current-blind");

const nextBlindElement = document.getElementById("next-blind");

const startButton = document.getElementById("start-button");

const pauseButton = document.getElementById("pause-button");

const resetButton = document.getElementById("reset-button");

const blindStructureList = document.getElementById("blind-structure-list");

// ====================
// プレイヤー情報
// ====================

// 参加人数
const totalPlayers = settings.playerCount;

// 初期スタック
const startingStack = settings.startingStack;

// 現在人数
let currentPlayers = totalPlayers;

const currentPlayersElement = document.getElementById("current-players");

const averageChipsElement = document.getElementById("average-chips");

const decreasePlayerButton = document.getElementById("decrease-player");

const increasePlayerButton = document.getElementById("increase-player");

// ====================
// 時間を画面に表示
// ====================

function updateTime() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  timeElement.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

// ====================
// プレイヤー情報を表示
// ====================

function updatePlayerInfo() {
  // 現在人数 / 参加人数
  currentPlayersElement.textContent = `${currentPlayers} / ${totalPlayers}`;

  // 総チップ
  const totalChips = totalPlayers * startingStack;

  // 平均チップ
  const averageChips = Math.floor(totalChips / currentPlayers);

  // 3桁区切りで表示
  averageChipsElement.textContent = averageChips.toLocaleString();
}

// ====================
// 現在人数を減らす
// ====================

decreasePlayerButton.addEventListener("click", () => {
  if (currentPlayers <= 1) {
    return;
  }

  currentPlayers--;

  updatePlayerInfo();
});

// ====================
// 現在人数を増やす
// ====================

increasePlayerButton.addEventListener("click", () => {
  if (currentPlayers >= totalPlayers) {
    return;
  }

  currentPlayers++;

  updatePlayerInfo();
});

// ====================
// 現在のBLINDを表示
// ====================

function updateCurrent() {
  const current = structure[structureIndex];

  // BREAKの場合
  if (current.type === "break") {
    currentBlindElement.textContent = "BREAK";

    return;
  }

  // BLINDの場合
  currentBlindElement.textContent = `${current.small} / ${current.big}`;
}

// ====================
// 次のBLINDを探す
// ====================

function findNextBlind() {
  for (let i = structureIndex + 1; i < structure.length; i++) {
    if (structure[i].type === "blind") {
      return structure[i];
    }
  }

  return null;
}

// ====================
// 次のBLINDを表示
// ====================

function updateNext() {
  const nextBlind = findNextBlind();

  if (nextBlind) {
    nextBlindElement.textContent = `${nextBlind.small} / ${nextBlind.big}`;
  } else {
    nextBlindElement.textContent = "END";
  }
}

// ====================
// BLIND一覧を表示
// ====================

function updateStructureList() {
  blindStructureList.innerHTML = "";

  structure.forEach((item, index) => {
    const row = document.createElement("div");

    // 現在の項目ならクラスを追加
    if (index === structureIndex) {
      row.classList.add("current-structure");
    }

    // BREAKの場合
    if (item.type === "break") {
      row.textContent = `BREAK　${item.time}分`;
    }

    // BLINDの場合
    else {
      row.textContent = `${index + 1}　${item.small} / ${item.big}　${item.time}分`;
    }

    blindStructureList.appendChild(row);
  });

  // 現在のBLINDを表示範囲の中央へスクロール
  const currentRow = blindStructureList.children[structureIndex];

  if (currentRow) {
    currentRow.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }
}

// ====================
// 現在の項目の時間を設定
// ====================

function setCurrentTime() {
  const current = structure[structureIndex];

  // BREAKの場合
  if (current.type === "break") {
    time = current.time * 60;
  }

  // BLINDの場合
  else {
    // そのBLIND自身の時間を使う
    time = current.time * 60;
  }
}

// ====================
// 次のBLIND / BREAKへ進む
// ====================

function nextStructure() {
  structureIndex++;

  // 全部終了した場合
  if (structureIndex >= structure.length) {
    clearInterval(timer);

    timer = null;

    alert("ブラインドが終了しました！");

    return;
  }

  // 次の項目の時間を設定
  setCurrentTime();

  // 画面を更新
  updateTime();
  updateCurrent();
  updateNext();
  updateStructureList();
  updatePlayerInfo();
}

// ====================
// START
// ====================

startButton.addEventListener("click", () => {
  // すでに動いていたら何もしない
  if (timer !== null) {
    return;
  }

  timer = setInterval(() => {
    time--;

    updateTime();

    // 0秒になったら次へ
    if (time <= 0) {
      nextStructure();
    }
  }, 1000);
});

// ====================
// PAUSE
// ====================

pauseButton.addEventListener("click", () => {
  clearInterval(timer);

  timer = null;
});

// ====================
// RESET
// ====================

resetButton.addEventListener("click", () => {
  // 本当にリセットするか確認
  const result = confirm("タイマーを最初のBLINDに戻しますか？");

  // キャンセルした場合は何もしない
  if (!result) {
    return;
  }

  // タイマーを停止
  clearInterval(timer);
  timer = null;

  // 最初に戻す
  structureIndex = 0;

  // 最初のBLINDの時間を設定
  setCurrentTime();

  // 画面を更新
  updateTime();
  updateCurrent();
  updateNext();
  updateStructureList();
  updatePlayerInfo();
});

// ====================
// SETTINGS
// ====================

const settingsButton = document.getElementById("settings-button");

if (settingsButton) {
  settingsButton.addEventListener("click", () => {
    window.location.href = "setting.html";
  });
}

// ====================
// 最初の画面を表示
// ====================

setCurrentTime();

updateTime();
updateCurrent();
updateNext();
updateStructureList();
updatePlayerInfo();
