const LINKS = {
  iosGlobal: "https://apps.apple.com/us/app/incy/id6756943388",
  iosRu: "https://apps.apple.com/us/app/incy/id6756943388",
  android: "https://play.google.com/store/apps/details?id=llc.itdev.incy&hl=ru",
  windows: "https://github.com/INCY-DEV/incy-platforms/releases/latest/download/incy-windows-setup.exe",
  macos: "https://github.com/INCY-DEV/incy-platforms/releases/latest/download/incy-macos-arm64.dmg",
  tvos: "https://apps.apple.com/us/app/incy/id6756943388",
  linux: "https://github.com/INCY-DEV/incy-platforms/releases/",
  fallback: "https://incy.cc/"
};

function isAppleMobile(ua, platform) {
    return /iPhone|iPad|iPod/i.test(ua) ||
    (platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function detectTarget() {
    const ua = navigator.userAgent || "";
    const platform = navigator.platform || "";
    const lang = (navigator.language || "").toLowerCase();

    if (/AppleTV|tvOS/i.test(ua)) {
    return {
        url: LINKS.tvos,
        label: "tvOS / Apple TV"
    };
    }

    if (isAppleMobile(ua, platform)) {
    return {
        url: LINKS.iosGlobal,
        label: "iPhone / iPad"
    };
    }

    if (/Android/i.test(ua)) {
    return {
        url: LINKS.android,
        label: /TV/i.test(ua) ? "Android TV" : "Android"
    };
    }

    if (/Windows NT/i.test(ua)) {
    return {
        url: LINKS.windows,
        label: "Windows"
    };
    }

    if (/Macintosh|Mac OS X/i.test(ua)) {
    return {
        url: LINKS.macos,
        label: "macOS"
    };
    }

    if (/Linux|X11|Ubuntu|Fedora|Debian|Arch/i.test(ua)) {
    return {
        url: LINKS.linux,
        label: "Linux"
    };
    }

    return {
    url: LINKS.fallback,
    label: "неизвестная платформа"
    };
}

const status = document.getElementById("status");
const button = document.getElementById("downloadBtn");
const hint = document.getElementById("hint");

const target = detectTarget();
button.href = target.url;
status.textContent = `Обнаружена платформа: ${target.label}. Перенаправление начнётся автоматически.`;
hint.textContent = `Назначение: ${target.url}`;

setTimeout(() => {
    window.location.replace(target.url);
}, 100);
