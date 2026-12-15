const chapelTasksData = [
  {
    id: "task-1",
    badge: "Chapel Task #1",
    pointText: "POINTED TASK #1 • CHAPEL PRAYER & PRAISE PRACTICE",
    title: "Chapel Youth Mass / Prayer & Praise Practice",
    detail: "Saturday 3:00 PM at the Chapel — finalize songs, sound & mic check, altar/chapel prep, and youth attendance.",
    done: false
  },
  {
    id: "task-2",
    badge: "Chapel Task #2",
    pointText: "POINTED TASK #2 • YOUTH FELLOWSHIP & SNACKS",
    title: "Chapel Youth Fellowship & Parish Snack Drive",
    detail: "Assign youth servers and hospitality volunteers, prepare chapel seating, and organize fellowship snacks.",
    done: true
  },
  {
    id: "task-3",
    badge: "Chapel Task #3",
    pointText: "POINTED TASK #3 • CHURCH ANNOUNCEMENTS",
    title: "Post Weekly Chapel Schedule & Youth Reminders",
    detail: "Share Sunday/Saturday chapel schedules, practice reminders, and youth ministry assignments with members.",
    done: false
  }
];

const chapelDocsData = [
  {
    id: "doc-1",
    badge: "Church Doc #1",
    pointText: "POINTED DOC #1 • CHAPEL YOUTH MISSION & SCHEDULE",
    title: "Chapel Youth Organization — Faith, Service & Gathering Schedule",
    detail: "Grounding young people in faith, prayer, and service to the church and local community through weekly gatherings and fellowship."
  },
  {
    id: "doc-2",
    badge: "Church Doc #2",
    pointText: "POINTED DOC #2 • CHAPEL & EVENT CONDUCT GUIDE",
    title: "Chapel Reverence & Youth Activity Participation Guide",
    detail: "Maintain reverence inside the chapel, arrive early for liturgical or event duties, wear modest/proper attire, and help tidy up after."
  },
  {
    id: "doc-3",
    badge: "Church Doc #3",
    pointText: "POINTED DOC #3 • YOUTH MINISTRY COMMITTEES",
    title: "Liturgy & Music, Hospitality & Outreach Committees",
    detail: "Youth teams serving the church through praise/liturgy support, welcoming and snacks, and community outreach initiatives."
  }
];

let chapelAppState = {
  view: "home",
  pointedId: "task-1"
};

function getVisibleEntries() {
  if (chapelAppState.view === "tasks") {
    return chapelTasksData.map((item) => ({ ...item, kind: "task" }));
  }
  if (chapelAppState.view === "notes") {
    return chapelDocsData.map((item) => ({ ...item, kind: "doc" }));
  }
  if (chapelAppState.view === "all") {
    return [
      ...chapelTasksData.map((item) => ({ ...item, kind: "task" })),
      ...chapelDocsData.map((item) => ({ ...item, kind: "doc" }))
    ];
  }
  return [];
}

function syncTopNavActive() {
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    const tabView = tab.getAttribute("data-view");
    const isActive = tabView === chapelAppState.view;
    tab.classList.toggle("active", isActive);
    tab.style.outline = isActive ? "2px solid #f472b6" : "none";
  });
}

function renderChapelView() {
  const homeSection = document.getElementById("section-home");
  const dynamicSection = document.getElementById("chapel-section-view");
  const titleEl = document.getElementById("chapel-section-title");
  const pointerTagEl = document.getElementById("chapel-pointer-tag");
  const contentEl = document.getElementById("chapel-section-content");

  syncTopNavActive();

  if (!homeSection || !dynamicSection) return;

  if (chapelAppState.view === "home") {
    homeSection.style.display = "block";
    dynamicSection.style.display = "none";
    return;
  }

  homeSection.style.display = "none";
  dynamicSection.style.display = "block";

  const entries = getVisibleEntries();
  if (!entries.some((entry) => entry.id === chapelAppState.pointedId) && entries.length > 0) {
    chapelAppState.pointedId = entries[0].id;
  }

  const pointedEntry = entries.find((entry) => entry.id === chapelAppState.pointedId) || entries[0];

  if (titleEl) {
    if (chapelAppState.view === "tasks") {
      titleEl.textContent = "Tasks — Chapel Youth Checklist";
    } else if (chapelAppState.view === "notes") {
      titleEl.textContent = "Documentation — Chapel Youth Info & Guidelines";
    } else {
      titleEl.textContent = "All — Chapel Youth Checklist & Documentation";
    }
  }

  if (pointerTagEl && pointedEntry) {
    pointerTagEl.textContent = ➤ POINTED ITEM: ${pointedEntry.title.toUpperCase()};
  }

  if (!contentEl) return;

  contentEl.innerHTML = entries
    .map((entry) => {
      const isTask = entry.kind === "task";
      const isPointed = entry.id === chapelAppState.pointedId;
      return `
        <div
          class="chapel-entry-card"
          data-entry-id="${entry.id}"
          style="background:${isPointed ? "#2b1323" : "#1b1319"};border:${isPointed ? "2px solid #f472b6" : "1px solid #4a253a"};border-left:6px solid ${isPointed ? "#fbcfe8" : "#ec4899"};border-radius:10px;padding:13px 15px;margin-bottom:10px;cursor:pointer;box-shadow:${isPointed ? "0 0 0 2px rgba(244,114,182,0.35)" : "none"};"
        >
          <div style="display:flex;align-items:flex-start;gap:10px;">
            ${
              isTask
                ? <input type="checkbox" class="chapel-task-checkbox" data-task-id="${entry.id}" ${entry.done ? "checked" : ""} style="margin-top:4px;width:17px;height:17px;accent-color:#ec4899;cursor:pointer;" />
                : <span style="background:#ec4899;color:#111111;font-weight:800;font-size:11px;padding:2px 7px;border-radius:5px;margin-top:2px;">DOC</span>
            }
            <div style="flex:1;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span style="font-size:11px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#f9a8d4;">${entry.badge}</span>
                ${
                  isPointed
                    ? <span style="background:#f472b6;color:#111111;font-size:10px;font-weight:800;letter-spacing:0.05em;padding:2px 8px;border-radius:999px;">➤ ${entry.pointText}</span>
                    : <span style="color:#a1a1aa;font-size:11px;">(Click to point)</span>
                }
              </div>
              <div style="font-size:15px;font-weight:700;color:#ffffff;margin-top:4px;${isTask && entry.done ? "text-decoration:line-through;opacity:0.65;" : ""}">${entry.title}</div>
              <div style="font-size:13px;color:#e4e4e7;margin-top:4px;line-height:1.45;">${entry.detail}</div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  contentEl.querySelectorAll(".chapel-entry-card").forEach((card) => {
    card.addEventListener("click", (ev) => {
      if (ev.target.closest(".chapel-task-checkbox")) return;
      const entryId = card.getAttribute("data-entry-id");
      if (entryId) {
        chapelAppState.pointedId = entryId;
        renderChapelView();
      }
    });
  });

  contentEl.querySelectorAll(".chapel-task-checkbox").forEach((box) => {
    box.addEventListener("change", (ev) => {
      ev.stopPropagation();
      const taskId = ev.target.getAttribute("data-task-id");
      chapelAppState.pointedId = taskId;
      const foundTask = chapelTasksData.find((t) => t.id === taskId);
      if (foundTask) {
        foundTask.done = ev.target.checked;
        renderChapelView();
      }
    });
  });
}

function switchChapelView(nextView) {
  if (nextView === "tasks") {
    chapelAppState.view = "tasks";
    chapelAppState.pointedId = "task-1";
  } else if (nextView === "documentation" || nextView === "notes") {
    chapelAppState.view = "notes";
    chapelAppState.pointedId = "doc-1";
  } else if (nextView === "all") {
    chapelAppState.view = "all";
    chapelAppState.pointedId = "task-1";
  } else {
    chapelAppState.view = "home";
  }

  renderChapelView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.switchChapelView = switchChapelView;
window.activateChapelSection = switchChapelView;

function bindAllChapelButtons() {
  document.addEventListener(
    "click",
    (event) => {
      const btn = event.target.closest("button, a, [role='button'], [role='tab']");
      if (!btn) return;

      if (btn.id === "backToOverviewBtn") {
        event.preventDefault();
        switchChapelView("home");
        return;
      }

      if (btn.closest("#chapel-section-view")) return;

      const dataView = (btn.getAttribute("data-view") || "").trim().toLowerCase();
      const text = (btn.textContent || "").trim().toLowerCase().replace(/\s+/g, " ");

      if (dataView === "home" || text === "overview") {
        event.preventDefault();
        switchChapelView("home");
      } else if (dataView === "tasks" || text === "tasks" || text === "task" || text.includes("open task checklist")) {
        event.preventDefault();
        switchChapelView("tasks");
      } else if (dataView === "notes" || dataView === "documentation" || text === "documentation" || text === "docs") {
        event.preventDefault();
        switchChapelView("notes");
      } else if (dataView === "all" || text === "all") {
        event.preventDefault();
        switchChapelView("all");
      }
    },
    true
  );
}

function initChapelApp() {
  bindAllChapelButtons();
  renderChapelView();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initChapelApp);
} else {
  initChapelApp();
}
