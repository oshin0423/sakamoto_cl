$(function () {

  /* =========================================
    ヘッダー：ページ先頭のパディング設定
    （fixed にしたため body に余白を確保）
  ========================================= */

  const $header = $(".l-header");

  function setBodyPadding() {
    $("body").css("padding-top", $header.outerHeight() + "px");
  }
  setBodyPadding();
  $(window).on("resize", setBodyPadding);

  /* =========================================
    ヘッダー：下スクロールで隠れ・上スクロールで現れる
  ========================================= */

  let lastScrollY = 0;
  const SCROLL_THRESHOLD = 80;

  $(window).on("scroll.header", function () {
    const currentY = $(window).scrollTop();
    const drawerOpen = $("#gnav-drawer").hasClass("is-open");

    if (!drawerOpen) {
      if (currentY > lastScrollY && currentY > SCROLL_THRESHOLD) {
        $header.addClass("is-hidden");
      } else {
        $header.removeClass("is-hidden");
      }
    }

    lastScrollY = currentY;
  });

  /* =========================================
    ハンバーガーメニュー / ドロワー制御
  ========================================= */

  const $hamburger = $(".p-hamburger");
  const $drawer    = $("#gnav-drawer");
  const $overlay   = $("#gnav-overlay");

  // ドロワーを閉じる共通関数
  function closeDrawer() {
    $hamburger
      .removeClass("is-active")
      .attr("aria-expanded", "false")
      .attr("aria-label", "メニューを開く");

    $drawer
      .removeClass("is-open")
      .attr("aria-hidden", "true");

    $overlay
      .removeClass("is-open")
      .attr("aria-hidden", "true");

    // ドロワーが閉じたらヘッダーのスクロール制御を再開
    $header.removeClass("is-hidden");
  }

  // ハンバーガーボタンをクリック
  $hamburger.on("click", function () {
    const isExpanded = $(this).attr("aria-expanded") === "true";

    if (isExpanded) {
      closeDrawer();
    } else {
      $(this)
        .addClass("is-active")
        .attr("aria-expanded", "true")
        .attr("aria-label", "メニューを閉じる");

      $drawer
        .addClass("is-open")
        .attr("aria-hidden", "false");

      $overlay
        .addClass("is-open")
        .attr("aria-hidden", "false");

      // ドロワーが開いている間はヘッダーを表示し続ける
      $header.removeClass("is-hidden");
    }
  });

  // オーバーレイクリック（全画面ドロワーでは非表示だが念のため残す）
  $overlay.on("click", function () {
    closeDrawer();
  });

  // ドロワー内の閉じるボタン（×）
  $("#gnav-drawer-close").on("click", function () {
    closeDrawer();
  });

  // ドロワー内のリンクをクリックしたら閉じる
  $drawer.find("a").on("click", function () {
    closeDrawer();
  });

  /* =========================================
    ウィンドウリサイズ時にドロワーを閉じる
    （PC 幅に戻った場合）
  ========================================= */

  $(window).on("resize", function () {
    if ($(window).width() > 768) {
      closeDrawer();
    }
  });

});
