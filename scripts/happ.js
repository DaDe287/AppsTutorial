const LINKS = {
    iosGlobal: "https://apps.apple.com/us/app/happ-proxy-utility/id6504287215",
    iosRu: "https://apps.apple.com/ru/app/happ-proxy-utility-plus/id6746188973",
    android: "https://play.google.com/store/apps/details?id=com.happproxy",
    windows: "https://github.com/Happ-proxy/happ-desktop/releases/download/2.4.0/setup-Happ.x64.exe",
    macos: "https://github.com/Happ-proxy/happ-desktop/releases/latest/download/Happ.macOS.universal.dmg",
    tvos: "https://apps.apple.com/us/app/happ-proxy-utility-for-tv/id6748297274",
    linux: "https://github.com/Happ-proxy/happ-desktop/releases",
    fallback: "https://www.happ.su/main/ru"
};

function isAppleMobile(ua, platform) {
  return /iPhone|iPad|iPod/i.test(ua) || (platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function detectTarget() {
  const ua = navigator.userAgent || "";
  const platform = navigator.platform || "";

  if (/AppleTV|tvOS/i.test(ua)) return { url: LINKS.tvos, label: "tvOS / Apple TV" };
  if (isAppleMobile(ua, platform)) return { url: LINKS.iosRu, label: "iPhone / iPad" };
  if (/Android/i.test(ua)) return { url: LINKS.android, label: /TV/i.test(ua) ? "Android TV" : "Android" };
  if (/Windows NT/i.test(ua)) return { url: LINKS.windows, label: "Windows" };
  if (/Macintosh|Mac OS X/i.test(ua)) return { url: LINKS.macos, label: "macOS" };
  if (/Linux|X11|Ubuntu|Fedora|Debian|Arch/i.test(ua)) return { url: LINKS.linux, label: "Linux" };

  return { url: LINKS.fallback, label: "Неизвестная платформа" };
}

const params = new URLSearchParams(window.location.search);
const value = params.get("url") || "";
const url = /^(?:happ|https?):\/\//i.test(value) ? value : "";

const status = document.getElementById("status");
const downloadBtn = document.getElementById("downloadBtn");
const connectBtn = document.getElementById("connectBtn");
const retryBtn = document.getElementById("retryBtn");

const connectText = document.getElementById("connectText");

const target = detectTarget();

downloadBtn.href = target.url;
document.getElementById("platformText").textContent = `Ваше устройство — ${target.label}.`;

if (url) {
  connectBtn.href = url;
  connectBtn.classList.remove("disabled");
  connectBtn.removeAttribute("aria-disabled");

  connectText.textContent = "Если Happ уже установлен, кнопка ниже сразу откроет приложение и начнёт подключение.";
  status.textContent = "Найдена ссылка подключения. Если Happ установлен, сейчас он откроется автоматически.";

  window.location.href = url;
} else {
  connectBtn.href = "#";

  connectText.textContent = "Ссылка подключения не найдена. Сначала установите Happ, затем откройте страницу со ссылкой подключения.";
  status.textContent = "Ссылка отсутствует или имеет неверный формат. Автоматическое подключение отключено.";
  retryBtn.classList.add("disabled");
  retryBtn.disabled = true;
}

connectBtn.addEventListener("click", event => {
  if (!url) event.preventDefault();
});

retryBtn.addEventListener("click", () => {
  if (url) window.location.href = url;
});
