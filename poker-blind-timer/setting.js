// デフォルトの設定
const defaultSettings = {
  playerCount: 20,

  startingStack: 10000,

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
  structure1: [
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
      small: 2,
      big: 4,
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
      small: 3,
      big: 6,
      time: 30,
    },
    {
      type: "blind",
      small: 4,
      big: 8,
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
      small: 6,
      big: 12,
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
      small: 10,
      big: 25,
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
      big: 50,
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
  ],
  mypreset: [],
};

// localStorageから設定を取得
const savedSettings = localStorage.getItem("pokerSettings");

// 保存された設定があれば使う
// なければデフォルト設定を使う
let settings = savedSettings ? JSON.parse(savedSettings) : defaultSettings;

// 構成を取得
let structure = settings.structure;

settings.mypreset ??= [];

// HTMLの要素を取得
const playerCountInput = document.getElementById("player-count");

const startingStackInput = document.getElementById("starting-stack");

const structureList = document.getElementById("structure-list");

playerCountInput.value = settings.playerCount;

startingStackInput.value = settings.startingStack;

const addBlindButton = document.getElementById("add-blind-button");

const addBreakButton = document.getElementById("add-break-button");

const blind10xButton = document.getElementById("blind-10x-button");

const blind1_10Button = document.getElementById("blind-1-10-button");

const timePlusButton = document.getElementById("time-plus-button");

const timeMinusButton = document.getElementById("time-minus-button");

const totalTimeElement = document.getElementById("total-time");

const savePresetButton = document.getElementById("save-preset-button");

const saveButton = document.getElementById("save-button");

const backButton = document.getElementById("back-button");

const presetSelect = document.getElementById("preset-select");
const applyPresetButton = document.getElementById("apply-preset-button");
const myPresetSelect = document.getElementById("my-preset-select");
const applyMyPresetButton = document.getElementById("apply-my-preset-button");
const deleteMyPresetButton = document.getElementById("delete-my-preset-button");
// 構成を画面に表示
function renderStructure() {
  structureList.innerHTML = "";

  structure.forEach((item, index) => {
    const row = document.createElement("div");

    // ====================
    // BLINDの場合
    // ====================

    if (item.type === "blind") {
      row.className = "blind-row";

      // 古いデータにtimeがなかった場合
      if (item.time === undefined) {
        item.time = 30;
      }

      row.innerHTML = `
        <span>${index + 1}</span>

        <input
          type="number"
          class="small-blind"
          value="${item.small}"
          min="1"
        >

        <span>/</span>

        <input
          type="number"
          class="big-blind"
          value="${item.big}"
          min="1"
        >

        <input
          type="number"
          class="blind-time"
          value="${item.time}"
          min="1"
        >

        <span>分</span>

        <button class="up-button">
          ↑
        </button>

        <button class="down-button">
          ↓
        </button>

        <button class="delete-button">
          削除
        </button>
      `;

      // 小さいブラインド
      const smallInput = row.querySelector(".small-blind");

      // 大きいブラインド
      const bigInput = row.querySelector(".big-blind");

      // 時間
      const timeInput = row.querySelector(".blind-time");

      // 小さいブラインドが変更されたとき
      smallInput.addEventListener("input", () => {
        structure[index].small = Number(smallInput.value);
      });

      // 大きいブラインドが変更されたとき
      bigInput.addEventListener("input", () => {
        structure[index].big = Number(bigInput.value);
      });

      // 時間が変更されたとき
      timeInput.addEventListener("input", () => {
        structure[index].time = Number(timeInput.value);
        calculateTotalTime();
      });
    }

    // ====================
    // BREAKの場合
    // ====================

    if (item.type === "break") {
      row.className = "break-row";

      row.innerHTML = `
        <span>BREAK</span>

        <input
          type="number"
          class="break-time"
          value="${item.time}"
          min="1"
        >

        <span>分</span>

        <button class="up-button">
          ↑
        </button>

        <button class="down-button">
          ↓
        </button>

        <button class="delete-button">
          削除
        </button>
      `;

      // BREAK時間
      const breakTimeInput = row.querySelector(".break-time");

      // BREAK時間が変更されたとき
      breakTimeInput.addEventListener("input", () => {
        structure[index].time = Number(breakTimeInput.value);
      });
    }

    // ====================
    // 上へ移動
    // ====================

    const upButton = row.querySelector(".up-button");

    upButton.addEventListener("click", () => {
      // 一番上なら何もしない
      if (index === 0) {
        return;
      }

      // 現在の項目と1つ前の項目を入れ替える
      [structure[index - 1], structure[index]] = [
        structure[index],
        structure[index - 1],
      ];

      // 画面を更新
      renderStructure();
    });

    // ====================
    // 下へ移動
    // ====================

    const downButton = row.querySelector(".down-button");

    downButton.addEventListener("click", () => {
      // 一番下なら何もしない
      if (index === structure.length - 1) {
        return;
      }

      // 現在の項目と1つ後ろの項目を入れ替える
      [structure[index], structure[index + 1]] = [
        structure[index + 1],
        structure[index],
      ];

      // 画面を更新
      renderStructure();
    });

    // ====================
    // 削除
    // ====================

    const deleteButton = row.querySelector(".delete-button");

    deleteButton.addEventListener("click", () => {
      structure.splice(index, 1);

      renderStructure();
    });

    structureList.appendChild(row);
    calculateTotalTime();
  });
}

// ====================
// おすすめストラクチャ
// ====================

applyPresetButton.addEventListener("click", () => {
  const result = confirm(
    "現在のブラインド構成をおすすめ構成に置き換えますか？",
  );

  if (!result) {
    return;
  }

  // 選択されたプリセットを取得
  const preset = presetSelect.value;

  if (preset === "short") {
    structure = JSON.parse(JSON.stringify(defaultSettings.structure));
  }

  if (preset === "long") {
    structure = JSON.parse(JSON.stringify(defaultSettings.structure1));
  }

  if (preset === "mypreset") {
    structure = JSON.parse(JSON.stringify(settings.mypreset));
  }

  // 表示と合計時間を更新
  renderStructure();
  calculateTotalTime();
});

// ====================
// MY PRESET一覧を表示
// ====================

function renderMyPresets() {
  myPresetSelect.innerHTML = `
        <option value="">presetを選択</option>
    `;

  settings.mypreset.forEach((preset, index) => {
    const option = document.createElement("option");

    option.value = index;
    option.textContent = preset.name;

    myPresetSelect.appendChild(option);
  });
}

// ====================
// MY PRESET適用
// ====================

applyMyPresetButton.addEventListener("click", () => {
  const index = myPresetSelect.value;

  // presetが選択されていない場合
  if (index === "") {
    alert("presetを選択してください。");
    return;
  }

  if (!confirm("選択したpresetを適用しますか？")) {
    return;
  }

  // 選択したpresetを取得
  structure = JSON.parse(
    JSON.stringify(settings.mypreset[Number(index)].structure),
  );

  // 画面を更新
  renderStructure();
  calculateTotalTime();
});

// ====================
// MY PRESET削除
// ====================

deleteMyPresetButton.addEventListener("click", () => {
  const index = myPresetSelect.value;

  // presetが選択されていない場合
  if (index === "") {
    alert("削除するpresetを選択してください。");
    return;
  }

  const preset = settings.mypreset[Number(index)];

  if (!confirm(`「${preset.name}」を削除しますか？`)) {
    return;
  }

  // presetを削除
  settings.mypreset.splice(Number(index), 1);

  // localStorageに保存
  localStorage.setItem("pokerSettings", JSON.stringify(settings));

  // セレクトボックスを更新
  renderMyPresets();

  alert("presetを削除しました！");
});

// ====================
// BLIND追加
// ====================

addBlindButton.addEventListener("click", () => {
  // ★直前のBLINDを探す
  let lastBlind = null;
  let lastTime = null;

  for (let i = structure.length - 1; i >= 0; i--) {
    if (structure[i].type === "blind") {
      lastBlind = structure[i];
      break;
    }
  }
  for (let i = structure.length - 1; i >= 0; i--) {
    if (structure[i].type === "blind") {
      lastTime = structure[i];
      break;
    }
    calculateTotalTime();
  }

  // 最初のBLINDなら1 / 2
  let small = 1;
  let big = 2;
  let time = 30;

  // ★前のBLINDがあれば1倍
  if (lastBlind) {
    small = lastBlind.small;
    big = lastBlind.big;
  }
  if (lastTime) {
    time = lastTime.time;
  }

  structure.push({
    type: "blind",
    small: small,
    big: big,
    time: time,
  });
  renderStructure();
});

// ====================
// BREAK追加
// ====================

addBreakButton.addEventListener("click", () => {
  structure.push({
    type: "break",
    time: 10,
  });

  renderStructure();
  calculateTotalTime();
});

// ====================
// ブラインド10倍
// ====================

blind10xButton.addEventListener("click", () => {
  for (const item of structure) {
    if (item.type === "blind") {
      item.small *= 10;
      item.big *= 10;
    }
  }
  renderStructure();
});

// ====================
// ブラインド1/10
// ====================

blind1_10Button.addEventListener("click", () => {
  for (const item of structure) {
    if (item.type === "blind") {
      item.small /= 10;
      item.big /= 10;
    }
  }
  renderStructure();
});

// ====================
// タイム+5
// ====================

timePlusButton.addEventListener("click", () => {
  for (const item of structure) {
    item.time += 5;
  }
  renderStructure();
  calculateTotalTime();
});

// ====================
// タイム-5
// ====================

timeMinusButton.addEventListener("click", () => {
  for (const item of structure) {
    item.time -= 5;
  }
  for (const item of structure) {
    if (item.time < 0) {
      item.time = 0;
    }
  }
  renderStructure();
  calculateTotalTime();
});

// ====================
// total time 計算
// ====================

function calculateTotalTime() {
  let totalTime = 0;
  for (const item of structure) {
    totalTime += item.time;
  }
  totalTimeElement.textContent = totalTime;
  return totalTime;
}

// ====================
// presetを保存
// ====================

savePresetButton.addEventListener("click", () => {
  for (const item of structure) {
    if (item.type === "blind" && (item.small <= 0 || item.big <= 0)) {
      alert("BLINDは0より大きい値を入力してください。");
      return;
    }
    if (item.type === "blind" && (item.small % 1 !== 0 || item.big % 1 !== 0)) {
      alert("BLINDは整数で入力してください。");
      return;
    }
    if (item.time <= 0) {
      alert("時間は0より大きい値を入力してください。");
      return;
    }
  }
  const name = prompt("presetの名前を入力してください。");

  if (name === null) {
    return;
  }

  if (name.trim() === "") {
    alert("名前を入力してください。");
    return;
  }

  const existingIndex = settings.mypreset.findIndex(
    (preset) => preset.name === name.trim(),
  );

  const newPreset = {
    name: name.trim(),
    structure: JSON.parse(JSON.stringify(structure)),
  };

  if (existingIndex !== -1) {
    if (!confirm("同じ名前のpresetが存在します。上書きしますか？")) {
      return;
    }
    settings.mypreset[existingIndex] = newPreset;
  } else {
    settings.mypreset.push(newPreset);
  }

  localStorage.setItem("pokerSettings", JSON.stringify(settings));
  alert("presetに保存しました。");
  renderMyPresets();
});

// ====================
// SAVE
// ====================

saveButton.addEventListener("click", () => {
  for (const item of structure) {
    if (item.type === "blind" && (item.small <= 0 || item.big <= 0)) {
      alert("BLINDは0より大きい値を入力してください。");
      return;
    }
    if (item.type === "blind" && (item.small % 1 !== 0 || item.big % 1 !== 0)) {
      alert("BLINDは整数で入力してください。");
      return;
    }
    if (item.time <= 0) {
      alert("時間は0より大きい値を入力してください。");
      return;
    }
  }

  // 現在の設定を作る
  settings = {
    ...settings,
    playerCount: Number(playerCountInput.value),
    startingStack: Number(startingStackInput.value),
    structure: structure,
  };

  // localStorageに保存
  localStorage.setItem("pokerSettings", JSON.stringify(settings));

  alert("設定を保存しました。");
  window.location.href = "index.html";
});

// ====================
// BACK
// ====================

backButton.addEventListener("click", () => {
  if (confirm("設定を保存せずに戻りますか？")) {
    window.location.href = "index.html";
  }
});

// 最初の表示
renderStructure();
calculateTotalTime();
renderMyPresets();
