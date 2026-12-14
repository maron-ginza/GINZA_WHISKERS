// index.html（母艦TOP）専用：ブランドオープニング演出（2026-12-14実装、
// 2026-12-14 3段階構成に修正、2026-12-14 表示条件を変更）。
// index.html内で <div id="brand-opening" hidden> の直後に、async/deferなしの
// 同期スクリプトとして読み込む。こうすることで、パーサーがこのタグで
// 一時停止してから<header>以降を解釈するため、「現行TOPが一瞬見えてから
// オーバーレイが被る」ちらつきを防げる。
//
// 表示条件（2026-12-14変更）：sessionStorageによる「セッション内初回のみ」
// の制限は廃止し、母艦TOPへのアクセス・再読み込みのたびに毎回表示する。
// OS/ブラウザの「視差効果を減らす」設定（prefers-reduced-motion: reduce）
// が有効な場合は、光の演出・フェードを省略し、静止ロゴを短時間表示した後に
// 現行TOPへ切り替える。
// #brand-openingはHTML側で最初からhidden属性を持っているため、ロゴ要素が
// 無い等の異常系、および画像読み込み失敗時は、以下の処理に入らず即座に
// 現行TOPを表示する。JavaScriptが無効な環境でもhidden属性はそのまま残る
// ため、同様に演出なしで現行TOPが表示される（安全側のデフォルト）。
(function () {
  "use strict";

  var overlay = document.getElementById("brand-opening");
  if (!overlay) return;

  // 通常時：STEP01（フェードイン0.3秒＋保持1.4秒＝表示1.7秒）
  // → STEP02（光の演出とともに0.5秒でフェードアウト）→ 合計2.2秒。
  var FADE_IN_MS = 300;
  var HOLD_MS = 1400;
  var FADE_OUT_MS = 500;
  // 視差効果を減らす設定時：光・フェードは行わず、静止ロゴを短時間表示する。
  var REDUCED_MOTION_HOLD_MS = 1000;

  var reduceMotion = false;
  try {
    reduceMotion =
      !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {
    reduceMotion = false;
  }

  overlay.hidden = false;
  if (reduceMotion) overlay.classList.add("is-reduced-motion");

  var logo = overlay.querySelector(".brand-opening-logo");
  var glow = overlay.querySelector(".brand-opening-glow");
  var dismissed = false;
  var timers = [];

  function clearTimers() {
    timers.forEach(function (id) {
      clearTimeout(id);
    });
    timers = [];
  }

  function finish() {
    if (dismissed) return;
    dismissed = true;
    clearTimers();
    overlay.hidden = true;
  }

  function leave() {
    if (dismissed || overlay.classList.contains("is-leaving")) return;
    if (reduceMotion) {
      // 視差効果を減らす設定時：フェード・光の演出を行わず即座に現行TOPへ。
      finish();
      return;
    }
    // STEP02：ロゴ内の星・アーチ付近の光を広げてから、光の余韻とともに
    // ロゴ・背景を一緒にフェードアウトする（別々のタイミングにせず、
    // overlay自体のopacity遷移1本に乗せることで滑らかさを保つ）。
    if (glow) glow.classList.add("is-active");
    overlay.classList.add("is-leaving");
    timers.push(setTimeout(finish, FADE_OUT_MS));
  }

  // 画面タップ／クリックでスキップ
  overlay.addEventListener("click", function () {
    clearTimers();
    leave();
  });

  function startSequence() {
    if (reduceMotion) {
      // 静止ロゴを即座に表示（フェードイン・光の演出は行わない）。
      if (logo) logo.classList.add("is-visible");
      timers.push(setTimeout(leave, REDUCED_MOTION_HOLD_MS));
      return;
    }
    requestAnimationFrame(function () {
      if (logo) logo.classList.add("is-visible");
    });
    timers.push(setTimeout(leave, FADE_IN_MS + HOLD_MS));
  }

  if (!logo) {
    // ロゴ要素が無い異常系は即座に現行TOPを表示する
    finish();
  } else if (logo.complete && logo.naturalWidth > 0) {
    startSequence();
  } else if (logo.complete) {
    // complete=trueだがnaturalWidthが0 ＝ 読み込み済みキャッシュが破損等で失敗
    finish();
  } else {
    logo.addEventListener("load", startSequence, { once: true });
    logo.addEventListener(
      "error",
      function () {
        // 画像読み込み失敗時は速やかに現行TOPを表示する
        finish();
      },
      { once: true }
    );
  }
})();
