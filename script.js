const chapelYouthItems = [
  {
    id: 1,
    category: "tasks",
    badge: "Youth Event Prep",
    title: "Chapel Youth Assembly & Praise Practice",
    detail: "Saturday 3:00 PM at the Chapel Hall — confirm song lineup, sound check, and youth attendance checklist.",
    done: false
  },
  {
    id: 2,
    category: "tasks",
    badge: "Community Outreach",
    title: "Barangay Youth Fellowship & Snack Coordination",
    detail: "Finalize volunteers, venue setup, and program flow for the upcoming chapel youth gathering.",
    done: true
  },
  {
    id: 3,
    category: "tasks",
    badge: "Media & Announcements",
    title: "Post Chapel Youth Schedule & Event Reminders",
    detail: "Publish weekly meeting times, team assignments, and activity updates for youth members.",
    done: false
  },
  {
    id: 4,
    category: "documentation",
    badge: "Organization Info",
    title: "Chapel Youth Organization — Mission & Gathering Schedule",
    detail: "Uniting young people in faith, service, and fellowship through weekly meetings, prayer circles, and community events."
  },
  {
    id: 5,
    category: "documentation",
    badge: "Event Guidelines",
    title: "Youth Activity & Event Participation Guide",
    detail: "Arrive 15 minutes before program start, wear respectful attire, assist in cleanup, and coordinate with youth officers."
  },
  {
    id: 6,
    category: "documentation",
    badge: "Ministry Committees",
    title: "Worship, Outreach & Youth Secretariat Roles",
    detail: "Organized teams handling liturgy/music, community service, event logistics, and member announcements."
  }
];

let chapelState = {
  filter: "all",
  visible: true
};

function getChapelContainer() {
  let panel = document.getElementById("chapel-youth-hub");
  if (!panel) {
    panel = document.createElement("section");
    panel.id = "chapel-youth-hub";
    panel.style.cssText = [
      "max-width:980px",
      "margin:24px auto 40px",
      "padding:20px",
      "background:#120d12",
      "border:1px solid #ec4899",
      "border-radius:14px",
      "color:#ffffff",
      "box-shadow:0 10px 30px rgba(0,0,0,0.45)",
      "position:relative",
      "z-index:20"
    ].join(";");

    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;border-bottom:1px solid #3b1d2e;padding-bottom:12px;">
        <div>
          <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#f472b6;font-weight:700;">
            Chapel Youth Organization • Events & Information
          </div>
          <h2 id="chapel-hub-heading" style="margin:4px 0 0;font-size:20px;color:#ffffff;">
            All Chapel Youth Activities & Info
          </h2>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" data-chapel-filter="all" style="background:#ec4899;color:#111111;border:none;padding:6px 12px;border-radius:8px;font-weight:700;cursor:pointer;">All</button>
          <button type="button" data-chapel-filter="tasks" style="background:#271722;color:#f9a8d4;border:1px solid #ec4899;padding:6px 12px;border-radius:8px;font-weight:700;cursor:pointer;">Tasks</button>
          <button type="button" data-chapel-filter="documentation" style="background:#271722;color:#f9a8d4;border:1px solid #ec4899;padding:6px 12px;border-radius:8px;font-weight:700;cursor:pointer;">Documentation</button>
          <button type="button" id="chapel-hub-toggle" style="background:#18181b;color:#ffffff;border:1px solid #71717a;padding:6px 12px;border-radius:8px;font-weight:600;cursor:pointer;">Hide</button>
        </div>
      </div>
      <div id="chapel-hub-list"></div>
    `;

    document.body.appendChild(panel);

    panel.querySelectorAll("[data-chapel-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        chapelState.filter = btn.getAttribute("data-chapel-filter") || "all";
        chapelState.visible = true;
        renderChapelHub();
      });
    });

    panel.querySelector("#chapel-hub-toggle").addEventListener("click", () => {
      chapelState.visible = !chapelState.visible;
      renderChapelHub();
    });
  }
  return panel;
}

function renderChapelHub() {
  const panel = getChapelContainer();
  const heading = panel.querySelector("#chapel-hub-heading");
  const list = panel.querySelector("#chapel-hub-list");
  const toggleBtn = panel.querySelector("#chapel-hub-toggle");

  panel.style.display = chapelState.visible ? "block" : "none";
  if (toggleBtn) {
    toggleBtn.textContent = chapelState.visible ? "Hide" : "Show";
  }

  if (heading) {
    if (chapelState.filter === "tasks") {
      heading.textContent = "Chapel Youth Event & Activity Checklist";
    } else if (chapelState.filter === "documentation") {
      heading.textContent = "Chapel Youth Organization Info & Guidelines";
    } else {
      heading.textContent = "All Chapel Youth Activities & Info";
    }
  }

  const items =
    chapelState.filter === "all"
      ? chapelYouthItems
      : chapelYouthItems.filter((item) => item.category === chapelState.filter);

  if (!list) return;

  list.innerHTML = items
    .map((item) => {
      const isTask = item.category === "tasks";
      return `
        <div style="background:#1b1319;border:1px solid #4a253a;border-left:4px solid #ec4899;border-radius:10px;padding:12px 14px;margin-bottom:10px;">
          <div style="display:flex;align-items:flex-start;gap:10px;">
            ${
              isTask
                ? <input type="checkbox" class="chapel-check" data-id="${item.id}" ${item.done ? "checked" : ""} style="margin-top:4px;width:16px;height:16px;accent-color:#ec4899;cursor:pointer;" />
                : <span style="background:#ec4899;color:#111111;font-weight:800;font-size:11px;padding:2px 6px;border-radius:5px;margin-top:2px;">INFO</span>
            }
            <div style="flex:1;">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#f9a8d4;">${item.badge}</div>
              <div style="font-size:15px;font-weight:700;color:#ffffff;margin-top:2px;${isTask && item.done ? "text-decoration:line-through;opacity:0.65;" : ""}">${item.title}</div>
              <div style="font-size:13px;color:#e4e4e7;margin-top:4px;line-height:1.45;">${item.detail}</div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  list.querySelectorAll(".chapel-check").forEach((checkbox) => {
    checkbox.addEventListener("change", (ev) => {
      const id = Number(ev.target.getAttribute("data-id"));
      const target = chapelYouthItems.find((entry) => entry.id === id);
      if (target) {
        target.done = ev.target.checked;
        renderChapelHub();
      }
    });
  });
}

function activateChapelSection(nextFilter) {
  chapelState.filter = nextFilter;
  chapelState.visible = true;
  renderChapelHub();
  const panel = document.getElementById("chapel-youth-hub");
  if (panel) {
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function bindChapelControls() {
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target.closest("button, a, [role='button'], [role='tab']");
      if (!target) return;
      if (target.closest("#chapel-youth-hub")) return;

      const label = (target.textContent || "").trim().toLowerCase().replace(/\s+/g, " ");

      if (label.includes("open task checklist") || label.includes("checklist")) {
        event.preventDefault();
        activateChapelSection("tasks");
      } else if (label.includes("view documentation") || label === "documentation" || label === "docs") {
        event.preventDefault();
        activateChapelSection("documentation");
      } else if (label === "tasks" || label === "task") {
        event.preventDefault();
        activateChapelSection("tasks");
      } else if (label === "all" || label === "overview") {
        event.preventDefault();
        activateChapelSection("all");
      }
    },
    true
  );
}

function initChapelYouthApp() {
  bindChapelControls();
  renderChapelHub();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initChapelYouthApp);
} else {
  initChapelYouthApp();
}
