import { I18N, STORE_INFO } from './data.js';

const STORAGE_KEY = 'mark_purin_fan_board_v1';
const LIKED_KEY = 'mark_purin_fan_liked_v1';

const FALLBACK_POSTS = [
  {
    id: 'seed-mark-welcome',
    author: '馬克 Marc（站長）',
    tag: 'purin',
    message:
      '歡迎來到布丁狗與馬克的同好交流板！這裡留給真正喜歡布丁狗、三麗鷗與吉伊卡哇的大家，歡迎留言打招呼、分享你的杯子擺桌實拍或收藏戰利品，一起把這裡變成最溫馨的療癒小園地 🍮✨',
    photoUrl: 'assets/weekly/week-04-christmas-market.jpg',
    createdAt: '2026-12-04 12:00',
    likes: 18,
    pinned: true,
    replies: [
      {
        id: 'rep-seed-1',
        author: '小布丁控',
        text: '好喜歡這個 3D 原木空間跟每週布丁狗畫廊！立馬來簽到～',
        createdAt: '12/04 13:15',
      },
    ],
  },
  {
    id: 'seed-fan-desk',
    author: '奶茶加珍珠',
    tag: 'chiikawa',
    message:
      '收到粉色吉伊 500ml 冰霸杯了！放在辦公桌旁邊剛剛好，立體大頭蓋每天上班看到心情都變好好，吸管還有防塵帽超貼心 🩷',
    photoUrl: 'assets/images/lifestyle.jpg',
    createdAt: '2026-12-04 13:40',
    likes: 12,
    pinned: false,
    replies: [],
  },
  {
    id: 'seed-fan-trio',
    author: '烏薩奇應援團',
    tag: 'usagi',
    message:
      '選擇障礙直接包色三款一起收藏！排在桌上真的可愛到融化，連原廠彩盒都捨不得丟掉～期待馬克之後分享更多三麗鷗跟吉伊卡哇新品 💛',
    photoUrl: 'assets/images/bundle.jpg',
    createdAt: '2026-12-04 14:10',
    likes: 15,
    pinned: false,
    replies: [],
  },
];

const TAG_COLORS = {
  purin: '#D9A73E',
  chiikawa: '#E594AD',
  usagi: '#D4B24A',
  hachiware: '#68A8DC',
  sanrio: '#C889B8',
};

function escapeHtml(str) {
  return String(str || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Resize & compress an uploaded image file cleanly in-browser using Canvas2D.
 */
function compressImageFile(file, maxSide = 1080, quality = 0.84) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxSide || h > maxSide) {
          const ratio = Math.min(maxSide / w, maxSide / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function createBoardController({ onPreviewPhoto }) {
  const form = document.getElementById('board-form');
  const inputAuthor = document.getElementById('board-author');
  const inputMessage = document.getElementById('board-message');
  const inputPhoto = document.getElementById('board-photo-input');
  const dropzone = document.getElementById('board-dropzone');
  const previewWrap = document.getElementById('board-photo-preview');
  const previewImg = document.getElementById('board-preview-img');
  const btnRemovePhoto = document.getElementById('btn-remove-photo');
  const tagPicker = document.getElementById('board-tag-picker');
  const filterBar = document.getElementById('board-filter-bar');
  const postCountEl = document.getElementById('board-post-count');
  const feedEl = document.getElementById('board-feed');
  const statusEl = document.getElementById('board-form-status');
  const btnSubmit = document.getElementById('btn-board-submit');

  let currentLang = 'zh';
  let selectedTag = 'purin';
  let activeFilter = 'all';
  let pendingPhotoDataUrl = '';
  let posts = [];
  let apiAvailable = true;

  let likedIds = new Set();
  try {
    const savedLikes = JSON.parse(localStorage.getItem(LIKED_KEY) || '[]');
    if (Array.isArray(savedLikes)) likedIds = new Set(savedLikes);
  } catch {
    likedIds = new Set();
  }

  function t() {
    return I18N[currentLang] || I18N.zh;
  }

  function getTagLabel(tagKey) {
    const dict = t();
    const map = {
      purin: dict.boardTagPurin,
      chiikawa: dict.boardTagChiikawa,
      usagi: dict.boardTagUsagi,
      hachiware: dict.boardTagHachiware,
      sanrio: dict.boardTagSanrio,
    };
    return map[tagKey] || dict.boardTagPurin;
  }

  function saveLocalPosts() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch {
      // Ignore quota errors if very large images are stored locally
    }
  }

  function saveLocalLikes() {
    try {
      localStorage.setItem(LIKED_KEY, JSON.stringify(Array.from(likedIds)));
    } catch {}
  }

  async function loadPosts() {
    try {
      const res = await fetch('/api/posts', { cache: 'no-cache' });
      if (!res.ok) throw new Error('API unavailable');
      const data = await res.json();
      if (data && data.ok && Array.isArray(data.posts)) {
        posts = data.posts.length > 0 ? data.posts : FALLBACK_POSTS;
        apiAvailable = true;
        renderFeed();
        return;
      }
    } catch {
      apiAvailable = false;
    }

    // Graceful static-site fallback using localStorage
    try {
      const local = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      posts = Array.isArray(local) && local.length > 0 ? local : FALLBACK_POSTS;
    } catch {
      posts = FALLBACK_POSTS;
    }
    renderFeed();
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

  function renderTagPicker() {
    const keys = ['purin', 'chiikawa', 'usagi', 'hachiware', 'sanrio'];
    tagPicker.innerHTML = '';
    keys.forEach((key) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `board-tag-pill${selectedTag === key ? ' is-active' : ''}`;
      btn.textContent = getTagLabel(key);
      btn.addEventListener('click', () => {
        selectedTag = key;
        renderTagPicker();
      });
      tagPicker.appendChild(btn);
    });
  }

  function renderFilterBar() {
    const dict = t();
    const filters = [
      { id: 'all', label: dict.boardFilterAll },
      { id: 'purin', label: dict.boardTagPurin },
      { id: 'chiikawa', label: dict.boardTagChiikawa },
      { id: 'usagi', label: dict.boardTagUsagi },
      { id: 'hachiware', label: dict.boardTagHachiware },
      { id: 'photo', label: dict.boardFilterPhoto },
    ];
    filterBar.innerHTML = '';
    filters.forEach((f) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `board-filter-btn${activeFilter === f.id ? ' is-active' : ''}`;
      btn.textContent = f.label;
      btn.addEventListener('click', () => {
        activeFilter = f.id;
        renderFilterBar();
        renderFeed();
      });
      filterBar.appendChild(btn);
    });
  }

  async function toggleLike(post) {
    const already = likedIds.has(post.id);
    const delta = already ? -1 : 1;
    if (already) likedIds.delete(post.id);
    else likedIds.add(post.id);
    saveLocalLikes();

    post.likes = Math.max(0, (Number(post.likes) || 0) + delta);
    renderFeed();

    if (apiAvailable) {
      try {
        const res = await fetch('/api/posts/like', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: post.id, delta }),
        });
        if (res.ok) {
          const data = await res.json();
          if (typeof data.likes === 'number') {
            post.likes = data.likes;
            renderFeed();
          }
        }
      } catch {
        saveLocalPosts();
      }
    } else {
      saveLocalPosts();
    }
  }

  async function submitReply(post, author, text) {
    const cleanText = text.trim();
    if (!cleanText) return;
    const cleanAuthor = author.trim() || (currentLang === 'en' ? 'Fan Guest' : '同好旅人');

    const localReply = {
      id: `rep-${Date.now()}`,
      author: cleanAuthor,
      text: cleanText,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    if (!Array.isArray(post.replies)) post.replies = [];

    if (apiAvailable) {
      try {
        const res = await fetch('/api/posts/reply', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: post.id, author: cleanAuthor, text: cleanText }),
        });
        if (res.ok) {
          const data = await res.json();
          post.replies.push(data.reply || localReply);
          renderFeed();
          return;
        }
      } catch {
        // Fallback to local
      }
    }

    post.replies.push(localReply);
    saveLocalPosts();
    renderFeed();
  }

  function renderFeed() {
    const dict = t();
    const filtered = posts.filter((p) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'photo') return Boolean(p.photoUrl);
      return p.tag === activeFilter;
    });

    // Keep pinned posts gracefully at top
    const sorted = [...filtered].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
    postCountEl.textContent = dict.boardCount(sorted.length);

    if (sorted.length === 0) {
      feedEl.innerHTML = `<div class="board-empty">${escapeHtml(dict.boardEmpty)}</div>`;
      return;
    }

    feedEl.innerHTML = '';

    sorted.forEach((post) => {
      const card = document.createElement('article');
      card.className = `board-card${post.pinned ? ' is-pinned' : ''}`;
      const isLiked = likedIds.has(post.id);
      const tagCol = TAG_COLORS[post.tag] || '#AA9249';
      const initial = escapeHtml((post.author || 'M').slice(0, 1));
      const avatarHtml = post.pinned
        ? `<img src="${STORE_INFO.avatarImage}" alt="${escapeHtml(post.author)}" class="board-avatar-img" />`
        : `<span class="board-avatar-initial" style="background:${tagCol}">${initial}</span>`;
      const pinnedHtml = post.pinned
        ? `<span class="board-pinned-badge">★ ${escapeHtml(dict.boardPinned)}</span>`
        : '';
      const photoHtml = post.photoUrl
        ? `<button type="button" class="board-card-photo-btn" aria-label="檢視放大照片"><img src="${escapeHtml(post.photoUrl)}" alt="${escapeHtml(post.author)}" loading="lazy" /></button>`
        : '';

      const replies = Array.isArray(post.replies) ? post.replies : [];
      const repliesHtml = replies
        .map(
          (r) => `
            <div class="board-reply-item">
              <div class="board-reply-meta">
                <strong>${escapeHtml(r.author)}</strong>
                <span>${escapeHtml(r.createdAt || '')}</span>
              </div>
              <p>${escapeHtml(r.text)}</p>
            </div>
          `
        )
        .join('');

      card.innerHTML = `
        <div class="board-card-top">
          <div class="board-author-wrap">
            ${avatarHtml}
            <div>
              <div class="board-author-row">
                <span class="board-author-name">${escapeHtml(post.author)}</span>
                ${pinnedHtml}
              </div>
              <div class="board-post-time">${escapeHtml(post.createdAt || '')}</div>
            </div>
          </div>
          <span class="board-post-tag" style="border-color:${tagCol}; color:${tagCol}">${escapeHtml(getTagLabel(post.tag))}</span>
        </div>

        <p class="board-card-msg">${escapeHtml(post.message)}</p>
        ${photoHtml}

        <div class="board-card-actions">
          <button type="button" class="board-like-btn${isLiked ? ' is-liked' : ''}">
            <span class="heart-icon">${isLiked ? '♥' : '♡'}</span>
            <span>${Number(post.likes) || 0}</span>
          </button>
          <button type="button" class="board-reply-toggle">
            💬 ${escapeHtml(dict.boardReplyBtn)} ${replies.length > 0 ? `(${replies.length})` : ''}
          </button>
        </div>

        <div class="board-replies-box${replies.length > 0 ? ' is-open' : ''}">
          <div class="board-replies-list">${repliesHtml}</div>
          <form class="board-reply-form">
            <input type="text" class="reply-name-input" maxlength="20" placeholder="${escapeHtml(dict.boardReplyNamePh)}" />
            <input type="text" class="reply-text-input" maxlength="200" placeholder="${escapeHtml(dict.boardReplyPh)}" required />
            <button type="submit" class="reply-send-btn">${escapeHtml(dict.boardReplySend)}</button>
          </form>
        </div>
      `;

      // Bind photo zoom
      const photoBtn = card.querySelector('.board-card-photo-btn');
      if (photoBtn && onPreviewPhoto) {
        photoBtn.addEventListener('click', () => {
          onPreviewPhoto({
            src: post.photoUrl,
            weekCode: getTagLabel(post.tag),
            tag: post.author,
            title: post.author,
            caption: post.message,
          });
        });
      }

      // Bind like
      card.querySelector('.board-like-btn').addEventListener('click', () => toggleLike(post));

      // Bind reply toggle & submit
      const replyBox = card.querySelector('.board-replies-box');
      card.querySelector('.board-reply-toggle').addEventListener('click', () => {
        replyBox.classList.toggle('is-open');
        if (replyBox.classList.contains('is-open')) {
          replyBox.querySelector('.reply-text-input')?.focus();
        }
      });

      const replyForm = card.querySelector('.board-reply-form');
      replyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const rName = replyForm.querySelector('.reply-name-input').value;
        const rText = replyForm.querySelector('.reply-text-input').value;
        submitReply(post, rName, rText);
      });

      feedEl.appendChild(card);
    });
  }

  // Handle photo file selection / drag-and-drop
  async function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    try {
      pendingPhotoDataUrl = await compressImageFile(file, 1080, 0.84);
      previewImg.src = pendingPhotoDataUrl;
      previewWrap.classList.add('is-visible');
    } catch {
      showStatus('無法讀取圖片，請換一張 JPG 或 PNG 試試看', true);
    }
  }

  function clearPendingPhoto() {
    pendingPhotoDataUrl = '';
    previewImg.src = '';
    previewWrap.classList.remove('is-visible');
    inputPhoto.value = '';
  }

  inputPhoto.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  });

  btnRemovePhoto.addEventListener('click', clearPendingPhoto);

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('is-dragover');
  });
  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('is-dragover');
  });
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('is-dragover');
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  });

  // Handle new post submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dict = t();
    const author = inputAuthor.value.trim() || (currentLang === 'en' ? 'Purin Fan' : '布丁同好');
    const message = inputMessage.value.trim();

    if (!message) {
      showStatus(dict.boardNeedMsg, true);
      inputMessage.focus();
      return;
    }

    btnSubmit.disabled = true;
    btnSubmit.textContent = dict.boardSubmitting;

    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
    let createdPost = {
      id: `post-${Date.now()}`,
      author,
      tag: selectedTag,
      message,
      photoUrl: pendingPhotoDataUrl,
      createdAt: nowStr,
      likes: 0,
      pinned: false,
      replies: [],
    };

    if (apiAvailable) {
      try {
        const res = await fetch('/api/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            author,
            tag: selectedTag,
            message,
            photoDataUrl: pendingPhotoDataUrl,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.ok && data.post) {
            createdPost = data.post;
          }
        }
      } catch {
        apiAvailable = false;
      }
    }

    posts = [createdPost, ...posts];
    if (!apiAvailable) saveLocalPosts();

    inputMessage.value = '';
    clearPendingPhoto();
    activeFilter = 'all';
    renderFilterBar();
    renderFeed();
    showStatus(
      apiAvailable
        ? dict.boardPostedToast
        : currentLang === 'en'
          ? 'Saved locally in your browser preview! Tag @1130marc on Threads to be featured for everyone ✦'
          : '已保存於此裝置的本機預覽！想讓跨裝置同好都看到，歡迎同步發到 Threads 標記 @1130marc ✦',
      false
    );

    btnSubmit.disabled = false;
    btnSubmit.textContent = t().boardSubmit;
  });

  function setLanguage(lang) {
    currentLang = lang;
    const dict = t();
    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setEl('board-kicker', dict.boardKicker);
    setEl('board-title', dict.boardTitle);
    setEl('board-lead', dict.boardLead);
    setEl('board-form-title', dict.boardFormTitle);
    setEl('board-author-label', dict.boardNicknameLabel);
    setEl('board-tag-label', dict.boardTagLabel);
    setEl('board-msg-label', dict.boardMsgLabel);
    setEl('board-photo-label', dict.boardPhotoLabel);
    setEl('board-drop-text', dict.boardPhotoDrop);
    setEl('board-drop-hint', dict.boardPhotoHint);
    btnSubmit.textContent = dict.boardSubmit;
    inputAuthor.placeholder = dict.boardNicknamePh;
    inputMessage.placeholder = dict.boardMsgPh;

    renderTagPicker();
    renderFilterBar();
    renderFeed();
  }

  // Initial render & fetch
  setLanguage('zh');
  loadPosts();

  return { setLanguage };
}
