const cursorGlow = document.getElementById('cursorGlow');

document.addEventListener('mousemove', (e) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = ${e.clientX}px;
  cursorGlow.style.top = ${e.clientY}px;
});

const navTabs = document.querySelectorAll('.nav-tab');
const homeSection = document.getElementById('section-home');
const tasksSection = document.getElementById('section-tasks');
const notesSection = document.getElementById('section-notes');

function switchView(view) {
  navTabs.forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.view === view);
  });

  homeSection.classList.toggle('hidden', !(view === 'home' || view === 'all'));
  tasksSection.classList.toggle('hidden', !(view === 'tasks' || view === 'all'));
  notesSection.classList.toggle('hidden', !(view === 'notes' || view === 'all'));
}

navTabs.forEach((tab) => {
  tab.addEventListener('click', () => switchView(tab.dataset.view));
});

const STORAGE_KEY = 'studypulse_tasks_v1';
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const filterButtons = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (Array.isArray(saved)) return saved;
  } catch {}
  return [
    { id: 1, text: 'Confirm 3 branches exist (dev/jJie57, develop, main)', done: false },
    { id: 2, text: 'Verify GitHub Actions CI passes on PR to develop', done: false },
    { id: 3, text: 'Check Vercel deployment on main and test live URL', done: false }
  ];
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  const tasks = loadTasks();
  const filtered = tasks.filter((t) => {
    if (currentFilter === 'active') return !t.done;
    if (currentFilter === 'done') return t.done;
    return true;
  });

  taskList.innerHTML = '';
  if (filtered.length === 0) {
    taskList.innerHTML = '<li class="task-item"><span>No tasks in this view.</span></li>';
    return;
  }

  filtered.forEach((task) => {
    const li = document.createElement('li');
    li.className = task-item glow-box ${task.done ? 'done' : ''};
    li.innerHTML = <span>${escapeHtml(task.text)}</span><small>${task.done ? 'Completed' : 'Pending'}</small>;
    li.addEventListener('click', () => {
      const updated = loadTasks().map((item) =>
        item.id === task.id ? { ...item, done: !item.done } : item
      );
      saveTasks(updated);
      renderTasks();
    });
    taskList.appendChild(li);
  });
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  const tasks = loadTasks();
  tasks.unshift({ id: Date.now(), text, done: false });
  saveTasks(tasks);
  taskInput.value = '';
  renderTasks();
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

const slides = [
  {
    title: '1. Push to Personal Dev Branch',
    content: 'Commit clean HTML, CSS, and JavaScript updates to dev/jJie57 and open a Pull Request into develop.'
  },
  {
    title: '2. Validate via CI Checks',
    content: 'Let GitHub Actions run checks on the Pull Request targeting develop before merging.'
  },
  {
    title: '3. Promote to Main & Verify Live URL',
    content: 'Merge develop into main to trigger Vercel production deployment, then inspect the live page.'
  }
];

let currentSlide = 0;
const modal = document.getElementById('slideshowModal');
const slideCounter = document.getElementById('slideCounter');
const slideTitle = document.getElementById('slideTitle');
const slideContent = document.getElementById('slideContent');

function renderSlide() {
  const slide = slides[currentSlide];
  slideCounter.textContent = Step ${currentSlide + 1} of ${slides.length};
  slideTitle.textContent = slide.title;
  slideContent.textContent = slide.content;
}

document.getElementById('openSlideshowBtn').addEventListener('click', () => {
  currentSlide = 0;
  renderSlide();
  modal.classList.remove('hidden');
});

document.getElementById('closeSlideshowBtn').addEventListener('click', () => {
  modal.classList.add('hidden');
});

document.getElementById('prevSlideBtn').addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  renderSlide();
});

document.getElementById('nextSlideBtn').addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % slides.length;
  renderSlide();
});
renderTasks();
switchView('home');

//StudyPulse branch workflow check