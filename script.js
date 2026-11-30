/**
 * Interactive Script for Md Arman's Portfolio
 * Features:
 * - Ambient mouse spotlight tracking
 * - Theme switcher (Dark / Light) with persistence
 * - Interactive filtering & search for 10 S&AI pull requests
 * - Clipboard copy feedback with Toast
 * - Interactive terminal verification simulation
 * - Active navbar scrollspy
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMouseGlow();
  initPrFilters();
  initMobileNav();
  initScrollSpy();
});

/* ==========================================================================
   1. Theme Management (Dark / Light)
   ========================================================================== */
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  
  // Read saved preference or default to dark
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = html.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
    });
  }
}

/* ==========================================================================
   2. Ambient Mouse Spotlight Effect
   ========================================================================== */
function initMouseGlow() {
  const glow = document.getElementById('ambientGlow');
  if (!glow) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight * 0.3;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    document.documentElement.style.setProperty('--mouse-x', `${mouseX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${mouseY}px`);
  });
}

/* ==========================================================================
   3. Pull Request Filter & Search Engine
   ========================================================================== */
function initPrFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('prSearch');
  const prCards = document.querySelectorAll('.pr-card');

  let currentCategory = 'all';
  let searchQuery = '';

  function applyFilters() {
    prCards.forEach(card => {
      const category = card.getAttribute('data-category') || '';
      const taskId = card.getAttribute('data-task') || '';
      const textContent = card.innerText.toLowerCase();

      const matchesCategory = (currentCategory === 'all') || category.includes(currentCategory);
      const matchesSearch = !searchQuery || 
        taskId.toLowerCase().includes(searchQuery) || 
        textContent.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-filter');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      applyFilters();
    });
  }
}

/* ==========================================================================
   4. Clipboard Copy & Toast Feedback
   ========================================================================== */
window.copyCommand = function(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;

  const text = el.innerText || el.textContent;
  navigator.clipboard.writeText(text).then(() => {
    showToast(`Copied to clipboard: "${text}"`);
  }).catch(() => {
    // Fallback
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast(`Copied to clipboard: "${text}"`);
  });
};

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

/* ==========================================================================
   5. Interactive Terminal Simulator
   ========================================================================== */
const SIMULATED_DATA = {
  'R11-T041': {
    cmd: 'python3 work/R11-T041/check.py',
    logs: [
      '[+] Initializing isolated temp fixture repo at /var/folders/.../T/tmp41_repo',
      '[+] Simulating git stash push -u -m "WIP: save notes and patch"',
      '[+] Executing: git stash list',
      '[+] Asserting stdout output format matches stash@{0}: WIP: save notes and patch',
      '[+] Asserting working tree cleanliness via git status --porcelain',
      '[+] Working tree clean: True. Commit refs intact: True.',
      '[OK] Task R11-T041 PASSED! Results written to work/R11-T041/results.json'
    ]
  },
  'R11-T042': {
    cmd: 'python3 work/R11-T042/check.py',
    logs: [
      '[+] Building branch divergence topology: base(B) -> topic(D) and base(B) -> main(C)',
      '[+] Executing: git merge-base topic main',
      '[+] Calculated Common Ancestor SHA: 4f18bc9a3e1102e',
      '[+] Asserting DAG ancestor ref equals commit B',
      '[+] Asserting zero mutations on topic HEAD and working directory',
      '[OK] Task R11-T042 PASSED! Ref immutability verified.'
    ]
  },
  'R11-T043': {
    cmd: 'python3 work/R11-T043/check.py',
    logs: [
      '[+] Setting up 2 sequential commits on branch feature',
      '[+] Executing non-interactive simulation of rebase -i HEAD~2 squash',
      '[+] Verifying ORIG_HEAD pointer created at pre-rebase tip',
      '[+] Testing recovery safeguard: git reset --hard ORIG_HEAD',
      '[+] Asserting reflog recovery restores both original commits cleanly',
      '[OK] Task R11-T043 PASSED! Reversible rebase safety verified.'
    ]
  },
  'R11-T048': {
    cmd: 'python3 work/R11-T048/check.py',
    logs: [
      '[+] Creating branch hierarchy: main -> feature-a -> feature-b',
      '[+] Executing: git rebase --onto main feature-a feature-b',
      '[+] Transplanting feature-b commits onto main tip',
      '[+] Asserting feature-a commits are omitted from feature-b history',
      '[+] Asserting commit tree checksums and working tree integrity',
      '[OK] Task R11-T048 PASSED! Rebase onto integration validated.'
    ]
  },
  'R11-T050': {
    cmd: 'python3 work/R11-T050/check.py',
    logs: [
      '[+] Creating commit history with 1 unique topic commit and 1 cherry-picked commit',
      '[+] Executing: git cherry -v master',
      '[+] Output analysis: "-" detected for patch-id match; "+" detected for unique commit',
      '[+] Asserting prediction-and-verification state machine accuracy',
      '[+] Asserting working tree unmodified and index clean',
      '[OK] Task R11-T050 PASSED! Prediction suite 100% successful.'
    ]
  }
};

window.runSimulatedCommand = function(taskId) {
  const terminalOutput = document.getElementById('terminalOutput');
  const task = SIMULATED_DATA[taskId];
  if (!terminalOutput || !task) return;

  // Clear and prepare execution
  terminalOutput.innerHTML = `
    <p class="term-line"><span class="term-prompt">arman@macbook:~/tips $</span> <span style="color:#f8fafc; font-weight:600;">${task.cmd}</span></p>
    <p class="term-line" style="color:#64748b;">[Running verification harness in isolated sandbox...]</p>
  `;

  let delay = 300;
  task.logs.forEach((line, index) => {
    setTimeout(() => {
      const isOk = line.includes('[OK]');
      const color = isOk ? '#34d399' : (line.includes('[+]') ? '#94a3b8' : '#f8fafc');
      const p = document.createElement('p');
      p.className = 'term-line';
      p.style.color = color;
      p.style.fontWeight = isOk ? '700' : '400';
      p.textContent = line;
      terminalOutput.appendChild(p);
      terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }, delay);
    delay += 250;
  });
};

/* ==========================================================================
   6. Mobile Menu & ScrollSpy
   ========================================================================== */
function initMobileNav() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section, header');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}
