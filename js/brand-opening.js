// index.html（母艦TOP）専用：ブランドオープニング演出（2026-12-14実装）。
// index.html内で <div id="brand-opening" hidden> の直後に、async/deferなしの
// 同期スクリプトとして読み込む。こうすることで、パーサーがこのタグで
// 一時停止してから<header>以降を解釈するため、「現行TOPが一瞬見えてから
// オーバーレイが被る」ちらつきを防げる。
//
// #brand-openingはHTML側で最初からhidden属性を持っているため、
// 以下のいずれかに該当する場合は何もせず関数を抜け、hidden状態のまま
// （＝演出なしで即座に現行TOPが表示される）にする。
// - このセッション内でTOPに既にアクセス済み（sessionStorage）
// - OS/ブラウザのアニメーション抑制設定（prefers-reduced-motion: reduce）
// JavaScriptが無効な環境でもhidden属性はそのまま残るため、同様に
// 演出なしで現行TOPが表示される（安全側のデフォルト）。
(function () {
  "use strict";

  var overlay = document.getElementById("brand-opening");
  if (!overlay) return;

  var STORAGE_KEY = "gw-opening-shown";
  // STEP01（フェードイン0.3秒＋保持1.4秒＝表示1.7秒、仕様の目安1.5〜2秒に収まる）
  // → STEP02（光の演出とともに0.5秒でフェードアウト）→ 合計2.2秒
  // （仕様の目安2〜2.5秒に収まる）。
  var FADE_IN_MS = 300;
  var HOLD_MS = 1400;
  var FADE_OUT_MS = 500;

  var reduceMotion = false;
  try {
    reduceMotion =
      !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {
    reduceMotion = false;
  }

  var alreadyShown = false;
  try {
    alreadyShown = sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch (e) {
    alreadyShown = false; // 保存先が使えない場合でも、致命的な問題にはしない
  }

  if (reduceMotion || alreadyShown) return;

  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch (e) {
    /* 保存できなくても表示自体は続行する（今回のみ表示されるという前提が
       次回以降保たれないだけで、致命的ではない） */
  }

  overlay.hidden = false;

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
    if (overlay.classList.contains("is-leaving")) return;
    // STEP02：ロゴ内の星・アーチ付近の光を広げてから、光の余韻とともに
    // ロゴ・背景を一緒にフェードアウトする（別々のタイミングにせず、
    // overlay自体のopacity遷移1本に乗せることで滑らかさを保つ）。
    if (glow) glow.classList.add("is-active");
    overlay.classList.add("is-leaving");
    timers.push(setTimeout(finish, FADE_OUT_MS));
  }

  // 画面タップ／クリックでスキップ（即座にフェードアウトへ移行）
  overlay.addEventListener("click", function () {
    clearTimers();
    leave();
  });

  function startSequence() {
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
