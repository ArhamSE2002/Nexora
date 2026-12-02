// Nexora Global Topic Search Controller
// Powers both the hero inline search bar and the Ctrl+K search modal with keyboard navigation.

import { searchCatalogue, getTopicById, getTopicBreadcrumbPath, TOPICS } from './data/catalogue.js';

const RECENT_KEY = 'nexora_recent_topics_v1';

export function getRecentTopicIds() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function recordRecentTopic(topicId) {
  try {
    const current = getRecentTopicIds().filter(id => id !== topicId);
    current.unshift(topicId);
    localStorage.setItem(RECENT_KEY, JSON.stringify(current.slice(0, 6)));
  } catch {
    // ignore storage errors
  }
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderResultsList(container, query, onSelectTopic) {
  const trimmed = (query || '').trim();
  if (!trimmed) {
    const recents = getRecentTopicIds().map(getTopicById).filter(Boolean);
    const popular = TOPICS.filter(t => t.has3D || t.lectureId).slice(0, 6);
    const list = recents.length > 0 ? recents : popular;
    const label = recents.length > 0 ? 'Recently explored' : 'Popular interactive topics';

    container.innerHTML = `
      <div style="padding:10px 18px;font-size:11px;font-family:var(--font-mono);color:#94a3b8;text-transform:uppercase;border-bottom:1px solid var(--border-dark);">
        ${label}
      </div>
      ${list.map((t, idx) => {
        const path = getTopicBreadcrumbPath(t);
        const pathTxt = [path.subject?.title, path.level?.title, path.chapter?.title].filter(Boolean).join(' › ');
        return `
          <button type="button" class="nx-search-item ${idx === 0 ? 'focused' : ''}" data-topic-id="${esc(t.id)}">
            <div>
              <div class="nx-search-item-path">${esc(pathTxt)}</div>
              <div class="nx-search-item-title">${esc(t.title)}</div>
            </div>
            <span class="nx-tag">${t.has3D ? '3D Lab' : (t.lectureId ? 'Interactive' : 'Lesson')}</span>
          </button>
        `;
      }).join('')}
    `;
  } else {
    const hits = searchCatalogue(trimmed, 12);
    if (hits.length === 0) {
      container.innerHTML = `
        <div style="padding:26px 20px;text-align:center;color:#94a3b8;">
          <strong style="display:block;color:#f1f5f9;margin-bottom:6px;">No matching topics for "${esc(trimmed)}"</strong>
          <span style="font-size:13px;">Try searching "Newton", "Photosynthesis", "Ohm's Law", "Atom", "Heart", "CPU", or "Solar System".</span>
        </div>
      `;
    } else {
      container.innerHTML = hits.map((h, idx) => {
        const path = getTopicBreadcrumbPath(h.topic);
        const pathTxt = [path.subject?.title, path.level?.title, path.chapter?.title].filter(Boolean).join(' › ');
        return `
          <button type="button" class="nx-search-item ${idx === 0 ? 'focused' : ''}" data-topic-id="${esc(h.topic.id)}">
            <div>
              <div class="nx-search-item-path">${esc(pathTxt)}</div>
              <div class="nx-search-item-title">${esc(h.topic.title)}</div>
            </div>
            <span class="nx-tag">${h.topic.has3D ? '3D Lab' : (h.topic.lectureId ? 'Interactive' : h.topic.difficulty)}</span>
          </button>
        `;
      }).join('');
    }
  }

  container.querySelectorAll('.nx-search-item[data-topic-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      onSelectTopic(btn.dataset.topicId);
    });
  });
}

export function attachKeyboardSearch(inputEl, resultsEl, onSelectTopic) {
  let focusIdx = 0;

  function moveFocus(delta) {
    const items = Array.from(resultsEl.querySelectorAll('.nx-search-item[data-topic-id]'));
    if (items.length === 0) return;
    focusIdx = (focusIdx + delta + items.length) % items.length;
    items.forEach((el, i) => el.classList.toggle('focused', i === focusIdx));
    items[focusIdx].scrollIntoView({ block: 'nearest' });
  }

  inputEl.addEventListener('input', () => {
    focusIdx = 0;
    resultsEl.hidden = false;
    renderResultsList(resultsEl, inputEl.value, onSelectTopic);
  });

  inputEl.addEventListener('keydown', ev => {
    if (ev.key === 'ArrowDown') {
      ev.preventDefault();
      moveFocus(1);
    } else if (ev.key === 'ArrowUp') {
      ev.preventDefault();
      moveFocus(-1);
    } else if (ev.key === 'Enter') {
      const items = Array.from(resultsEl.querySelectorAll('.nx-search-item[data-topic-id]'));
      const active = items[focusIdx] || items[0];
      if (active) {
        ev.preventDefault();
        onSelectTopic(active.dataset.topicId);
      }
    }
  });
}

export function initGlobalSearchModal(onNavigateTopic) {
  const modal = document.getElementById('nxSearchModal');
  const input = document.getElementById('nxModalSearchInput');
  const results = document.getElementById('nxModalSearchResults');
  const openBtn = document.getElementById('nxNavSearchBtn');
  const closeBtn = document.getElementById('nxSearchCloseBtn');
  const backdrop = document.getElementById('nxSearchBackdrop');

  function open() {
    modal.hidden = false;
    input.value = '';
    renderResultsList(results, '', id => {
      close();
      onNavigateTopic(id);
    });
    setTimeout(() => input.focus(), 20);
  }

  function close() {
    modal.hidden = true;
  }

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);

  attachKeyboardSearch(input, results, id => {
    close();
    onNavigateTopic(id);
  });

  document.addEventListener('keydown', ev => {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      if (modal.hidden) open();
      else close();
    } else if (ev.key === 'Escape' && !modal.hidden) {
      close();
    }
  });

  return { open, close };
}

export function bindHeroSearch(inputEl, dropdownEl, onNavigateTopic) {
  if (!inputEl || !dropdownEl) return;

  inputEl.addEventListener('focus', () => {
    dropdownEl.hidden = false;
    renderResultsList(dropdownEl, inputEl.value, id => {
      dropdownEl.hidden = true;
      onNavigateTopic(id);
    });
  });

  attachKeyboardSearch(inputEl, dropdownEl, id => {
    dropdownEl.hidden = true;
    onNavigateTopic(id);
  });

  document.addEventListener('click', ev => {
    if (!ev.target.closest('.nx-hero-search')) {
      dropdownEl.hidden = true;
    }
  });
}
