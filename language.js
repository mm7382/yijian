const buttons = [...document.querySelectorAll('[data-yijian-choice]')];
const storageKey = 'mal.siteLanguage.v1';

function showLanguage(language, remember = false) {
  const selected = language === 'en' ? 'en' : 'zh-Hant';
  document.documentElement.lang = selected;
  document.documentElement.dataset.yijianLanguage = selected;
  document.querySelector("[data-yijian-main-nav]").setAttribute("aria-label", selected === "en" ? "Main navigation" : "主要導覽");
  document.querySelector("[data-language-control]").setAttribute("aria-label", selected === "en" ? "Language" : "語言");
  document.title = selected === 'en'
    ? 'YiJian | Learn the I Ching from Zero'
    : '易見｜易經入門、六十四卦導讀';
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.yijianChoice === selected));
  }
  for (const link of document.querySelectorAll('a[href]')) {
    const target = new URL(link.href);
    if (target.origin !== location.origin || target.pathname === location.pathname
        || target.pathname.startsWith('/legal/')) continue;
    target.searchParams.set('lang', selected);
    link.href = target;
  }
  if (!remember) return;
  try {
    localStorage.setItem(storageKey, selected);
  } catch {
    // The URL retains the selection when storage is unavailable.
  }
  const current = new URL(location.href);
  current.searchParams.set('lang', selected);
  if (['#course', '#course-en', '#en'].includes(current.hash)) current.hash = '';
  history.replaceState(null, '', current);
}

const url = new URL(location.href);
let language = url.searchParams.get('lang') || (url.hash === '#en' ? 'en' : null);
try {
  language ||= localStorage.getItem(storageKey);
} catch {
  // Use the URL or the page default.
}
showLanguage(language);
for (const button of buttons) {
  button.addEventListener('click', () => showLanguage(button.dataset.yijianChoice, true));
}
