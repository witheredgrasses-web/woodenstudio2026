console.log("JavaScriptの動作確認");

// 処理に必要な要素の取得-------------------------

// ハンバーガーメニューの要素をJavaScriptでHTMLから取得する
// モバイルナビゲーションの要素をJavaScriptでHTMLから取得する

// ここまで---------------------------------------


// 実際の処理-------------------------------------

// ハンバーガーメニューがクリックされた時の処理を設定する
// モバイルナビゲーションにactiveクラスを付ける

// -------------------------------------------------

const hamburger = document.getElementById("hamburger")
console.log(hamburger);
const mobileNav = document.getElementById("mobile-nav")
console.log(mobileNav);

hamburger.addEventListener('click', function(){
    hamburger.classList.toggle('active')
    mobileNav.classList.toggle('active')
})

document.querySelectorAll('.nav__item').forEach(item => {
    item.addEventListener('click', function() {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
    });
});

// gsap animation
// ヒーローエリア
// main.js
// main.js
document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".hero-container");
  if (!container) return;

  // 1) .hero-container に設定されている background-image のURLを取得
  const bg = getComputedStyle(container).backgroundImage;
  const match = bg && bg.match(/url\(["']?(.*?)["']?\)/);
  const imageUrl = match ? match[1] : null;
  if (!imageUrl) return;

  // タイトル要素（startFade内でも使うので、ここで取得）
  const title = container.querySelector(".hero__title");

  // 2) 背景レイヤーを作って挿入
  const bgLayer = document.createElement("div");
  bgLayer.className = "hero-bg-layer";

  Object.assign(container.style, {
    position: "relative",
    overflow: "hidden",
    backgroundImage: "none",
  });

  Object.assign(bgLayer.style, {
    position: "absolute",
    inset: "0",
    backgroundImage: `url("${imageUrl}")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    zIndex: "1",
    opacity: "0",
  });

  if (title) {
    Object.assign(title.style, { position: "relative", zIndex: "2" });
  }

  container.prepend(bgLayer);

  // 3) 画像が読み込まれてからフェードイン
  const img = new Image();
  img.src = imageUrl;

  const startFade = () => {
    // autoAlphaは opacity+visibility をまとめて扱える（0のとき visibility:hidden になる）:contentReference[oaicite:1]{index=1}
    gsap.set(bgLayer, { autoAlpha: 0 });
    if (title) gsap.set(title, { autoAlpha: 0, y: 20 }); // 少し下に待機

    // 背景→タイトルの順に再生
    const tl = gsap.timeline();

    // 背景：0.5秒でふわっと
    tl.to(bgLayer, {
      autoAlpha: 1,
      duration: 0.5,
      ease: "power1.out",
    });

    // タイトル：少し遅らせて、ふわっと + 下→上
    if (title) {
      tl.to(
        title,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        "+=0.15" // ←ここを変えるとタイミング調整
      );
    }
  };

  if (img.decode) {
    img.decode().then(startFade).catch(startFade);
  } else {
    img.onload = startFade;
    img.onerror = startFade;
  }
});

// 商品ラインナップ
gsap.from(".product-link", {
    scrollTrigger:{
        trigger: ".product",
        start: "top 20%",
        // markers: true
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    stagger: 0.2,
    ease:"power2.out"
})