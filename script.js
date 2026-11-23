/* ==========================================================================
   UTILITIES
   ========================================================================== */
let fallbackIdCounter = 0;

function generateId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  fallbackIdCounter += 1;
  return `${prefix}-${Date.now()}-${fallbackIdCounter}`;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function readStorageArray(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

/* ==========================================================================
   MODULE 1: THEME TOGGLE & RESPONSIVE NAVIGATION
   ========================================================================== */
(() => {
  const THEME_KEY = 'edward_portfolio_theme';
  const root = document.documentElement;
  const themeBtn = document.querySelector('#theme-btn');
  const themeIcon = document.querySelector('#theme-icon');
  const themeText = document.querySelector('#theme-text');

  function applyTheme(isDark) {
    if (isDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    if (themeBtn && themeIcon && themeText) {
      themeBtn.setAttribute('aria-pressed', String(isDark));
      themeIcon.textContent = isDark ? '☀️' : '🌙';
      themeText.textContent = isDark ? 'Light' : 'Dark';
    }
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(THEME_KEY);
  } catch {
    savedTheme = null;
  }

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme ? savedTheme === 'dark' : prefersDark);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const nextIsDark = root.getAttribute('data-theme') !== 'dark';
      applyTheme(nextIsDark);
      try {
        localStorage.setItem(THEME_KEY, nextIsDark ? 'dark' : 'light');
      } catch {
        // Ignore storage write errors
      }
    });
  }

  // Mobile navigation drawer
  const navToggle = document.querySelector('#nav-toggle');
  const navMenu = document.querySelector('#nav-menu');

  if (navToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const willOpen = !navMenu.classList.contains('is-open');
      navMenu.classList.toggle('is-open', willOpen);
      navToggle.setAttribute('aria-expanded', String(willOpen));
    });

    navMenu.addEventListener('click', (event) => {
      if (event.target.tagName === 'A') {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });

    if (window.matchMedia) {
      const desktopQuery = window.matchMedia('(min-width: 768px)');
      desktopQuery.addEventListener('change', (event) => {
        if (event.matches && navMenu.classList.contains('is-open')) {
          closeMenu();
        }
      });
    }
  }
})();

/* ==========================================================================
   MODULE 2: TECHNICAL DOMAINS LIVE SEARCH (REGEX-SAFE & XSS-SAFE)
   ========================================================================== */
(() => {
  const searchInput = document.querySelector('#domain-search');
  const domainCards = document.querySelectorAll('.domain-card');
  const noResults = document.querySelector('#no-results');

  if (!searchInput || !noResults) return;

  const cardItems = Array.from(domainCards).map((card) => {
    const titleEl = card.querySelector('.card-title');
    const descEl = card.querySelector('.card-desc');
    return {
      card,
      titleEl,
      descEl,
      originalName: card.dataset.name || (titleEl ? titleEl.textContent : ''),
      originalDesc: descEl ? descEl.textContent : ''
    };
  });

  function renderHighlightedText(element, originalText, query) {
    element.textContent = '';
    if (!query) {
      element.textContent = originalText;
      return;
    }

    const safePattern = new RegExp(`(${escapeRegExp(query)})`, 'gi');
    const parts = originalText.split(safePattern);

    parts.forEach((part, index) => {
      if (!part) return;
      if (index % 2 === 1) {
        const mark = document.createElement('mark');
        mark.textContent = part;
        element.appendChild(mark);
      } else {
        element.appendChild(document.createTextNode(part));
      }
    });
  }

  searchInput.addEventListener('input', (event) => {
    const rawTerm = event.target.value.trim();
    const termLower = rawTerm.toLowerCase();
    let visibleCount = 0;

    cardItems.forEach(({ card, titleEl, descEl, originalName, originalDesc }) => {
      const nameLower = originalName.toLowerCase();
      const descLower = originalDesc.toLowerCase();

      if (!termLower || nameLower.includes(termLower) || descLower.includes(termLower)) {
        card.style.display = '';
        visibleCount += 1;
        if (titleEl) {
          renderHighlightedText(titleEl, originalName, rawTerm);
        }
        if (descEl) {
          renderHighlightedText(descEl, originalDesc, rawTerm);
        }
      } else {
        card.style.display = 'none';
      }
    });

    noResults.style.display = visibleCount === 0 ? 'block' : 'none';
  });
})();

/* ==========================================================================
   MODULE 3: FEATURED PROJECTS & TECHNOLOGY FILTER
   ========================================================================== */
(() => {
  const projectGrid = document.querySelector('#project-grid');
  const filterBar = document.querySelector('#project-filter-bar');
  const filterStatus = document.querySelector('#project-filter-status');
  const noProjectsMsg = document.querySelector('#no-projects-msg');

  if (!projectGrid || !filterBar) return;

  const projects = [
    {
      title: 'Component-Driven Portfolio Gallery',
      description: 'Modular React gallery composing FilterBar, ProjectList, and ProjectCard via unidirectional props.',
      tech: ['React', 'CSS'],
      demo: './Week11/E2_Portfolio_Gallery.html'
    },
    {
      title: 'Reactive Shopping Cart Engine',
      description: 'Interactive e-commerce state manager implementing immutable spread, map, and filter updates with KRW totals.',
      tech: ['React', 'HTML/JS'],
      demo: './Week12/E2_Interactive_Shopping_Cart.html'
    },
    {
      title: 'Web Accessibility Audit Suite',
      description: 'WCAG 2.1 Level AA engineering study covering semantic landmarks, keyboard navigation, and 100/100 Lighthouse verification.',
      tech: ['HTML/JS', 'CSS'],
      demo: './Week7/E3_Lighthouse_A11y_Homework.html'
    },
    {
      title: 'Core Web Vitals Optimization Lab',
      description: 'Front-end performance benchmark combining deferred script execution, WebP fallbacks, and zero-CLS image sizing.',
      tech: ['HTML/JS', 'CSS'],
      demo: './Week8/E3_Defer_Performance_Homework.html'
    },
    {
      title: 'Static Deployment & Release Validator',
      description: 'Git branching workflow reference, automated URL verification, and custom 404 fallback routing for GitHub Pages.',
      tech: ['Git', 'HTML/JS'],
      demo: './Week9/E2_Pages_Deployment_Lab.html'
    },
    {
      title: 'Async Developer Humor Client',
      description: 'Standalone Fetch API application featuring Async/Await error resilience, loading states, and localStorage favourites.',
      tech: ['HTML/JS', 'CSS'],
      demo: './week6/joke-fetcher.html'
    }
  ];

  function renderProjects(selectedTech = 'All', announce = false) {
    const filtered = selectedTech === 'All'
      ? projects
      : projects.filter((project) => project.tech.includes(selectedTech));

    projectGrid.textContent = '';

    if (noProjectsMsg) {
      noProjectsMsg.style.display = filtered.length === 0 ? 'block' : 'none';
    }

    if (filterStatus && announce) {
      const label = selectedTech === 'All' ? 'all technologies' : selectedTech;
      filterStatus.textContent = `Showing ${filtered.length} project${filtered.length === 1 ? '' : 's'} for ${label}.`;
    }

    filtered.forEach((project) => {
      const card = document.createElement('article');
      card.className = 'card project-card';

      const body = document.createElement('div');

      const heading = document.createElement('h3');
      heading.textContent = project.title;

      const desc = document.createElement('p');
      desc.textContent = project.description;

      const tags = document.createElement('div');
      tags.className = 'tag-list';

      project.tech.forEach((label) => {
        const tag = document.createElement('span');
        tag.className = 'tech-tag';
        tag.textContent = label;
        tags.appendChild(tag);
      });

      body.append(heading, desc, tags);

      const link = document.createElement('a');
      link.href = project.demo;
      link.className = 'card-link';
      link.textContent = 'Launch Live Demo →';

      card.append(body, link);
      projectGrid.appendChild(card);
    });
  }

  filterBar.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button) return;

    filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    renderProjects(button.dataset.tech, true);
  });

  renderProjects('All', false);
})();

/* ==========================================================================
   MODULE 4: TASK MANAGER (XSS-SAFE DOM CREATION & LOCALSTORAGE)
   ========================================================================== */
(() => {
  const TASKS_KEY = 'edward_portfolio_tasks';
  const todoInput = document.querySelector('#todo-input');
  const addBtn = document.querySelector('#add-btn');
  const todoList = document.querySelector('#todo-list');
  const emptyTodoMsg = document.querySelector('#empty-todo-msg');

  if (!todoInput || !addBtn || !todoList || !emptyTodoMsg) return;

  let tasks = readStorageArray(TASKS_KEY)
    .filter((item) => item && typeof item.text === 'string' && item.text.trim() !== '')
    .map((item) => ({
      id: item.id != null ? String(item.id) : generateId('task'),
      text: item.text
    }));

  function renderTasks() {
    todoList.textContent = '';
    emptyTodoMsg.style.display = tasks.length === 0 ? 'block' : 'none';

    tasks.forEach((task) => {
      const li = document.createElement('li');
      li.className = 'list-item';

      const textSpan = document.createElement('span');
      textSpan.className = 'list-item-text';
      textSpan.textContent = task.text;

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'del-btn';
      deleteBtn.textContent = '✕ Delete';
      deleteBtn.dataset.taskId = task.id;
      deleteBtn.setAttribute('aria-label', `Delete task: ${task.text}`);

      li.append(textSpan, deleteBtn);
      todoList.appendChild(li);
    });
  }

  function addTask() {
    const text = todoInput.value.trim();
    if (!text) return;

    tasks = [{ id: generateId('task'), text }, ...tasks];
    writeStorage(TASKS_KEY, tasks);
    todoInput.value = '';
    todoInput.focus();
    renderTasks();
  }

  addBtn.addEventListener('click', addTask);
  todoInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addTask();
    }
  });

  todoList.addEventListener('click', (event) => {
    const deleteBtn = event.target.closest('.del-btn');
    if (!deleteBtn) return;

    const taskId = deleteBtn.dataset.taskId;
    tasks = tasks.filter((task) => task.id !== taskId);
    writeStorage(TASKS_KEY, tasks);
    renderTasks();
  });

  renderTasks();
})();

/* ==========================================================================
   MODULE 5: DEVELOPER JOKE FETCHER (FETCH API + FALLBACK + FAVOURITES)
   ========================================================================== */
(() => {
  const PRIMARY_API = 'https://official-joke-api.appspot.com/random_joke';
  const BACKUP_API = 'https://v2.jokeapi.dev/joke/Programming?type=twopart';
  const FAV_JOKES_KEY = 'edward_fav_jokes';
  const FETCH_TIMEOUT_MS = 5000;

  const loadJokeBtn = document.querySelector('#load-joke-btn');
  const saveFavBtn = document.querySelector('#save-fav-btn');
  const jokeSpinner = document.querySelector('#joke-spinner');
  const jokeStatus = document.querySelector('#joke-status');
  const jokeCard = document.querySelector('#joke-card');
  const jokeSetup = document.querySelector('#joke-setup');
  const jokePunchline = document.querySelector('#joke-punchline');
  const favJokeList = document.querySelector('#fav-joke-list');
  const emptyFavMsg = document.querySelector('#empty-fav-msg');

  if (
    !loadJokeBtn ||
    !saveFavBtn ||
    !jokeSpinner ||
    !jokeStatus ||
    !jokeCard ||
    !jokeSetup ||
    !jokePunchline ||
    !favJokeList ||
    !emptyFavMsg
  ) {
    return;
  }

  const fallbackJokes = [
    { id: 'local-1', setup: 'Why do programmers prefer dark mode?', punchline: 'Because light attracts bugs.' },
    { id: 'local-2', setup: 'Why do Java developers wear glasses?', punchline: 'Because they do not C#.' },
    { id: 'local-3', setup: 'How many programmers does it take to change a light bulb?', punchline: 'None, that is a hardware issue.' },
    { id: 'local-4', setup: 'What is a programmer’s favourite hangout place?', punchline: 'Foo Bar.' }
  ];

  let currentJoke = null;

  async function fetchJsonWithTimeout(url, timeoutMs = FETCH_TIMEOUT_MS) {
    const controller = new AbortController();
    const timerId = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (err) {
      if (err.name === 'AbortError') {
        throw new Error('Request timed out');
      }
      throw err;
    } finally {
      clearTimeout(timerId);
    }
  }

  function getSavedFavourites() {
    return readStorageArray(FAV_JOKES_KEY)
      .filter((item) => item && typeof item.setup === 'string' && typeof item.punchline === 'string')
      .map((item) => ({
        id: item.id != null ? String(item.id) : item.setup,
        setup: item.setup,
        punchline: item.punchline
      }));
  }

  function displayJoke(joke, statusMessage, isError = false) {
    currentJoke = joke;
    jokeSetup.textContent = joke.setup;
    jokePunchline.textContent = joke.punchline;
    jokeCard.hidden = false;
    jokeStatus.classList.toggle('is-error', isError);
    jokeStatus.textContent = statusMessage;
    saveFavBtn.disabled = false;
  }

  async function loadJoke() {
    loadJokeBtn.disabled = true;
    saveFavBtn.disabled = true;
    jokeSpinner.hidden = false;
    jokeStatus.classList.remove('is-error');
    jokeStatus.textContent = 'Fetching joke...';

    try {
      const data = await fetchJsonWithTimeout(PRIMARY_API);
      if (!data || typeof data.setup !== 'string' || typeof data.punchline !== 'string') {
        throw new Error('Invalid primary API payload');
      }
      displayJoke(
        { id: data.id != null ? `primary-${data.id}` : generateId('primary'), setup: data.setup, punchline: data.punchline },
        'Loaded from live API.'
      );
    } catch {
      try {
        const backupData = await fetchJsonWithTimeout(BACKUP_API);
        if (
          !backupData ||
          backupData.error ||
          typeof backupData.setup !== 'string' ||
          typeof backupData.delivery !== 'string'
        ) {
          throw new Error('Invalid backup API payload');
        }
        displayJoke(
          { id: backupData.id != null ? `backup-${backupData.id}` : generateId('backup'), setup: backupData.setup, punchline: backupData.delivery },
          'Loaded from backup programming API.'
        );
      } catch (err) {
        const fallback = fallbackJokes[Math.floor(Math.random() * fallbackJokes.length)];
        displayJoke(
          { id: fallback.id, setup: fallback.setup, punchline: fallback.punchline },
          `Offline mode (${err.message}) — displaying local backup.`,
          true
        );
      }
    } finally {
      jokeSpinner.hidden = true;
      loadJokeBtn.disabled = false;
    }
  }

  function renderFavourites() {
    const saved = getSavedFavourites();
    favJokeList.textContent = '';
    emptyFavMsg.style.display = saved.length === 0 ? 'block' : 'none';

    saved.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'list-item';

      const textBox = document.createElement('div');
      textBox.className = 'list-item-text';
      textBox.textContent = item.setup;

      const punchlineEl = document.createElement('span');
      punchlineEl.className = 'list-item-sub';
      punchlineEl.textContent = item.punchline;
      textBox.appendChild(punchlineEl);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'del-btn';
      removeBtn.textContent = '✕ Remove';
      removeBtn.dataset.jokeId = item.id;
      removeBtn.setAttribute('aria-label', `Remove favourite joke: ${item.setup}`);

      li.append(textBox, removeBtn);
      favJokeList.appendChild(li);
    });
  }

  loadJokeBtn.addEventListener('click', loadJoke);

  saveFavBtn.addEventListener('click', () => {
    if (!currentJoke) return;
    const saved = getSavedFavourites();
    if (saved.some((item) => item.id === currentJoke.id || item.setup === currentJoke.setup)) {
      jokeStatus.classList.remove('is-error');
      jokeStatus.textContent = 'This joke is already saved in favourites.';
      return;
    }

    saved.unshift(currentJoke);
    writeStorage(FAV_JOKES_KEY, saved);
    renderFavourites();
    jokeStatus.classList.remove('is-error');
    jokeStatus.textContent = 'Saved to favourites.';
  });

  favJokeList.addEventListener('click', (event) => {
    const removeBtn = event.target.closest('.del-btn');
    if (!removeBtn) return;

    const jokeId = removeBtn.dataset.jokeId;
    const updated = getSavedFavourites().filter((item) => item.id !== jokeId);
    writeStorage(FAV_JOKES_KEY, updated);
    renderFavourites();
  });

  renderFavourites();
})();

/* ==========================================================================
   MODULE 6: STATE LAB (COUNTER WITH UNDO, WORD COUNTER, SHOPPING CART)
   ========================================================================== */
(() => {
  // 1. Counter with Undo History (displays last 5 values)
  const countDisplay = document.querySelector('#counter-display');
  const historyText = document.querySelector('#counter-history');
  const incBtn = document.querySelector('#counter-inc-btn');
  const decBtn = document.querySelector('#counter-dec-btn');
  const resetBtn = document.querySelector('#counter-reset-btn');
  const undoBtn = document.querySelector('#counter-undo-btn');

  if (countDisplay && historyText && incBtn && decBtn && resetBtn && undoBtn) {
    let count = 0;
    let history = [0];

    const syncCounter = () => {
      countDisplay.textContent = String(count);
      historyText.textContent = `[${history.slice(-5).join(', ')}]`;
      undoBtn.disabled = history.length <= 1;
    };

    const pushValue = (nextValue) => {
      count = nextValue;
      history = [...history, nextValue];
      syncCounter();
    };

    incBtn.addEventListener('click', () => pushValue(count + 1));
    decBtn.addEventListener('click', () => pushValue(count - 1));
    resetBtn.addEventListener('click', () => {
      if (count !== 0) pushValue(0);
    });
    undoBtn.addEventListener('click', () => {
      if (history.length <= 1) return;
      count = history[history.length - 2];
      history = history.slice(0, -1);
      syncCounter();
    });

    syncCounter();
  }

  // 2. Live Word & Character Counter (ignores standalone punctuation)
  const wordArea = document.querySelector('#word-textarea');
  const wordStats = document.querySelector('#word-stats');

  if (wordArea && wordStats) {
    wordArea.addEventListener('input', () => {
      const value = wordArea.value;
      const matches = value.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu);
      const wordCount = matches ? matches.length : 0;
      wordStats.textContent = `Words: ${wordCount} · Characters: ${value.length}`;
    });
  }

  // 3. Interactive Shopping Cart (starts empty & persists in localStorage)
  const CART_KEY = 'edward_portfolio_cart';
  const productListEl = document.querySelector('#product-list');
  const cartListEl = document.querySelector('#cart-items');
  const emptyCartEl = document.querySelector('#empty-cart-msg');
  const cartCountEl = document.querySelector('#cart-count');
  const cartTotalEl = document.querySelector('#cart-total');

  if (!productListEl || !cartListEl || !emptyCartEl || !cartCountEl || !cartTotalEl) return;

  const createThumbnail = (label, fill) =>
    `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="120" viewBox="0 0 280 120"><rect width="280" height="120" fill="${fill}"/><text x="140" y="66" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="15" font-weight="700">${label}</text></svg>`
    )}`;

  const catalog = [
    { id: 1, name: 'Wireless Earbuds', price: 89000, img: createThumbnail('Wireless Earbuds', '#15803d') },
    { id: 2, name: '75% Mechanical Keyboard', price: 129000, img: createThumbnail('75% Keyboard', '#0f766e') },
    { id: 3, name: 'USB-C 7-in-1 Hub', price: 45000, img: createThumbnail('USB-C Hub', '#1e293b') },
    { id: 4, name: 'Aluminum Laptop Stand', price: 32000, img: createThumbnail('Laptop Stand', '#047857') },
    { id: 5, name: 'Gachon Campus Hoodie', price: 54000, img: createThumbnail('Gachon Hoodie', '#166534') }
  ];

  function loadSavedCart() {
    return readStorageArray(CART_KEY)
      .map((savedItem) => {
        if (!savedItem || !Number.isInteger(savedItem.qty) || savedItem.qty <= 0) return null;
        const product = catalog.find((item) => item.id === Number(savedItem.id));
        if (!product) return null;
        return { id: product.id, name: product.name, price: product.price, qty: savedItem.qty };
      })
      .filter(Boolean);
  }

  function saveCart(items) {
    const compact = items.map(({ id, qty }) => ({ id, qty }));
    writeStorage(CART_KEY, compact);
  }

  let cart = loadSavedCart();

  function renderCatalog() {
    productListEl.textContent = '';
    catalog.forEach((product) => {
      const card = document.createElement('article');
      card.className = 'product-card';

      const img = document.createElement('img');
      img.src = product.img;
      img.width = 280;
      img.height = 120;
      img.alt = product.name;
      img.loading = 'lazy';
      img.className = 'product-img';

      const title = document.createElement('h4');
      title.textContent = product.name;

      const price = document.createElement('p');
      price.className = 'product-price';
      price.textContent = `${product.price.toLocaleString()}원`;

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'btn-primary btn-compact';
      addBtn.dataset.addId = String(product.id);
      addBtn.textContent = '+ Add to Cart';

      card.append(img, title, price, addBtn);
      productListEl.appendChild(card);
    });
  }

  function renderCart() {
    cartListEl.textContent = '';
    emptyCartEl.style.display = cart.length === 0 ? 'block' : 'none';

    cart.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'list-item';

      const info = document.createElement('div');
      info.className = 'list-item-text';

      const nameEl = document.createElement('strong');
      nameEl.textContent = item.name;

      const subtotalEl = document.createElement('span');
      subtotalEl.className = 'list-item-sub';
      subtotalEl.textContent = `${(item.price * item.qty).toLocaleString()}원`;

      info.append(nameEl, subtotalEl);

      const controls = document.createElement('div');
      controls.className = 'qty-controls';

      const decBtn = document.createElement('button');
      decBtn.type = 'button';
      decBtn.className = 'qty-btn';
      decBtn.dataset.delta = '-1';
      decBtn.dataset.itemId = String(item.id);
      decBtn.setAttribute('aria-label', `Decrease quantity of ${item.name}`);
      decBtn.textContent = '-';

      const qtyText = document.createElement('strong');
      qtyText.textContent = String(item.qty);

      const incBtn = document.createElement('button');
      incBtn.type = 'button';
      incBtn.className = 'qty-btn';
      incBtn.dataset.delta = '1';
      incBtn.dataset.itemId = String(item.id);
      incBtn.setAttribute('aria-label', `Increase quantity of ${item.name}`);
      incBtn.textContent = '+';

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'del-btn';
      removeBtn.dataset.removeId = String(item.id);
      removeBtn.setAttribute('aria-label', `Remove ${item.name} from cart`);
      removeBtn.textContent = '✕';

      controls.append(decBtn, qtyText, incBtn, removeBtn);
      li.append(info, controls);
      cartListEl.appendChild(li);
    });

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartCountEl.textContent = String(totalItems);
    cartTotalEl.textContent = `${totalPrice.toLocaleString()}원`;
  }

  productListEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-add-id]');
    if (!btn) return;

    const id = Number(btn.dataset.addId);
    const product = catalog.find((item) => item.id === id);
    if (!product) return;

    cart = cart.some((item) => item.id === id)
      ? cart.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
      : [...cart, { id: product.id, name: product.name, price: product.price, qty: 1 }];

    saveCart(cart);
    renderCart();
  });

  cartListEl.addEventListener('click', (event) => {
    const removeBtn = event.target.closest('[data-remove-id]');
    if (removeBtn) {
      const removeId = Number(removeBtn.dataset.removeId);
      cart = cart.filter((item) => item.id !== removeId);
      saveCart(cart);
      renderCart();
      return;
    }

    const qtyBtn = event.target.closest('[data-delta]');
    if (qtyBtn) {
      const id = Number(qtyBtn.dataset.itemId);
      const delta = Number(qtyBtn.dataset.delta);
      cart = cart
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0);
      saveCart(cart);
      renderCart();
    }
  });

  renderCatalog();
  renderCart();
})();

/* ==========================================================================
   MODULE 7: CONTACT FORM & REAL-TIME STUDENT REGISTRATION VALIDATION
   ========================================================================== */
(() => {
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Direct Contact Form
  const contactForm = document.querySelector('#contact-form');
  const contactFeedback = document.querySelector('#contact-feedback');
  const contactName = document.querySelector('#contact-name');
  const contactEmail = document.querySelector('#contact-email');
  const contactSubject = document.querySelector('#contact-subject');
  const contactMessage = document.querySelector('#contact-message');

  if (contactForm && contactFeedback && contactName && contactEmail && contactSubject && contactMessage) {
    const contactInputs = [contactName, contactEmail, contactSubject, contactMessage];

    function validateContactFields() {
      const nameVal = contactName.value.trim();
      if (!nameVal) {
        contactName.setCustomValidity('Full name is required.');
      } else if (nameVal.length < 2) {
        contactName.setCustomValidity('Full name must be at least 2 characters.');
      } else {
        contactName.setCustomValidity('');
      }

      const emailVal = contactEmail.value.trim();
      if (!emailVal) {
        contactEmail.setCustomValidity('Email address is required.');
      } else if (!EMAIL_REGEX.test(emailVal)) {
        contactEmail.setCustomValidity('Enter a valid email address (e.g. name@gachon.ac.kr).');
      } else {
        contactEmail.setCustomValidity('');
      }

      const subjectVal = contactSubject.value.trim();
      if (!subjectVal) {
        contactSubject.setCustomValidity('Subject is required.');
      } else if (subjectVal.length < 3) {
        contactSubject.setCustomValidity('Subject must be at least 3 characters.');
      } else {
        contactSubject.setCustomValidity('');
      }

      const messageVal = contactMessage.value.trim();
      if (!messageVal) {
        contactMessage.setCustomValidity('Message is required.');
      } else if (messageVal.length < 10) {
        contactMessage.setCustomValidity('Message must be at least 10 characters.');
      } else {
        contactMessage.setCustomValidity('');
      }
    }

    contactInputs.forEach((input) => {
      input.addEventListener('input', () => {
        input.setCustomValidity('');
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      validateContactFields();
      contactForm.classList.add('was-validated');

      if (!contactForm.checkValidity()) {
        contactFeedback.classList.add('is-error');
        contactFeedback.textContent = 'Please complete all required fields with valid formats.';
        contactForm.reportValidity();
        return;
      }

      contactFeedback.classList.remove('is-error');
      contactFeedback.textContent = '✓ Message validated and ready to send.';
      contactForm.reset();
      contactInputs.forEach((input) => input.setCustomValidity(''));
      contactForm.classList.remove('was-validated');
    });
  }

  // Student Portal Registration Form (Real-time Validation + Polite ARIA Feedback)
  const regForm = document.querySelector('#portal-reg-form');
  const submitBtn = document.querySelector('#reg-submit-btn');
  const successBox = document.querySelector('#reg-success-box');
  const successText = document.querySelector('#reg-success-text');

  if (!regForm || !submitBtn || !successBox || !successText) return;

  const fields = {
    name: {
      input: document.querySelector('#reg-name'),
      error: document.querySelector('#reg-err-name'),
      touched: false,
      getError(value) {
        const trimmed = value.trim();
        if (!trimmed) return 'Full name is required.';
        if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
        return '';
      }
    },
    sid: {
      input: document.querySelector('#reg-sid'),
      error: document.querySelector('#reg-err-sid'),
      touched: false,
      getError(value) {
        if (!value.trim()) return 'Student ID is required.';
        if (!/^\d{9}$/.test(value)) return 'Enter exactly 9 numeric digits (e.g. 202637542).';
        return '';
      }
    },
    email: {
      input: document.querySelector('#reg-email'),
      error: document.querySelector('#reg-err-email'),
      touched: false,
      getError(value) {
        const trimmed = value.trim();
        if (!trimmed) return 'Email address is required.';
        if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address (e.g. edward@gachon.ac.kr).';
        return '';
      }
    },
    pw: {
      input: document.querySelector('#reg-pw'),
      error: document.querySelector('#reg-err-pw'),
      touched: false,
      getError(value) {
        const trimmed = value.trim();
        if (!trimmed) return 'Password is required.';
        if (trimmed.length < 8) return 'Password must be at least 8 non-space characters.';
        return '';
      }
    },
    pw2: {
      input: document.querySelector('#reg-pw2'),
      error: document.querySelector('#reg-err-pw2'),
      touched: false,
      getError(value) {
        if (!value.trim()) return 'Please confirm your password.';
        if (value !== fields.pw.input.value) return 'Passwords do not match.';
        return '';
      }
    }
  };

  function validateField(key, forceShowError = false) {
    const field = fields[key];
    const errorMessage = field.getError(field.input.value);
    field.input.setCustomValidity(errorMessage);

    if (!errorMessage) {
      field.input.setAttribute('aria-invalid', 'false');
      field.error.textContent = '';
      return true;
    }

    if (forceShowError || field.touched) {
      field.input.setAttribute('aria-invalid', 'true');
      field.error.textContent = errorMessage;
    } else {
      field.input.removeAttribute('aria-invalid');
      field.error.textContent = '';
    }

    return false;
  }

  function syncSubmitState() {
    submitBtn.disabled = !regForm.checkValidity();
  }

  Object.keys(fields).forEach((key) => {
    const field = fields[key];

    field.input.addEventListener('input', () => {
      successBox.hidden = true;
      validateField(key, false);

      if (key === 'pw' && fields.pw2.input.value.length > 0) {
        fields.pw2.touched = true;
        validateField('pw2', true);
      }

      syncSubmitState();
    });

    field.input.addEventListener('blur', () => {
      field.touched = true;
      validateField(key, true);
      syncSubmitState();
    });
  });

  regForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const allValid = Object.keys(fields)
      .map((key) => {
        fields[key].touched = true;
        return validateField(key, true);
      })
      .every(Boolean);

    if (allValid) {
      successText.textContent = `Registered ${fields.name.input.value.trim()} (${fields.sid.input.value.trim()}) with ${fields.email.input.value.trim()}.`;
      successBox.hidden = false;

      regForm.reset();
      Object.values(fields).forEach((field) => {
        field.touched = false;
        field.input.removeAttribute('aria-invalid');
        field.input.setCustomValidity('');
        field.error.textContent = '';
      });
      submitBtn.disabled = true;
    } else {
      successBox.hidden = true;
    }
  });
})();