const studyPulseResources = [
  {
    id: 1,
    type: "tasks",
    tag: "Study Task",
    title: "Review Course Notes & Subject Checklist",
    description: "Check weekly coursework, lab exercises, and exam coverage before deadline.",
    done: false
  },
  {
    id: 2,
    type: "tasks",
    tag: "Study Task",
    title: "Complete SAD Final Requirements & Screenshots",
    description: "Verify branch/commit history, GitHub Actions pass, Vercel Ready state, and 1-page PDF.",
    done: true
  },
  {
    id: 3,
    type: "documentation",
    tag: "Student Resource",
    title: "Study Guide — Version Control & Branching",
    description: "Reference notes for organizing code changes across branches, pull requests, and releases."
  },
  {
    id: 4,
    type: "documentation",
    tag: "Student Resource",
    title: "Information Hub — CI/CD & Web Hosting",
    description: "Summary of automated checks and live web deployment for student project documentation."
  },
  {
    id: 5,
    type: "documentation",
    tag: "Student Resource",
    title: "Reviewer & Reference Index",
    description: "Quick access guide to study materials, project checklists, and submission reminders."
  }
];

let currentCategory = "all";
let isPanelVisible = false;

function buildResourceBox() {
  let box = document.getElementById("studypulse-student-resources");
  if (!box) {
    box = document.createElement("section");
    box.id = "studypulse-student-resources";
    box.style.cssText =
      "max-width:960px;margin:24px auto;padding:18px;background:#111115;border:1px solid #ec4899;border-radius:14px;color:#ffffff;";
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
        <div>
          <div style="font-size:12px;letter-spacing:0.08em;color:#f472b6;text-transform:uppercase;font-weight:700;">Student Resource & Information Hub</div>
          <h3 id="sp-box-title" style="margin:2px 0 0;color:#ffffff;font-size:18px;">All Student Resources</h3>
        </div>
        <button id="sp-box-toggle" type="button" style="background:#ec4899;color:#09090b;border:none;padding:6px 12px;border-radius:8px;font-weight:700;cursor:pointer;">
          Hide
        </button>
      </div>
      <div id="sp-box-items"></div>
    `;
    document.body.appendChild(box);

    document.getElementById("sp-box-toggle").addEventListener("click", () => {
      isPanelVisible = !isPanelVisible;
      syncBoxState();
    });
  }

  return {
    box,
    titleEl: document.getElementById("sp-box-title"),
    itemsEl: document.getElementById("sp-box-items"),
    toggleEl: document.getElementById("sp-box-toggle")
  };
}

function syncBoxState() {
  const { box, titleEl, toggleEl } = buildResourceBox();
  box.style.display = isPanelVisible ? "block" : "none";
  toggleEl.textContent = isPanelVisible ? "Hide" : "Show";

  if (currentCategory === "tasks") {
    titleEl.textContent = "Student Checklist & Study Tasks";
  } else if (currentCategory === "documentation") {
    titleEl.textContent = "Student Resource Documentation";
  } else {
    titleEl.textContent = "All Student Resources & Tasks";
  }
}

function renderResourceItems() {
  const { itemsEl } = buildResourceBox();
  const filteredItems =
    currentCategory === "all"
      ? studyPulseResources
      : studyPulseResources.filter((entry) => entry.type === currentCategory);

  itemsEl.innerHTML = filteredItems
    .map((entry) => {
      const hasCheckbox = entry.type === "tasks";
      return `
        <div style="background:#18181b;border:1px solid #3f3f46;border-left:4px solid #ec4899;border-radius:10px;padding:12px 14px;margin-bottom:10px;">
          <div style="display:flex;align-items:flex-start;gap:10px;">
            ${
              hasCheckbox
                ? <input type="checkbox" class="sp-check" data-id="${entry.id}" ${entry.done ? "checked" : ""} style="margin-top:4px;accent-color:#ec4899;cursor:pointer;" />
                : <span style="color:#f472b6;font-weight:700;font-size:12px;margin-top:2px;">INFO</span>
            }
            <div style="flex:1;">
              <div style="font-size:11px;text-transform:uppercase;color:#f9a8d4;font-weight:700;">${entry.tag}</div>
              <div style="font-weight:700;color:#ffffff;margin-top:2px;${hasCheckbox && entry.done ? "text-decoration:line-through;opacity:0.7;" : ""}">
                ${entry.title}
              </div>
              <div style="font-size:13px;color:#d4d4d8;margin-top:4px;">${entry.description}</div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  itemsEl.querySelectorAll(".sp-check").forEach((input) => {
    input.addEventListener("change", (ev) => {
      const id = Number(ev.target.dataset.id);
      const item = studyPulseResources.find((row) => row.id === id);
      if (item) {
        item.done = ev.target.checked;
        renderResourceItems();
      }
    });
  });

  syncBoxState();
}

function openCategory(category) {
  currentCategory = category;
  isPanelVisible = true;
  renderResourceItems();
  document.getElementById("studypulse-student-resources")?.scrollIntoView({ behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("button, a, [role='button'], [role='tab']").forEach((el) => {
    const label = (el.textContent || "").trim().toLowerCase();

    if (label.includes("open task checklist")) {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openCategory("tasks");
      });
    } else if (label.includes("view documentation")) {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openCategory("documentation");
      });
    } else if (label === "all") {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openCategory("all");
      });
    } else if (label === "tasks" || label === "task") {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openCategory("tasks");
      });
    } else if (label === "documentation" || label === "docs" || label === "doc") {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openCategory("documentation");
      });
    }
  });

  renderResourceItems();
});
