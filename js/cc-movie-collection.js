// Club Charmant「MOVIE COLLECTION」動画ギャラリー＋モーダル再生の共通スクリプト。
// 01（建物）向けに実装し、02（音楽）・03（文化）にも同じHTML構造
// （.cc-movie-collection / .cc-movie-track / .cc-movie-item / .cc-movie-thumb-btn）
// と共通モーダル（#cc-movie-modal）をそのまま再利用できる（STEP06）。
// 動画の追加・変更はHTML側の<li class="cc-movie-item">を複製するだけでよく、
// このファイル自体の変更は不要。
(function () {
  "use strict";

  var modal = document.getElementById("cc-movie-modal");
  if (!modal) return;

  var embedHost = document.getElementById("cc-movie-modal-embed");
  var fallbackLink = document.getElementById("cc-movie-modal-link");
  var lastFocusedEl = null;

  function waitForInstgrmAndProcess(attemptsLeft) {
    if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === "function") {
      window.instgrm.Embeds.process();
      return;
    }
    if (attemptsLeft <= 0) return;
    setTimeout(function () {
      waitForInstgrmAndProcess(attemptsLeft - 1);
    }, 150);
  }

  function openModal(videoUrl) {
    lastFocusedEl = document.activeElement;

    embedHost.innerHTML = "";
    var blockquote = document.createElement("blockquote");
    blockquote.className = "instagram-media";
    blockquote.setAttribute("data-instgrm-permalink", videoUrl);
    blockquote.setAttribute("data-instgrm-version", "14");
    var fallback = document.createElement("a");
    fallback.href = videoUrl;
    fallback.target = "_blank";
    fallback.rel = "noopener noreferrer";
    fallback.textContent = "Instagram";
    blockquote.appendChild(fallback);
    embedHost.appendChild(blockquote);

    if (fallbackLink) {
      fallbackLink.setAttribute("href", videoUrl);
    }

    modal.hidden = false;
    document.body.classList.add("cc-movie-modal-open");

    waitForInstgrmAndProcess(20);

    var closeBtn = modal.querySelector(".cc-movie-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("cc-movie-modal-open");
    // iframeごと破棄して再生を確実に停止する。
    embedHost.innerHTML = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  modal.querySelectorAll("[data-cc-movie-close]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  // 2026-12-15改訂：矢印の表示判定を「動画の本数」ではなく「実際に横スクロール
  // が必要かどうか」（track.scrollWidth > track.clientWidth）に変更。動画が
  // 1本の場合は常に非表示、2本以上でも画面幅的に全て収まっていれば非表示とし、
  // 収まらない時だけ表示する。ウィンドウ幅が変わる（リサイズ／回転）たびに
  // 再判定する。
  document.querySelectorAll(".cc-movie-collection").forEach(function (collection) {
    var track = collection.querySelector(".cc-movie-track");
    var items = collection.querySelectorAll(".cc-movie-item");
    var prevBtn = collection.querySelector(".cc-movie-nav--prev");
    var nextBtn = collection.querySelector(".cc-movie-nav--next");

    if (items.length <= 1) {
      collection.classList.add("cc-movie-collection--single");
    }

    if (track && prevBtn && nextBtn) {
      var EPSILON = 2;

      var updateNav = function () {
        var scrollable = track.scrollWidth - track.clientWidth > EPSILON;
        prevBtn.hidden = !scrollable || track.scrollLeft <= EPSILON;
        nextBtn.hidden = !scrollable || track.scrollLeft >= track.scrollWidth - track.clientWidth - EPSILON;
      };

      var scrollByItem = function (direction) {
        var item = track.querySelector(".cc-movie-item");
        var amount = item ? item.getBoundingClientRect().width + 20 : track.clientWidth;
        track.scrollBy({ left: direction * amount, behavior: "smooth" });
      };

      prevBtn.addEventListener("click", function () { scrollByItem(-1); });
      nextBtn.addEventListener("click", function () { scrollByItem(1); });
      track.addEventListener("scroll", updateNav);
      window.addEventListener("resize", updateNav);

      updateNav();
    }

    collection.querySelectorAll(".cc-movie-thumb-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var videoUrl = btn.getAttribute("data-video-url");
        if (videoUrl) openModal(videoUrl);
      });
    });
  });
})();
