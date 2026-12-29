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
        url: lang.startsWith("ru") ? LINKS.iosRu : LINKS.iosGlobal,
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
}, 900);
