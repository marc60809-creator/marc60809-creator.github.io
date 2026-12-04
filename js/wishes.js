import { I18N } from './data.js';

const WISH_STORAGE_KEY = 'mark_pompompurin_wishes_v1';

const FALLBACK_WISHES = [
  {
    id: 'wish-seed-mark',
    author: '馬克 Mark',
    wish: '希望來到布丁狗與馬克小天地的每一個人，今年冬天都能平安快樂、抽到最喜歡的三麗鷗與吉伊卡哇小物！🎄✨',
    color: 'gold',
    createdAt: '12/04 12:00',
  },
  {
    id: 'wish-seed-purin',
    author: 'Pompompurin',
    wish: '希望每天都有吃不完的焦糖布丁跟熱可可，大家都要開開心心喔 🍮',
    color: 'yellow',
    createdAt: '12/04 12:30',
  },
  {
    id: 'wish-seed-chiikawa',
    author: '粉色吉伊粉',
    wish: '許願新的一年工作順順利利、每天準時下班喝奶茶！🩷',
    color: 'pink',
    createdAt: '12/04 13:20',
  },
  {
    id: 'wish-seed-hachiware',
    author: '小八應援中',
    wish: '希望身邊的家人朋友身體健康，一起去富士山看雪與紅葉 💙',
    color: 'blue',
    createdAt: '12/04 14:05',
  },
];

const COLOR_DOTS = {
  gold: '#DFB64D',
  pink: '#EE9BB5',
  yellow: '#F6DF78',
  blue: '#82BFEA',
};

function escapeHtml(str) {
  return String(str || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function createWishController({ onWishesUpdated }) {
  const drawer = document.getElementById('wish-drawer');
  const btnClose = document.getElementById('btn-close-wish');
  const form = document.getElementById('wish-form');
  const inputName = document.getElementById('wish-author');
  const inputText = document.getElementById('wish-text');
  const colorBtns = Array.from(document.querySelectorAll('.wish-color-btn'));
  const statusEl = document.getElementById('wish-status');
  const btnSubmit = document.getElementById('btn-wish-submit');
  const listTitleEl = document.getElementById('wish-list-title');
  const listEl = document.getElementById('wish-list');

  let currentLang = 'zh';
  let selectedColor = 'gold';
  let wishes = [];
  let apiAvailable = true;

  function t() {
    return I18N[currentLang] || I18N.zh;
  }

  function saveLocal() {
    try {
      localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(wishes));
    } catch {}
  }

  function notifyAndRender() {
    renderList();
    if (onWishesUpdated) onWishesUpdated(wishes);
  }

  async function loadWishes() {
    try {
      const res = await fetch('/api/wishes', { cache: 'no-cache' });
      if (!res.ok) throw new Error('API unavailable');
      const data = await res.json();
      if (data && data.ok && Array.isArray(data.wishes)) {
        wishes = data.wishes.length > 0 ? data.wishes : FALLBACK_WISHES;
        apiAvailable = true;
        notifyAndRender();
        return;
      }
    } catch {
      apiAvailable = false;
    }

    try {
      const local = JSON.parse(localStorage.getItem(WISH_STORAGE_KEY) || 'null');
      wishes = Array.isArray(local) && local.length > 0 ? local : FALLBACK_WISHES;
    } catch {
      wishes = FALLBACK_WISHES;
    }
    notifyAndRender();
  }

  function showStatus(msg, isError = false) {
    statusEl.textContent = msg;
    statusEl.classList.toggle('is-error', isError);
    statusEl.classList.add('is-visible');
    clearTimeout(showStatus._timer);
    showStatus._timer = setTimeout(() => {
      statusEl.classList.remove('is-visible');
    }, 3200);
  }

  function renderList() {
    const dict = t();
    listTitleEl.textContent = dict.wishListTitle(wishes.length);
    listEl.innerHTML = wishes
      .map((w) => {
        const dot = COLOR_DOTS[w.color] || COLOR_DOTS.gold;
        return `
          <div class="wish-card">
            <div class="wish-card-top">
              <span class="wish-card-dot" style="background:${dot}"></span>
              <strong class="wish-card-author">${escapeHtml(w.author)}</strong>
              <span class="wish-card-time">${escapeHtml(w.createdAt || '')}</span>
            </div>
            <p class="wish-card-text">${escapeHtml(w.wish)}</p>
          </div>
        `;
      })
      .join('');
  }

  colorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedColor = btn.dataset.wishColor;
      colorBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dict = t();
    const author = inputName.value.trim() || (currentLang === 'en' ? 'Wish Guest' : '匿名許願人');
    const wishText = inputText.value.trim();

    if (!wishText) {
      showStatus(dict.wishNeedText, true);
      inputText.focus();
      return;
    }

    btnSubmit.disabled = true;

    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let created = {
      id: `wish-${Date.now()}`,
      author,
      wish: wishText,
      color: selectedColor,
      createdAt: nowStr,
    };

    if (apiAvailable) {
      try {
        const res = await fetch('/api/wishes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ author, wish: wishText, color: selectedColor }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.ok && data.wish) created = data.wish;
        }
      } catch {
        apiAvailable = false;
      }
    }

    wishes = [created, ...wishes];
    if (!apiAvailable) saveLocal();

    inputText.value = '';
    notifyAndRender();
    showStatus(dict.wishAddedToast, false);
    btnSubmit.disabled = false;
  });

  function open() {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
  }

  function close() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
  }

  function isOpen() {
    return drawer.classList.contains('is-open');
  }

  btnClose.addEventListener('click', close);

  function setLanguage(lang) {
    currentLang = lang;
    const dict = t();
    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setEl('wish-drawer-badge', dict.wishDrawerBadge);
    setEl('wish-drawer-title', dict.wishDrawerTitle);
    setEl('wish-drawer-sub', dict.wishDrawerSub);
    setEl('wish-author-label', dict.wishNameLabel);
    setEl('wish-text-label', dict.wishTextLabel);
    setEl('wish-color-label', dict.wishColorLabel);
    btnSubmit.textContent = dict.wishSubmitBtn;
    inputName.placeholder = dict.wishNamePh;
    inputText.placeholder = dict.wishTextPh;
    renderList();
  }

  setLanguage('zh');
  loadWishes();

  return { open, close, isOpen, setLanguage };
}
