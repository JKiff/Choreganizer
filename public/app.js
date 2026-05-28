const legacyStorageKey = "donewise.tasks";
console.log("app.js latest loaded");
const storageKey = "donewise.categories.v1";
const storageBackupKey = `${storageKey}.backup`;
const syncDeviceIdKey = "donewise.sync.deviceId";
const syncRevisionKey = "donewise.sync.revision";
const fallbackFirebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "choreganizer-2a962.firebaseapp.com",
  projectId: "choreganizer-2a962",
  appId: "1:910285426069:web:fff1918fa7403b5842ba9c"
};
const hostedFirebaseConfigUrl = "https://choreganizer-2a962.web.app/__/firebase/init.json";

const taskForms = [...document.querySelectorAll("[data-task-form]")];
const taskInputs = taskForms.map((taskForm) => taskForm.querySelector("input"));
const list = document.querySelector("#task-list");
const taskListWrap = document.querySelector("#task-list-wrap");
const taskTierProgress = document.querySelector("#task-tier-progress");
const pullRefresh = document.querySelector("#pull-refresh");
const taskCount = document.querySelector("#task-count");
const emptyStateTemplate = document.querySelector("#empty-state-template");
const categoryList = document.querySelector("#category-list");
const categoryForm = document.querySelector("#category-form");
const categoryInput = document.querySelector("#category-input");
const addCategoryButton = document.querySelector("#add-category");
const addCategoryMobileButton = document.querySelector("#add-category-mobile");
const categoryColorInput = document.querySelector("#category-color");
const categoryColorPicker = document.querySelector("#category-color-picker");
const categoryColorToggle = document.querySelector("#category-color-toggle");
const categoryColorMenu = document.querySelector("#category-color-menu");
const categoryTitleCluster = document.querySelector(".category-title-cluster");
const activeCategoryTitle = document.querySelector("#active-category-title");
const taskControlStrip = document.querySelector("#task-control-strip");
const titleMenuWrap = document.querySelector("#category-title-menu-wrap");
const titleMenuToggle = document.querySelector("#category-title-menu-toggle");
const titleMenu = document.querySelector("#category-title-menu");
const titleDeleteCategory = document.querySelector("#title-delete-category");
const showTaskControlMenuToggle = document.querySelector("#show-task-control-menu-toggle");
const showTaskDeleteToggle = document.querySelector("#show-task-delete-toggle");
const showTaskReorderToggle = document.querySelector("#show-task-reorder-toggle");
const showTaskCheckboxToggle = document.querySelector("#show-task-checkbox-toggle");
const timedCompletionToggle = document.querySelector("#timed-completion-toggle");
const timedCompletionSecondsInput = document.querySelector("#timed-completion-seconds");
const autoCollapseReorderToggle = document.querySelector("#auto-collapse-reorder-toggle");
const timeFormatToggle = document.querySelector("#time-format-toggle");
const textWrapToggle = document.querySelector("#text-wrap-toggle");
const settingsToggle = document.querySelector("#settings-toggle");
const sidebarCollapse = document.querySelector("#sidebar-collapse");
const mobileSidebarCollapse = document.querySelector("#mobile-sidebar-collapse");
const sidebarTitle = document.querySelector(".sidebar-header h1");
const settingsMenu = document.querySelector("#settings-menu");
const settingsClose = document.querySelector("#settings-close");
const signInButton = document.querySelector("#signInBtn");
const signOutButton = document.querySelector("#signOutBtn");
const dueCategoryId = "__due__";
const presetCategoryColors = ["#42c8bd", "#f3b35b", "#8fb7ff", "#d98cff", "#ff7a62", "#86c99a"];
const categoryIconOptions = ["letter", "bag", "cart", "plane", "briefcase", "message"];
const pullRefreshThreshold = 72;
const pullRefreshMax = 96;
const taskNestHoverDelay = 520;
const taskDragScrollZone = 72;
const taskDragScrollMaxSpeed = 18;
const defaultTimedCompletionSeconds = 3;
const minTimedCompletionSeconds = 0;
const maxTimedCompletionSeconds = 30;
const fallbackIconSprite = `
<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">
  <symbol id="gear" viewBox="0 0 24 24">
    <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/>
    <path d="M19.4 15a1.8 1.8 0 0 0 .36 1.98l.04.04a2 2 0 0 1-2.83 2.83l-.04-.04a1.8 1.8 0 0 0-1.98-.36 1.8 1.8 0 0 0-1.1 1.65V21a2 2 0 0 1-4 0v-.06a1.8 1.8 0 0 0-1.1-1.65 1.8 1.8 0 0 0-1.98.36l-.04.04a2 2 0 0 1-2.83-2.83l.04-.04A1.8 1.8 0 0 0 4.6 15a1.8 1.8 0 0 0-1.65-1.1H3a2 2 0 0 1 0-4h.06A1.8 1.8 0 0 0 4.7 8.8a1.8 1.8 0 0 0-.36-1.98l-.04-.04a2 2 0 0 1 2.83-2.83l.04.04a1.8 1.8 0 0 0 1.98.36 1.8 1.8 0 0 0 1.1-1.65V3a2 2 0 0 1 4 0v.06a1.8 1.8 0 0 0 1.1 1.65 1.8 1.8 0 0 0 1.98-.36l.04-.04a2 2 0 0 1 2.83 2.83l-.04.04a1.8 1.8 0 0 0-.36 1.98 1.8 1.8 0 0 0 1.65 1.1H21a2 2 0 0 1 0 4h-.06A1.8 1.8 0 0 0 19.4 15Z"/>
  </symbol>
  <symbol id="chevron-left" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></symbol>
  <symbol id="chevron-down" viewBox="0 0 24 24"><path d="M5 9l7 6 7-6"/></symbol>
  <symbol id="person" viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M4 21a8 8 0 0 1 16 0"/></symbol>
  <symbol id="enter" viewBox="0 0 24 24"><path d="M6 6v7a3 3 0 0 0 3 3h9"/><path d="M15 12l4 4-4 4"/></symbol>
  <symbol id="plus" viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></symbol>
  <symbol id="trash" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v5"/><path d="M14 11v5"/></symbol>
  <symbol id="arrow-down" viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M6 13l6 6 6-6"/></symbol>
  <symbol id="clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></symbol>
  <symbol id="ellipsis" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></symbol>
  <symbol id="calendar" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M8 2v4"/><path d="M16 2v4"/><path d="M3 10h18"/></symbol>
  <symbol id="check" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></symbol>
  <symbol id="checkbox-checked" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12.5l3 3L16.5 9"/></symbol>
  <symbol id="checkbox-timer" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="12" cy="12" r="4"/><path d="M12 10v2.5l1.8 1.1"/></symbol>
  <symbol id="folder" viewBox="0 0 24 24"><path d="M3.5 10h6l2 2h9v7H3.5v-9Z"/><path d="M3.5 12h17"/><rect x="5" y="3.5" width="7" height="7" rx="1.6"/><path d="M6.8 7l1.6 1.5 2.5-3"/><path d="M15 4.5v4.8"/><path d="M13.2 7.6L15 9.4l1.8-1.8"/></symbol>
  <symbol id="eye" viewBox="0 0 24 24"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/></symbol>
  <symbol id="eye-closed" viewBox="0 0 24 24"><path d="M3 3l18 18"/><path d="M10.6 10.6a2.5 2.5 0 0 0 2.8 2.8"/><path d="M7.2 7.7C4.2 9.5 2.5 12 2.5 12s3.5 6 9.5 6c1.7 0 3.2-.48 4.45-1.16"/><path d="M19.6 14.6A14 14 0 0 0 21.5 12S18 6 12 6c-.78 0-1.52.1-2.2.27"/></symbol>
  <symbol id="arrow-up-down" viewBox="0 0 24 24"><path d="M12 4v16"/><path d="M8 8l4-4 4 4"/><path d="M8 16l4 4 4-4"/></symbol>
  <symbol id="x" viewBox="0 0 24 24"><path d="M6 6l12 12"/><path d="M18 6L6 18"/></symbol>
  <symbol id="copy" viewBox="0 0 24 24"><rect x="8" y="8" width="11" height="11" rx="2"/><rect x="5" y="5" width="11" height="11" rx="2" opacity="0.55"/></symbol>
  <symbol id="select-all" viewBox="0 0 24 24"><rect x="5" y="6" width="14" height="12" rx="2"/><path d="M8 9h8"/><path d="M8 12h8"/><path d="M8 15h5"/><path d="M4 4h3"/><path d="M17 4h3"/><path d="M4 20h3"/><path d="M17 20h3"/></symbol>
  <symbol id="tag" viewBox="0 0 24 24"><path d="M20 13l-7 7-9-9V4h7l9 9Z"/><circle cx="8.5" cy="8.5" r="1.5"/></symbol>
  <symbol id="bag" viewBox="0 0 24 24"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/></symbol>
  <symbol id="cart" viewBox="0 0 24 24"><path d="M4 5h2l2 10h9l2-7H7"/><circle cx="10" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/></symbol>
  <symbol id="plane" viewBox="0 0 24 24"><path d="M3 11l18-8-8 18-2-7-8-3Z"/><path d="M11 14l4-4"/></symbol>
  <symbol id="briefcase" viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="2"/><path d="M9 7V5h6v2"/><path d="M4 12h16"/></symbol>
  <symbol id="message" viewBox="0 0 24 24"><path d="M5 5h14v10H8l-3 4V5Z"/></symbol>
  <symbol id="choreganizer-logo" viewBox="0 0 32 42">
    <g fill="none" stroke="currentColor" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21.8 7.3C14.8 6.4 8 11.1 8 18.5S14.8 30.6 21.8 29.3"/>
      <path d="M21.8 7.3C14.8 6.4 8 11.1 8 18.5S14.8 30.6 21.8 29.3" transform="translate(32 10.5) scale(-1 1)"/>
    </g>
  </symbol>
</svg>
`;
const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];

function iconSvg(icon, className = "") {
  const classAttribute = className ? ` class="${className}"` : "";
  return `<svg${classAttribute} aria-hidden="true"><use href="#${icon}"></use></svg>`;
}

function createId() {
  const cryptoApi = globalThis.crypto;
  if (cryptoApi?.randomUUID) return cryptoApi.randomUUID();

  const randomValues = new Uint8Array(16);
  if (cryptoApi?.getRandomValues) {
    cryptoApi.getRandomValues(randomValues);
  } else {
    for (let index = 0; index < randomValues.length; index += 1) {
      randomValues[index] = Math.floor(Math.random() * 256);
    }
  }
  randomValues[6] = (randomValues[6] & 0x0f) | 0x40;
  randomValues[8] = (randomValues[8] & 0x3f) | 0x80;
  const hex = [...randomValues].map((value) => value.toString(16).padStart(2, "0"));
  return `${hex.slice(0, 4).join("")}-${hex.slice(4, 6).join("")}-${hex.slice(6, 8).join("")}-${hex.slice(8, 10).join("")}-${hex.slice(10).join("")}`;
}

function injectIconSprite() {
  if (document.querySelector("#choreganizer-icon-sprite")) return;

  const sprite = document.createElement("div");
  sprite.id = "choreganizer-icon-sprite";
  sprite.hidden = true;
  sprite.innerHTML = window.CHOREGANIZER_ICON_SPRITE || fallbackIconSprite;
  document.body.prepend(sprite);
}

let appState = loadState();
let pendingCategoryEditId = null;
let notesMeasureContext = null;
let inlineEditGeneration = 0;
let auth = null;
let provider = null;
let firebaseAuthApi = null;
let firestoreApi = null;
let firebaseApp = null;
let firestoreDb = null;
let currentUser = null;
let cloudSaveTimer = null;
let isApplyingCloudState = false;
let cloudUnsubscribe = null;
let lastSyncedRevision = readStoredSyncRevision();
let cloudRevision = lastSyncedRevision;
let hasPendingCloudSave = false;
const syncDeviceId = readOrCreateSyncDeviceId();
let pullStartY = null;
let pullDistance = 0;
let pullRefreshing = false;
let taskDragState = null;
let taskMoveFadeId = null;
let completionTimers = new Map();
let suppressNextTaskClick = false;
let suppressTaskClickTimer = null;
let notesBlurRenderTimer = null;
let lastPointerDownTarget = null;
let mobileCategoryExpanded = false;
let sidebarTitleResizeFrame = null;

injectIconSprite();
repairBlankStoredState();
render();
resizeSidebarTitle();
initAuth();

window.addEventListener("resize", () => {
  renderShell();
  scheduleResizeSidebarTitle();
  updateCategoryTitleControlLayout();
});
if ("ResizeObserver" in window) {
  new ResizeObserver(scheduleResizeSidebarTitle).observe(sidebarTitle);
}

document.addEventListener(
  "pointerdown",
  (event) => {
    lastPointerDownTarget = event.target;
  },
  true
);

list.addEventListener("touchstart", handlePullStart, { passive: true });
list.addEventListener("touchmove", handlePullMove, { passive: false });
list.addEventListener("touchend", handlePullEnd);
list.addEventListener("touchcancel", resetPullRefresh);
list.addEventListener("scroll", () => {
  if (taskDragState) updateTaskDragScrollAffordance();
});

taskForms.forEach((taskForm) => {
  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();
    addTaskFromForm(taskForm);
  });
});

taskInputs.forEach((taskInput) => {
  taskInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;

    event.preventDefault();
    event.stopPropagation();
    addTaskFromForm(taskInput.closest("[data-task-form]"));
  }, true);
});

document.querySelectorAll(".enter-submit").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    addTaskFromForm(button.closest("[data-task-form]"));
  });
});

function addTaskFromForm(taskForm) {
  console.log("add task clicked");
  ensureUsableState();
  if (isDueCategoryActive()) return;
  if (!taskForm) {
    console.error("Cannot add task: task form was not found.");
    return;
  }

  const taskInput = taskForm.querySelector("input");
  if (!taskInput) {
    console.error("Cannot add task: task input was not found.");
    return;
  }
  const title = taskInput.value.trim();

  if (!title) {
    taskInput.focus();
    return;
  }

  getActiveCategory().tasks.unshift(createTask(title));
  taskInputs.forEach((inputElement) => {
    inputElement.value = "";
  });
  saveAndRender();
  if (isMobileCategoryRail()) {
    list.scrollTop = 0;
  }
  focusMatchingTaskInput(taskForm);
}

categoryList.addEventListener("click", (event) => {
  if (event.target.matches(".inline-editor")) return;

  const categoryButton = event.target.closest(".category-tab");
  if (!categoryButton) return;

  appState.activeCategoryId = categoryButton.dataset.id;
  if (isMobileCategoryRail() && mobileCategoryExpanded) {
    mobileCategoryExpanded = false;
  }
  saveAndRender();
});

activeCategoryTitle.addEventListener("click", () => {
  if (isDueCategoryActive()) return;
  startCategoryEdit(appState.activeCategoryId, activeCategoryTitle);
});

titleMenuToggle?.addEventListener("click", (event) => {
  event.stopPropagation();
  if (isDueCategoryActive()) return;

  const isOpen = titleMenu.hidden;
  titleMenu.hidden = !isOpen;
  titleMenuToggle.setAttribute("aria-expanded", String(isOpen));
});

titleDeleteCategory?.addEventListener("click", () => {
  closeTitleMenu();
  deleteActiveCategory();
});

showTaskControlMenuToggle?.addEventListener("change", () => {
  appState.showTaskControlMenu = showTaskControlMenuToggle.checked;
  saveAndRender();
});

showTaskDeleteToggle?.addEventListener("change", () => {
  appState.showTaskDeleteButtons = showTaskDeleteToggle.checked;
  saveAndRender();
});

showTaskReorderToggle?.addEventListener("change", () => {
  appState.showTaskReorderHandles = showTaskReorderToggle.checked;
  appState.taskControlMode = appState.showTaskReorderHandles ? "hamburger" : "checkbox";
  saveAndRender();
});

showTaskCheckboxToggle?.addEventListener("change", () => {
  appState.showTaskCheckboxes = showTaskCheckboxToggle.checked;
  appState.taskControlMode = appState.showTaskCheckboxes ? "checkbox" : "hamburger";
  if (!appState.showTaskCheckboxes) {
    clearPendingCompletions(appState.categories);
  }
  saveAndRender();
});

timedCompletionToggle?.addEventListener("change", () => {
  appState.timedCompletionEnabled = timedCompletionToggle.checked;
  if (!appState.timedCompletionEnabled) {
    clearPendingCompletions(appState.categories);
  }
  saveAndRender();
});

timedCompletionSecondsInput?.addEventListener("change", () => {
  appState.timedCompletionSeconds = normalizeTimedCompletionSeconds(timedCompletionSecondsInput.value);
  timedCompletionSecondsInput.value = String(appState.timedCompletionSeconds);
  saveAndRender();
});

timedCompletionSecondsInput?.addEventListener("wheel", (event) => {
  if (timedCompletionSecondsInput.disabled) return;

  event.preventDefault();
  const direction = event.deltaY < 0 ? 1 : -1;
  appState.timedCompletionSeconds = normalizeTimedCompletionSeconds(
    getTimedCompletionSeconds() + direction
  );
  timedCompletionSecondsInput.value = String(appState.timedCompletionSeconds);
  saveAndRender();
}, { passive: false });

autoCollapseReorderToggle?.addEventListener("change", () => {
  appState.autoCollapseOnReorder = autoCollapseReorderToggle.checked;
  saveAndRender();
});

timeFormatToggle?.addEventListener("change", () => {
  appState.use24HourTime = timeFormatToggle.checked;
  saveAndRender();
});

textWrapToggle?.addEventListener("change", () => {
  appState.wrapTaskTitles = textWrapToggle.checked;
  saveAndRender();
});

categoryForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  event.stopPropagation();
  addCategoryFromInput();
});

categoryInput?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;

  event.preventDefault();
  event.stopPropagation();
  addCategoryFromInput();
}, true);

addCategoryButton?.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  addCategoryFromInput();
});

addCategoryMobileButton?.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  addCategoryFromInput({ genericName: true });
});

function addCategoryFromInput(options = {}) {
  console.log("add category clicked");
  ensureUsableState();
  if (!categoryInput) {
    console.error("Cannot add category: category input was not found.");
    return;
  }

  const name = options.genericName
    ? getNextGenericCategoryName()
    : categoryInput.value.trim() || "New list";
  const category = {
    id: createId(),
    name,
    color: isDueCategoryActive() ? "#42c8bd" : categoryColorInput?.value || "#42c8bd",
    icon: "letter",
    tasks: []
  };

  appState.categories.push(category);
  appState.activeCategoryId = category.id;
  pendingCategoryEditId = options.genericName || name === "New list" ? category.id : null;
  categoryInput.value = "";
  saveAndRender();
}

function getNextGenericCategoryName() {
  const names = new Set(appState.categories.map((category) => category.name.toLowerCase()));
  let index = 1;
  while (names.has(`new category ${index}`)) {
    index += 1;
  }
  return `New category ${index}`;
}

settingsToggle.addEventListener("click", () => {
  const isOpen = settingsMenu.hidden;
  settingsMenu.hidden = !isOpen;
  settingsToggle.setAttribute("aria-expanded", String(isOpen));
});

sidebarCollapse.addEventListener("click", () => {
  if (isMobileCategoryRail()) {
    mobileCategoryExpanded = !mobileCategoryExpanded;
    renderShell();
    closeSettingsMenu();
    return;
  }

  appState.sidebarCollapsed = !appState.sidebarCollapsed;
  saveState();
  renderShell();
  closeSettingsMenu();
});

mobileSidebarCollapse?.addEventListener("click", () => {
  mobileCategoryExpanded = !mobileCategoryExpanded;
  renderShell();
  closeSettingsMenu();
});

settingsClose.addEventListener("click", () => {
  closeSettingsMenu();
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".sidebar-header")) {
    closeSettingsMenu();
  }

  if (!event.target.closest("#category-color-picker")) {
    closeCategoryColorMenu();
  }

  if (!event.target.closest("#category-title-menu-wrap")) {
    closeTitleMenu();
  }
});

signInButton?.addEventListener("click", async () => {
  signInButton.disabled = true;
  if (!auth || !provider) {
    await initAuth({ force: true });
  }

  if (!auth || !provider) {
    signInButton.disabled = false;
    signInButton.textContent = "Sign in";
    return;
  }

  signInButton.textContent = "Signing in...";
  try {
    await firebaseAuthApi.signInWithPopup(auth, provider);
  } catch (error) {
    signInButton.textContent = "Sign in";
    console.error("Google sign-in failed:", error);
  } finally {
    signInButton.disabled = false;
  }
});

signOutButton?.addEventListener("click", async () => {
  if (!auth) return;

  signOutButton.disabled = true;
  signOutButton.textContent = "Signing out...";
  try {
    await firebaseAuthApi.signOut(auth);
  } catch (error) {
    signOutButton.textContent = "Sign out";
    console.error("Sign out failed:", error);
  } finally {
    signOutButton.disabled = false;
  }
});

categoryColorInput?.addEventListener("input", () => {
  if (isDueCategoryActive()) return;

  setActiveCategoryColor(categoryColorInput.value);
});

categoryColorInput?.addEventListener("change", flushCloudSave);
categoryColorInput?.addEventListener("blur", flushCloudSave);

categoryColorToggle?.addEventListener("click", (event) => {
  event.stopPropagation();
  if (isDueCategoryActive()) return;

  const isOpen = categoryColorMenu.hidden;
  categoryColorMenu.hidden = !isOpen;
  categoryColorToggle.setAttribute("aria-expanded", String(isOpen));
});

categoryColorMenu?.addEventListener("click", (event) => {
  const iconButton = event.target.closest("[data-icon]");
  if (iconButton) {
    setActiveCategoryIcon(iconButton.dataset.icon);
    flushCloudSave();
    return;
  }

  const colorButton = event.target.closest("[data-color]");
  if (colorButton) {
    setActiveCategoryColor(colorButton.dataset.color);
    flushCloudSave();
    closeCategoryColorMenu();
    return;
  }

  if (event.target.closest("[data-color-wheel]")) {
    categoryColorInput.click();
  }
});

list.addEventListener(
  "pointerdown",
  (event) => {
    const dragHandle = event.target.closest(".task-handle");
    if (dragHandle) {
      startTaskDrag(event, dragHandle);
      return;
    }

    if (isDesktopTaskBodyToggleTarget(event.target)) {
      event.preventDefault();
      return;
    }

    const activeEditor = document.activeElement;
    const nextTitle = event.target.closest(".task-title");
    if (!nextTitle || !activeEditor?.classList?.contains("inline-editor")) return;
    if (nextTitle.contains(activeEditor)) return;

    inlineEditGeneration += 1;
  },
  true
);

list.addEventListener("click", (event) => {
  if (suppressNextTaskClick) {
    event.preventDefault();
    event.stopPropagation();
    clearTaskClickSuppression();
    return;
  }

  const taskItem = event.target.closest(".task-item");
  if (!taskItem) return;

  const taskId = taskItem.dataset.id;
  const category = getTaskCategoryFromElement(taskItem);
  const actionTarget = event.target.closest("[data-action]");
  const action = actionTarget?.dataset.action;

  if (action === "toggle-notes") {
    toggleTaskNotes(category, taskId, actionTarget);
    return;
  }

  if (action === "toggle-notes-field") {
    toggleTaskNotesField(category, taskId);
    return;
  }

  if (action === "open-notes-field") {
    openTaskNotesField(category, taskId);
    return;
  }

  if (action === "toggle-notes-field-row") {
    toggleTaskNotesField(category, taskId);
    return;
  }

  const titleElement = event.target.closest(".task-title");
  if (titleElement) {
    startTaskEdit(taskId, titleElement, event);
    return;
  }

  if (action === "delete") {
    category.tasks = removeTaskById(category.tasks, taskId);
    saveAndRender();
    return;
  }

  if (action === "clear-due-time") {
    updateTask(category, taskId, (task) => {
      task.dueTime = "";
    });
    saveAndRender();
    return;
  }

  if (action === "clear-due-date") {
    updateTask(category, taskId, (task) => {
      task.dueDate = "";
      task.dueTime = "";
    });
    saveAndRender();
    return;
  }

  if (action === "clear-notes") {
    updateTask(category, taskId, (task) => {
      task.notes = "";
      task.notesFieldOpen = false;
    });
    saveAndRender();
    return;
  }

  if (action === "open-due-date") {
    const task = findTask(category.tasks, taskId);
    if (!task?.notesOpen && !actionTarget.closest(".detail-tools")) return;

    startDueDateEdit(taskItem);
    return;
  }

  if (action === "open-due-time") {
    const task = findTask(category.tasks, taskId);
    if (!task?.notesOpen && !actionTarget.closest(".detail-tools")) return;

    if (task && !task.dueDate) {
      task.dueDate = getTodayDateValue();
      saveState();
    }

    startDueTimeEdit(taskItem);
    return;
  }

  if (isDesktopTaskBodyToggleTarget(event.target)) {
    toggleTaskNotes(category, taskId);
  }
});

list.addEventListener("dblclick", (event) => {
  if (isDesktopTaskBodyToggleTarget(event.target)) {
    event.preventDefault();
    return;
  }

  const titleElement = event.target.closest(".task-title");
  if (!titleElement) return;

  const taskItem = titleElement.closest(".task-item");
  if (!taskItem) return;

  event.preventDefault();
  startTaskEdit(taskItem.dataset.id, titleElement, event);
});

list.addEventListener("input", (event) => {
  if (!event.target.matches("[data-action='notes']")) return;

  resizeNotesField(event.target);
  const taskItem = event.target.closest(".task-item");
  const taskId = taskItem.dataset.id;
  const category = getTaskCategoryFromElement(taskItem);
  updateTask(category, taskId, (task) => {
    task.notes = event.target.value;
  });
  saveState();
});

list.addEventListener(
  "focusout",
  (event) => {
    if (!event.target.matches("[data-action='notes']")) return;

    trimTrailingNotesNewline(event.target);
    resizeNotesField(event.target);
    const taskItem = event.target.closest(".task-item");
    const taskId = taskItem.dataset.id;
    const category = getTaskCategoryFromElement(taskItem);
    updateTask(category, taskId, (task) => {
      task.notes = event.target.value;
      task.notesFieldOpen = false;
    });
    saveState();
    flushCloudSave();
    scheduleNotesBlurRender(event.relatedTarget || lastPointerDownTarget);
  },
  true
);

list.addEventListener("keydown", (event) => {
  if (!event.target.matches("[data-action='notes']")) return;
  if (event.key !== "Escape") return;

  event.preventDefault();
  event.target.blur();
});

list.addEventListener("submit", (event) => {
  const subtaskForm = event.target.closest(".subtask-form");
  if (!subtaskForm) return;

  event.preventDefault();
  const taskItem = subtaskForm.closest(".task-item");
  const taskId = taskItem.dataset.id;
  const category = getTaskCategoryFromElement(taskItem);
  const subtaskInput = subtaskForm.querySelector("input");
  const title = subtaskInput.value.trim();

  if (!title) {
    subtaskInput.focus();
    return;
  }

  updateTask(category, taskId, (task) => {
    task.subtasks = task.subtasks || [];
    task.subtasks.unshift(createTask(title));
  });
  saveAndRender();
  focusSubtaskInput(taskId);
});

list.addEventListener("change", (event) => {
  const actionTarget = event.target.closest("[data-action]");
  const action = actionTarget?.dataset.action;

  if (action === "notes") {
    const taskItem = event.target.closest(".task-item");
    const taskId = taskItem.dataset.id;
    const category = getTaskCategoryFromElement(taskItem);
    updateTask(category, taskId, (task) => {
      task.notes = event.target.value;
    });
    saveState();
    renderCategories();
    return;
  }

  if (action === "due-date") {
    const taskItem = event.target.closest(".task-item");
    const taskId = taskItem.dataset.id;
    const category = getTaskCategoryFromElement(taskItem);
    updateTask(category, taskId, (task) => {
      task.dueDate = event.target.value;
      task.dueTime = event.target.value ? task.dueTime : "";
    });
    saveAndRender();
    return;
  }

  if (action === "due-time") {
    const taskItem = event.target.closest(".task-item");
    const taskId = taskItem.dataset.id;
    const category = getTaskCategoryFromElement(taskItem);
    updateTask(category, taskId, (task) => {
      task.dueTime = event.target.value;
    });
    saveAndRender();
    return;
  }

  if (action !== "toggle") return;

  const taskItem = event.target.closest(".task-item");
  const taskId = taskItem.dataset.id;
  const category = getTaskCategoryFromElement(taskItem);
  handleTaskCompletionToggle(category, taskId, event.target.checked);
  saveAndRender();
});

function render() {
  renderShell();
  renderTheme();
  renderCategories();
  renderTasks();
  renderRecoveryNotice();
}

function renderShell() {
  const isMobile = isMobileCategoryRail();
  const isCollapsed = isMobile ? !mobileCategoryExpanded : Boolean(appState.sidebarCollapsed);
  document.body.classList.toggle("sidebar-collapsed", isCollapsed);
  document.body.classList.toggle("mobile-category-expanded", isMobile && mobileCategoryExpanded);
  document.body.classList.toggle("task-title-truncate", !appState.wrapTaskTitles);
  sidebarCollapse.hidden = false;
  sidebarCollapse.setAttribute("aria-expanded", String(!isCollapsed));
  sidebarCollapse.setAttribute(
    "aria-label",
    isCollapsed ? "Expand sidebar" : "Collapse sidebar"
  );
  if (mobileSidebarCollapse) {
    mobileSidebarCollapse.setAttribute("aria-expanded", String(!isCollapsed));
    mobileSidebarCollapse.setAttribute(
      "aria-label",
      isCollapsed ? "Expand categories" : "Collapse categories"
    );
  }
  requestAnimationFrame(resizeSidebarTitle);
}

function isMobileCategoryRail() {
  return window.matchMedia("(max-width: 720px)").matches;
}

async function initAuth(options = {}) {
  if (auth && provider && !options.force) return;

  const firebaseConfig = await loadFirebaseConfig();
  if (!firebaseConfig.apiKey || firebaseConfig.apiKey === "YOUR_API_KEY") {
    if (signInButton) {
      signInButton.disabled = false;
      signInButton.textContent = "Sign in";
      signInButton.title = "Firebase API key is not configured yet.";
    }
    return;
  }

  try {
    const [{ initializeApp }, authApi, firestoreModule] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js")
    ]);
    firebaseAuthApi = authApi;
    firestoreApi = firestoreModule;

    firebaseApp = firebaseApp || initializeApp(firebaseConfig);
    auth = authApi.getAuth(firebaseApp);
    provider = new authApi.GoogleAuthProvider();
    firestoreDb = firestoreModule.getFirestore(firebaseApp);

    authApi.onAuthStateChanged(auth, async (user) => {
      if (user) {
        currentUser = user;
        if (signInButton) signInButton.hidden = true;
        if (signOutButton) {
          signOutButton.hidden = false;
          signOutButton.disabled = false;
          signOutButton.textContent = "Sign out";
        }
        await loadCloudState(user);
        startCloudStateListener(user);
        console.log("UID:", user.uid);
        return;
      }

      currentUser = null;
      stopCloudStateListener();
      if (signInButton) {
        signInButton.hidden = false;
        signInButton.disabled = false;
        signInButton.textContent = "Sign in";
        signInButton.title = "";
      }
      if (signOutButton) signOutButton.hidden = true;
    });
  } catch (error) {
    if (signInButton) {
      signInButton.disabled = false;
      signInButton.textContent = "Sign in";
      signInButton.title = "Firebase Auth is unavailable.";
    }
    console.error("Firebase Auth setup failed:", error);
  }
}

async function loadFirebaseConfig() {
  const configUrls = ["/__/firebase/init.json", hostedFirebaseConfigUrl];

  for (const configUrl of configUrls) {
    try {
      const response = await fetch(configUrl);
      if (response.ok) {
        return await response.json();
      }
    } catch {
      // Try the next config source.
    }
  }

  return fallbackFirebaseConfig;
}

async function loadCloudState(user) {
  if (!firestoreDb || !firestoreApi || !user) return;

  try {
    const stateRef = getUserStateDoc(user.uid);
    const snapshot = await firestoreApi.getDoc(stateRef);
    if (!snapshot.exists()) {
      await saveCloudState();
      return;
    }

    const cloudDocument = readCloudStateDocument(snapshot);
    if (!cloudDocument) {
      await saveCloudState();
      return;
    }

    cloudRevision = cloudDocument.revision;

    const cloudTaskCount = countStoredTasks(cloudDocument.state);
    const localTaskCount = countStoredTasks(appState);

    if (cloudTaskCount === 0 && localTaskCount > 0) {
      await saveCloudState();
      return;
    }

    if (localTaskCount === 0) {
      applyCloudState(cloudDocument);
      return;
    }

    if (cloudDocument.revision > lastSyncedRevision) {
      appState = mergeSavedStates(cloudDocument.state, appState);
      persistLocalState(appState);
      render();
      await saveCloudState();
      return;
    }

    lastSyncedRevision = cloudDocument.revision;
    storeSyncRevision(lastSyncedRevision);
  } catch (error) {
    console.error("Firestore state load failed:", error);
  } finally {
    isApplyingCloudState = false;
  }
}

function startCloudStateListener(user) {
  stopCloudStateListener();
  if (!firestoreDb || !firestoreApi || !user) return;

  cloudUnsubscribe = firestoreApi.onSnapshot(
    getUserStateDoc(user.uid),
    (snapshot) => {
      if (!snapshot.exists() || snapshot.metadata.hasPendingWrites) return;

      const cloudDocument = readCloudStateDocument(snapshot);
      if (!cloudDocument || cloudDocument.revision <= cloudRevision) return;

      cloudRevision = cloudDocument.revision;
      if (cloudDocument.updatedBy === syncDeviceId) {
        lastSyncedRevision = cloudDocument.revision;
        storeSyncRevision(lastSyncedRevision);
        return;
      }

      if (hasPendingCloudSave) {
        appState = mergeSavedStates(cloudDocument.state, appState);
        persistLocalState(appState);
        render();
        saveCloudState();
        return;
      }

      applyCloudState(cloudDocument);
    },
    (error) => {
      console.error("Firestore state listener failed:", error);
    }
  );
}

function stopCloudStateListener() {
  if (!cloudUnsubscribe) return;
  cloudUnsubscribe();
  cloudUnsubscribe = null;
}

function queueCloudSave() {
  if (isApplyingCloudState || !currentUser || !firestoreDb || !firestoreApi) return;

  hasPendingCloudSave = true;
  window.clearTimeout(cloudSaveTimer);
  cloudSaveTimer = window.setTimeout(() => {
    saveCloudState();
  }, 400);
}

function flushCloudSave() {
  if (isApplyingCloudState || !currentUser || !firestoreDb || !firestoreApi) return;

  hasPendingCloudSave = true;
  window.clearTimeout(cloudSaveTimer);
  saveCloudState();
}

async function saveCloudState() {
  if (isApplyingCloudState || !currentUser || !firestoreDb || !firestoreApi) return;

  try {
    const stateToSave = cloneState(appState);
    const savedDocument = await firestoreApi.runTransaction(firestoreDb, async (transaction) => {
      const stateRef = getUserStateDoc(currentUser.uid);
      const snapshot = await transaction.get(stateRef);
      const cloudDocument = snapshot.exists() ? readCloudStateDocument(snapshot) : null;
      const baseRevision = cloudDocument?.revision || 0;
      const nextState =
        cloudDocument && cloudDocument.revision > lastSyncedRevision
          ? mergeSavedStates(cloudDocument.state, stateToSave)
          : stateToSave;
      const nextRevision = baseRevision + 1;

      transaction.set(stateRef, {
        uid: currentUser.uid,
        state: nextState,
        revision: nextRevision,
        updatedBy: syncDeviceId,
        updatedAt: firestoreApi.serverTimestamp()
      });

      return {
        state: nextState,
        revision: nextRevision,
        updatedBy: syncDeviceId
      };
    });

    hasPendingCloudSave = false;
    cloudRevision = savedDocument.revision;
    lastSyncedRevision = savedDocument.revision;
    storeSyncRevision(lastSyncedRevision);

    if (JSON.stringify(appState) !== JSON.stringify(savedDocument.state)) {
      isApplyingCloudState = true;
      appState = prepareStoredState(savedDocument.state);
      persistLocalState(appState);
      render();
      isApplyingCloudState = false;
    }
  } catch (error) {
    console.error("Firestore state save failed:", error);
  }
}

function getUserStateDoc(uid) {
  return firestoreApi.doc(firestoreDb, "users", uid, "app", "state");
}

function readCloudStateDocument(snapshot) {
  const data = snapshot.data();
  const state = data?.state;
  if (!isValidState(state)) return null;

  return {
    state: prepareStoredState(cloneState(state)),
    revision: Number.isFinite(data.revision) ? data.revision : 0,
    updatedBy: typeof data.updatedBy === "string" ? data.updatedBy : ""
  };
}

function applyCloudState(cloudDocument) {
  isApplyingCloudState = true;
  appState = prepareStoredState(cloudDocument.state);
  persistLocalState(appState);
  render();
  lastSyncedRevision = cloudDocument.revision;
  cloudRevision = cloudDocument.revision;
  storeSyncRevision(lastSyncedRevision);
  isApplyingCloudState = false;
}

function mergeSavedStates(cloudState, localState) {
  const cloud = prepareStoredState(cloneState(cloudState));
  const local = prepareStoredState(cloneState(localState));
  const mergedCategories = mergeCategories(cloud.categories, local.categories);
  const activeCategoryExists = mergedCategories.some(
    (category) => category.id === local.activeCategoryId
  );

  return prepareStoredState({
    ...cloud,
    ...local,
    activeCategoryId: activeCategoryExists ? local.activeCategoryId : cloud.activeCategoryId,
    categories: mergedCategories
  });
}

function mergeCategories(cloudCategories, localCategories) {
  const cloudById = new Map(cloudCategories.map((category) => [category.id, category]));
  const localById = new Map(localCategories.map((category) => [category.id, category]));
  const orderedIds = [
    ...localCategories.map((category) => category.id),
    ...cloudCategories
      .map((category) => category.id)
      .filter((id) => !localById.has(id))
  ];

  return orderedIds
    .map((id) => {
      const cloudCategory = cloudById.get(id);
      const localCategory = localById.get(id);
      if (!cloudCategory) return cloneState(localCategory);
      if (!localCategory) return cloneState(cloudCategory);

      return {
        ...cloudCategory,
        ...localCategory,
        tasks: mergeTaskLists(cloudCategory.tasks || [], localCategory.tasks || [])
      };
    })
    .filter(Boolean);
}

function mergeTaskLists(cloudTasks, localTasks) {
  const cloudById = new Map(cloudTasks.map((task) => [task.id, task]));
  const localById = new Map(localTasks.map((task) => [task.id, task]));
  const orderedIds = [
    ...localTasks.map((task) => task.id),
    ...cloudTasks
      .map((task) => task.id)
      .filter((id) => !localById.has(id))
  ];

  return orderedIds
    .map((id) => {
      const cloudTask = cloudById.get(id);
      const localTask = localById.get(id);
      if (!cloudTask) return cloneState(localTask);
      if (!localTask) return cloneState(cloudTask);

      return {
        ...cloudTask,
        ...localTask,
        subtasks: mergeTaskLists(cloudTask.subtasks || [], localTask.subtasks || [])
      };
    })
    .filter(Boolean);
}

function cloneState(state) {
  return JSON.parse(JSON.stringify(state));
}

function readOrCreateSyncDeviceId() {
  const storedDeviceId = localStorage.getItem(syncDeviceIdKey);
  if (storedDeviceId) return storedDeviceId;

  const deviceId = createId();
  localStorage.setItem(syncDeviceIdKey, deviceId);
  return deviceId;
}

function readStoredSyncRevision() {
  const revision = Number(localStorage.getItem(syncRevisionKey));
  return Number.isFinite(revision) && revision > 0 ? revision : 0;
}

function storeSyncRevision(revision) {
  if (!Number.isFinite(revision) || revision < 0) return;
  localStorage.setItem(syncRevisionKey, String(revision));
}

function handlePullStart(event) {
  if (!isMobilePullRefreshEnabled()) return;
  if (pullRefreshing || list.scrollTop > 0) return;
  if (event.target.closest("input, textarea, select, button, .due-picker-editor")) return;

  pullStartY = event.touches[0].clientY;
  pullDistance = 0;
}

function handlePullMove(event) {
  if (pullStartY === null || pullRefreshing) return;

  const nextDistance = event.touches[0].clientY - pullStartY;
  if (nextDistance <= 0) {
    resetPullRefresh();
    return;
  }

  if (list.scrollTop > 0) {
    resetPullRefresh();
    return;
  }

  event.preventDefault();
  pullDistance = Math.min(nextDistance * 0.58, pullRefreshMax);
  updatePullRefreshIndicator(pullDistance);
}

async function handlePullEnd() {
  if (pullStartY === null) return;

  const shouldRefresh = pullDistance >= pullRefreshThreshold;
  pullStartY = null;

  if (!shouldRefresh) {
    resetPullRefresh();
    return;
  }

  refreshFromSource();
}

function refreshFromSource() {
  if (pullRefreshing) return;

  pullRefreshing = true;
  pullRefresh.classList.add("visible", "refreshing");
  pullRefresh.classList.remove("ready");
  pullRefresh.style.setProperty("--pull-refresh-height", "34px");

  window.setTimeout(() => {
    window.location.reload();
  }, 180);
}

function updatePullRefreshIndicator(distance) {
  if (!pullRefresh) return;

  pullRefresh.classList.add("visible");
  pullRefresh.classList.toggle("ready", distance >= pullRefreshThreshold);
  pullRefresh.style.setProperty("--pull-refresh-height", `${Math.max(18, distance)}px`);
}

function resetPullRefresh() {
  pullStartY = null;
  pullDistance = 0;
  if (!pullRefresh || pullRefreshing) return;

  pullRefresh.classList.remove("visible", "ready", "refreshing");
  pullRefresh.style.setProperty("--pull-refresh-height", "0px");
}

function isMobilePullRefreshEnabled() {
  return window.matchMedia("(pointer: coarse) and (max-width: 720px)").matches;
}

function resizeSidebarTitle() {
  sidebarTitleResizeFrame = null;
  if (!sidebarTitle || sidebarTitle.offsetParent === null) return;

  const styles = window.getComputedStyle(sidebarTitle);
  const maxSize = Number.parseFloat(styles.getPropertyValue("--sidebar-title-max-size")) || 27.2;
  const minSize = Number.parseFloat(styles.getPropertyValue("--sidebar-title-min-size")) || 10;

  sidebarTitle.style.setProperty("--sidebar-title-size", `${maxSize}px`);
  const availableWidth = sidebarTitle.clientWidth;
  if (availableWidth <= 0) return;

  if (sidebarTitle.scrollWidth <= availableWidth) return;

  let low = minSize;
  let high = maxSize;
  for (let index = 0; index < 8; index += 1) {
    const nextSize = (low + high) / 2;
    sidebarTitle.style.setProperty("--sidebar-title-size", `${nextSize}px`);
    if (sidebarTitle.scrollWidth <= availableWidth) {
      low = nextSize;
    } else {
      high = nextSize;
    }
  }

  sidebarTitle.style.setProperty("--sidebar-title-size", `${Math.floor(low * 10) / 10}px`);
}

function scheduleResizeSidebarTitle() {
  if (sidebarTitleResizeFrame !== null) return;
  sidebarTitleResizeFrame = window.requestAnimationFrame(resizeSidebarTitle);
}

function updateCategoryTitleControlLayout() {
  if (!categoryTitleCluster || !activeCategoryTitle) return;

  categoryTitleCluster.classList.remove("title-controls-stacked");
  if (isMobileCategoryRail()) {
    categoryTitleCluster.classList.toggle("title-controls-stacked", isMobileCategoryRail());
    return;
  }

  const titleWidth = activeCategoryTitle.scrollWidth;
  const controlsWidth = showTaskControlMenuToggle?.closest(".task-control-visibility")?.offsetWidth || 0;
  const clusterStyle = window.getComputedStyle(categoryTitleCluster);
  const gap = Number.parseFloat(clusterStyle.columnGap) || 0;
  const titleAndControlsFit = titleWidth + controlsWidth + gap <= categoryTitleCluster.clientWidth;
  categoryTitleCluster.classList.toggle("title-controls-stacked", !titleAndControlsFit);
}

function renderCategories() {
  categoryList.replaceChildren();

  const dueButton = document.createElement("button");
  dueButton.className = `category-tab frozen${isDueCategoryActive() ? " active" : ""}`;
  dueButton.type = "button";
  dueButton.dataset.id = dueCategoryId;
  dueButton.style.setProperty("--category-color", "#ffffff");
  dueButton.style.setProperty("--category-color-soft", "rgba(255, 255, 255, 0.12)");

  const dueSwatch = document.createElement("span");
  dueSwatch.className = "category-swatch frozen";
  dueSwatch.setAttribute("aria-hidden", "true");
  dueSwatch.innerHTML = iconSvg("clock");

  const dueName = document.createElement("span");
  dueName.className = "category-name";
  dueName.textContent = "Due";

  dueButton.append(dueSwatch, dueName);
  categoryList.append(dueButton);

  appState.categories.forEach((category) => {
    const row = document.createElement("div");
    row.className = "category-row";
    row.dataset.id = category.id;
    row.style.setProperty("--category-color", category.color);
    row.style.setProperty("--category-color-soft", hexToRgb(category.color, 0.16));

    const button = document.createElement("button");
    button.className = `category-tab${category.id === appState.activeCategoryId ? " active" : ""}`;
    button.type = "button";
    button.dataset.id = category.id;

    const swatch = document.createElement("span");
    swatch.className = "category-swatch";
    swatch.setAttribute("aria-hidden", "true");
    renderCategoryBadge(swatch, category);

    const name = document.createElement("span");
    name.className = "category-name";
    name.textContent = category.name;

    button.append(swatch, name);

    row.append(button);
    categoryList.append(row);

    if (category.id === pendingCategoryEditId) {
      pendingCategoryEditId = null;
      startInlineEdit(name, category.name, (value) => {
        category.name = value;
        saveState();
      }, {
        onInput: (value) => refreshCategoryLetterBadges(category, value)
      });
    }
  });
}

function renderTasks() {
  window.clearTimeout(notesBlurRenderTimer);
  notesBlurRenderTimer = null;
  clearCompletionTimers();
  scheduleAllPendingCompletions();
  const category = getActiveCategory();
  const tasks = isDueCategoryActive() ? getDueTasks() : category.tasks;
  list.replaceChildren();
  list.classList.toggle("due-list", isDueCategoryActive());

  activeCategoryTitle.textContent = isDueCategoryActive() ? "Due" : category.name;
  activeCategoryTitle.disabled = isDueCategoryActive();
  if (titleMenuWrap && titleMenuToggle) {
    titleMenuWrap.hidden = isDueCategoryActive();
    titleMenuToggle.disabled = isDueCategoryActive();
    if (isDueCategoryActive()) closeTitleMenu();
  }
  if (taskControlStrip) {
    taskControlStrip.hidden = isDueCategoryActive();
    taskControlStrip.classList.toggle("controls-hidden", appState.showTaskControlMenu === false);
  }
  requestAnimationFrame(updateCategoryTitleControlLayout);
  if (showTaskControlMenuToggle) {
    showTaskControlMenuToggle.checked = appState.showTaskControlMenu !== false;
  }
  if (showTaskDeleteToggle) {
    showTaskDeleteToggle.checked = Boolean(appState.showTaskDeleteButtons);
  }
  if (autoCollapseReorderToggle) {
    autoCollapseReorderToggle.checked = appState.autoCollapseOnReorder !== false;
  }
  if (timeFormatToggle) {
    timeFormatToggle.checked = Boolean(appState.use24HourTime);
  }
  if (textWrapToggle) {
    textWrapToggle.checked = Boolean(appState.wrapTaskTitles);
  }
  if (showTaskReorderToggle) {
    showTaskReorderToggle.checked = shouldShowTaskReorderHandles();
  }
  if (taskTierProgress) {
    taskTierProgress.hidden = !shouldShowTaskReorderHandles();
  }
  if (taskListWrap) {
    taskListWrap.classList.toggle("task-reorder-enabled", shouldShowTaskReorderHandles());
  }
  if (showTaskCheckboxToggle) {
    showTaskCheckboxToggle.checked = shouldShowTaskCheckboxes();
  }
  if (timedCompletionToggle) {
    timedCompletionToggle.checked = Boolean(appState.timedCompletionEnabled);
    timedCompletionToggle.disabled = !shouldShowTaskCheckboxes() || isDueCategoryActive();
  }
  if (timedCompletionSecondsInput) {
    timedCompletionSecondsInput.value = String(getTimedCompletionSeconds());
    timedCompletionSecondsInput.disabled =
      !shouldShowTaskCheckboxes() || !appState.timedCompletionEnabled || isDueCategoryActive();
  }
  categoryColorInput.value = isDueCategoryActive() ? "#ffffff" : category.color;
  categoryColorInput.disabled = isDueCategoryActive();
  renderColorPicker();
  taskForms.forEach((taskForm) => {
    taskForm.hidden = isDueCategoryActive();
    taskForm.classList.toggle("disabled", isDueCategoryActive());
    taskForm.querySelector("input").disabled = isDueCategoryActive();
    taskForm.querySelector(".enter-submit").disabled = isDueCategoryActive();
  });

  if (tasks.length === 0) {
    list.append(emptyStateTemplate.content.cloneNode(true));
  } else if (isDueCategoryActive()) {
    renderDueGroups(tasks, category);
  } else if (isTimedCompletionStackingActive()) {
    renderTaskStack(list, tasks, category);
  } else {
    tasks.forEach((task) => list.append(createTaskElement(task, category)));
  }

  const totalCount = isDueCategoryActive() ? tasks.length : countTasks(tasks);
  const activeCount = isDueCategoryActive()
    ? tasks.filter((task) => !task.completed).length
    : countTasks(tasks, (task) => !task.completed);

  if (taskCount) {
    taskCount.textContent =
      totalCount === 0
        ? "No tasks yet"
        : `${activeCount} active ${activeCount === 1 ? "task" : "tasks"}`;
  }
}

function deleteActiveCategory() {
  if (isDueCategoryActive()) return;

  const category = getActiveCategory();
  if (!category) return;

  const taskTotal = countTasks(category.tasks);
  if (taskTotal > 0) {
    const confirmed = window.confirm(
      `Delete "${category.name}" and all ${taskTotal} ${taskTotal === 1 ? "task" : "tasks"} in it?`
    );
    if (!confirmed) return;
  }

  appState.categories = appState.categories.filter((item) => item.id !== category.id);
  if (appState.categories.length === 0) {
    const fallback = {
      id: createId(),
      name: "Today",
      color: "#42c8bd",
      icon: "letter",
      tasks: []
    };
    appState.categories.push(fallback);
  }
  appState.activeCategoryId = appState.categories[0].id;
  saveAndRender();
}

function renderDueGroups(tasks, fallbackCategory) {
  getDueTaskGroups(tasks).forEach((group) => {
    if (group.tasks.length === 0) return;

    const heading = document.createElement("li");
    heading.className = "due-group-heading";
    heading.textContent = group.label;
    list.append(heading);
    group.tasks.forEach((task) => {
      list.append(createTaskElement(task, task.sourceCategory || fallbackCategory));
    });
  });
}

function renderTaskStack(container, tasks, category, depth = 0, parentTaskId = "") {
  const activeTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks
    .filter((task) => task.completed)
    .sort((first, second) => (second.completedAt || 0) - (first.completedAt || 0));

  activeTasks.forEach((task) => {
    container.append(createTaskElement(task, category, depth, parentTaskId));
  });

  if (completedTasks.length === 0) return;

  const heading = document.createElement("li");
  heading.className = "completed-group-heading";
  heading.textContent = "Completed";
  container.append(heading);

  completedTasks.forEach((task) => {
    container.append(createTaskElement(task, category, depth, parentTaskId));
  });
}

function closeSettingsMenu() {
  settingsMenu.hidden = true;
  settingsToggle.setAttribute("aria-expanded", "false");
}

function closeCategoryColorMenu() {
  if (!categoryColorMenu || !categoryColorToggle) return;

  categoryColorMenu.hidden = true;
  categoryColorToggle.setAttribute("aria-expanded", "false");
}

function closeTitleMenu() {
  if (!titleMenu || !titleMenuToggle) return;

  titleMenu.hidden = true;
  titleMenuToggle.setAttribute("aria-expanded", "false");
}

function setActiveCategoryColor(color) {
  if (isDueCategoryActive()) return;

  if (categoryColorInput) categoryColorInput.value = color;
  getActiveCategory().color = color;
  saveState();
  renderTheme();
  renderCategories();
  renderColorPalette();
}

function setActiveCategoryIcon(icon) {
  if (isDueCategoryActive()) return;
  if (!categoryIconOptions.includes(icon)) return;

  getActiveCategory().icon = icon;
  saveState();
  renderCategories();
  renderColorPicker();
}

function renderTheme() {
  appState.theme = "dark";
  document.body.classList.remove("light-theme");

  const color = isDueCategoryActive() ? "#ffffff" : getActiveCategory().color;
  const darkerColor = shadeHex(color, -22);
  const softColor = hexToRgb(color, 0.18);
  const contrastColor = getContrastColor(color);

  document.documentElement.style.setProperty("--accent", color);
  document.documentElement.style.setProperty("--accent-dark", darkerColor);
  document.documentElement.style.setProperty("--accent-soft", softColor);
  document.documentElement.style.setProperty("--accent-contrast", contrastColor);
}

function renderColorPalette() {
  if (!categoryColorMenu) return;

  const activeCategory = getActiveCategory();
  const activeColor = isDueCategoryActive() ? "#ffffff" : activeCategory.color;
  const activeIcon = getCategoryIcon(activeCategory);
  categoryColorMenu.replaceChildren();

  const colorGroup = document.createElement("div");
  colorGroup.className = "color-popover-group color-grid";

  presetCategoryColors.forEach((color) => {
    const button = document.createElement("button");
    button.className = "color-preset";
    button.type = "button";
    button.dataset.color = color;
    button.style.setProperty("--preset-color", color);
    button.setAttribute("aria-label", `Use ${color}`);
    button.setAttribute("aria-pressed", String(color.toLowerCase() === activeColor.toLowerCase()));
    colorGroup.append(button);
  });

  const custom = document.createElement("button");
  custom.className = "color-wheel";
  custom.type = "button";
  custom.dataset.colorWheel = "true";
  custom.setAttribute("aria-label", "Choose custom color");
  colorGroup.append(custom);

  const iconGroup = document.createElement("div");
  iconGroup.className = "color-popover-group icon-grid";
  categoryIconOptions.forEach((icon) => {
    const button = document.createElement("button");
    button.className = "icon-preset";
    button.type = "button";
    button.dataset.icon = icon;
    button.setAttribute("aria-label", `Use ${getCategoryIconLabel(icon)} icon`);
    button.setAttribute("aria-pressed", String(icon === activeIcon));
    if (icon === "letter") {
      button.textContent = getCategoryInitial(activeCategory.name);
    } else {
      button.innerHTML = getCategoryIconSvg(icon);
    }
    iconGroup.append(button);
  });

  categoryColorMenu.append(colorGroup, iconGroup);
}

function renderColorPicker() {
  if (!categoryColorPicker || !categoryColorToggle || !categoryColorInput) return;

  const disabled = isDueCategoryActive();
  const activeCategory = getActiveCategory();
  categoryColorPicker.classList.toggle("disabled", disabled);
  categoryColorToggle.disabled = disabled;
  categoryColorToggle.setAttribute("aria-disabled", String(disabled));
  if (!disabled) {
    renderCategoryBadge(categoryColorToggle, activeCategory);
  } else {
    categoryColorToggle.replaceChildren();
  }
  if (disabled) closeCategoryColorMenu();
  renderColorPalette();
}

function createTaskElement(task, category = getActiveCategory(), depth = 0, parentTaskId = "") {
  const item = document.createElement("li");
  const completionPending = isTaskCompletionPending(task);
  const completionRemainingMs = getTaskCompletionRemainingMs(task);
  item.className = `task-item${task.completed ? " completed" : ""}`;
  item.classList.toggle("completion-pending", completionPending);
  if (task.id === taskMoveFadeId) {
    item.classList.add("move-fade");
    window.setTimeout(() => {
      item.classList.remove("move-fade");
      if (taskMoveFadeId === task.id) taskMoveFadeId = null;
    }, 520);
  }
  item.classList.toggle("task-delete-visible", Boolean(appState.showTaskDeleteButtons));
  item.classList.toggle("task-reorder-visible", shouldShowTaskReorderHandles());
  item.classList.toggle("task-checkbox-visible", shouldShowTaskCheckboxes());
  item.dataset.id = task.id;
  item.dataset.categoryId = category.id;
  item.dataset.depth = String(depth);
  item.dataset.parentId = parentTaskId;
  item.style.setProperty("--task-category-color", category.color);
  item.style.setProperty("--task-category-done-color", hexToRgb(category.color, 0.62));
  item.style.setProperty("--task-check-color", hexToRgb(category.color, 0.58));
  item.style.setProperty("--task-reorder-color", hexToRgb(category.color, 0.78));

  const taskHandle = document.createElement("span");
  taskHandle.className = "task-handle";
  taskHandle.setAttribute("role", "button");
  taskHandle.setAttribute("aria-label", `Reorder ${task.title || "task"}`);
  taskHandle.tabIndex = 0;
  taskHandle.innerHTML = "<span></span><span></span><span></span>";

  const checkbox = document.createElement("input");
  checkbox.className = "task-check";
  checkbox.type = "checkbox";
  checkbox.checked = task.completed || completionPending;
  checkbox.setAttribute("data-action", "toggle");
  checkbox.setAttribute("aria-label", `Mark ${task.title} as complete`);

  const checkboxVisual = document.createElement("span");
  checkboxVisual.className = "task-check-visual";
  checkboxVisual.setAttribute("aria-hidden", "true");

  const checkboxWrap = document.createElement("label");
  checkboxWrap.className = `task-check-wrap${completionPending ? " completion-pending" : ""}`;
  checkboxWrap.style.setProperty(
    "--task-check-timer-duration",
    `${Math.max(1, completionRemainingMs)}ms`
  );
  checkboxWrap.append(checkbox, checkboxVisual);

  const taskControls = document.createElement("div");
  taskControls.className = "task-controls";
  taskControls.append(taskHandle, checkboxWrap);

  const notesIndicator = document.createElement("button");
  notesIndicator.className = `notes-indicator${task.notesOpen ? " open" : ""}`;
  notesIndicator.type = "button";
  notesIndicator.dataset.action = "toggle-notes";
  notesIndicator.setAttribute("aria-label", task.notesOpen ? "Hide notes" : "Show notes");
  notesIndicator.innerHTML = iconSvg("chevron-down");

  const taskContent = document.createElement("div");
  taskContent.className = "task-content";

  const title = document.createElement("span");
  title.className = `task-title${task.title ? "" : " empty"}`;
  title.textContent = task.title || "task name...";

  const titleLine = document.createElement("div");
  titleLine.className = "task-title-line";
  titleLine.append(title);

  taskContent.append(titleLine);

  const firstNoteLine = getFirstNoteLine(task.notes);
  const childTasks = task.subtasks || [];
  const collapsedMeta = !task.notesOpen && (firstNoteLine || childTasks.length > 0 || task.dueDate)
    ? document.createElement("div")
    : null;

  if (collapsedMeta) {
    collapsedMeta.className = "task-due-meta collapsed-task-meta";
    if (firstNoteLine) {
      const notesSummaryLabel = document.createElement("button");
      notesSummaryLabel.className = "collapsed-note-marker";
      notesSummaryLabel.type = "button";
      notesSummaryLabel.dataset.action = "toggle-notes";
      notesSummaryLabel.innerHTML = `
        ${iconSvg("ellipsis")}
      `;
      collapsedMeta.append(notesSummaryLabel);
    }

    titleLine.append(collapsedMeta);
  }

  if (task.notesOpen) {
    const notesSummaryLabel = document.createElement("span");
    const noteLinesVisible = task.notesFieldOpen !== false;
    notesSummaryLabel.className = `task-note-summary-label${noteLinesVisible ? " line-dots" : " ellipsis"}`;
    notesSummaryLabel.dataset.action = "toggle-notes-field-row";
    notesSummaryLabel.style.setProperty(
      "--note-visible-lines",
      String(getVisibleNoteLineCount(task.notes, noteLinesVisible ? "all" : "first"))
    );
    if (noteLinesVisible) {
      notesSummaryLabel.replaceChildren(createNoteLineTicks(getVisibleNoteLineCount(task.notes, "all")));
    } else {
      notesSummaryLabel.innerHTML = `
        ${iconSvg("ellipsis", "note-ellipsis-icon")}
      `;
    }
    taskContent.append(notesSummaryLabel);

    const notesSummary = document.createElement("div");
    notesSummary.className = "task-note-summary";
    notesSummary.dataset.action = "toggle-notes-field-row";
    notesSummary.style.setProperty("--note-editor-width", `${getNotesTextWidth(task.notes, "longest")}px`);
    notesSummary.style.setProperty("--note-first-line-width", `${getNotesTextWidth(task.notes, "first")}px`);

    if (task.notesOpen && task.notesFieldOpen !== false) {
      const notes = document.createElement("textarea");
      notes.className = "task-notes inline-notes";
      notes.dataset.action = "notes";
      notes.placeholder = "";
      disableMobileAutofill(notes);
      notes.spellcheck = false;
      notes.value = task.notes || "";
      notes.rows = 1;
      notesSummary.append(notes);
      requestAnimationFrame(() => resizeNotesField(notes));
    } else if (task.notesOpen && firstNoteLine) {
      const notesPreview = document.createElement("textarea");
      notesPreview.className = "task-notes note-preview";
      notesPreview.dataset.action = "open-notes-field";
      notesPreview.setAttribute("aria-label", "Edit notes");
      notesPreview.readOnly = true;
      disableMobileAutofill(notesPreview);
      notesPreview.spellcheck = false;
      notesPreview.value = hasHiddenNoteLines(task.notes) ? `${firstNoteLine}...` : firstNoteLine;
      notesPreview.rows = 1;
      notesSummary.append(notesPreview);
      requestAnimationFrame(() => resizeNotesField(notesPreview));
    } else if (task.notesOpen) {
      const notesHint = document.createElement("textarea");
      notesHint.className = "task-notes note-preview empty";
      notesHint.dataset.action = "open-notes-field";
      notesHint.setAttribute("aria-label", "Add notes");
      notesHint.readOnly = true;
      disableMobileAutofill(notesHint);
      notesHint.spellcheck = false;
      notesHint.value = "";
      notesHint.rows = 1;
      notesSummary.append(notesHint);
      requestAnimationFrame(() => resizeNotesField(notesHint));
    }

    if (task.notesOpen) {
      taskContent.append(notesSummary);
    }
  }

  if (task.dueDate) {
    const dueMeta = collapsedMeta || document.createElement("div");
    dueMeta.className = collapsedMeta ? dueMeta.className : "task-due-meta";

    const dueDateGroup = document.createElement("span");
    dueDateGroup.className = "due-pill-group";

    const dueDate = document.createElement("button");
    dueDate.className = "due-date-pill";
    dueDate.type = "button";
    dueDate.title = "Edit due date";
    dueDate.textContent = formatDueDate(task.dueDate);
    if (task.notesOpen) {
      dueDate.dataset.action = "open-due-date";
    }

    dueDateGroup.append(dueDate);

    if (task.notesOpen) {
      const clearDueDate = document.createElement("button");
      clearDueDate.className = "pill-clear";
      clearDueDate.type = "button";
      clearDueDate.dataset.action = "clear-due-date";
      clearDueDate.setAttribute("aria-label", "Clear due date");
      clearDueDate.textContent = "x";
      dueDateGroup.append(clearDueDate);
    }

    dueMeta.append(dueDateGroup);

    if (task.dueTime) {
      const dueTimeGroup = document.createElement("span");
      dueTimeGroup.className = "due-pill-group";

      const dueTime = document.createElement("button");
      dueTime.className = "due-time-pill";
      dueTime.type = "button";
      dueTime.title = "Edit due time";
      dueTime.textContent = formatDueTime(task.dueTime);
      if (task.notesOpen) {
        dueTime.dataset.action = "open-due-time";
      }

      dueTimeGroup.append(dueTime);

      if (task.notesOpen) {
        const clearDueTime = document.createElement("button");
        clearDueTime.className = "pill-clear";
        clearDueTime.type = "button";
        clearDueTime.dataset.action = "clear-due-time";
        clearDueTime.setAttribute("aria-label", "Clear due time");
        clearDueTime.textContent = "x";
        dueTimeGroup.append(clearDueTime);
      }

      dueMeta.append(dueTimeGroup);
    }

    if (task.notesOpen && !task.dueTime) {
      const dueTimeButton = document.createElement("button");
      dueTimeButton.className = "due-time-control";
      dueTimeButton.type = "button";
      dueTimeButton.dataset.action = "open-due-time";
      dueTimeButton.setAttribute("aria-label", "Add time");
      dueTimeButton.title = "Add time";
      dueTimeButton.innerHTML = iconSvg("clock");
      dueMeta.append(dueTimeButton);
    }

    if (task.notesOpen) {
      dueMeta.append(createTagPlaceholderPill());
    }

    if (!collapsedMeta) {
      titleLine.append(dueMeta);
    }
  }

  if (collapsedMeta && childTasks.length > 0) {
    const subtaskCount = document.createElement("span");
    subtaskCount.className = "task-subtask-count due-meta-pill";
    subtaskCount.textContent = `+${childTasks.length}`;
    collapsedMeta.append(subtaskCount);
  }

  if (task.notesOpen && !task.dueDate) {
    const detailTools = document.createElement("div");
    detailTools.className = "detail-tools";

    const addDate = document.createElement("button");
    addDate.className = "detail-tool-button";
    addDate.type = "button";
    addDate.dataset.action = "open-due-date";
    addDate.setAttribute("aria-label", "Add due date");
    addDate.title = "Add due date";
    addDate.innerHTML = iconSvg("calendar");

    const addTime = document.createElement("button");
    addTime.className = "detail-tool-button";
    addTime.type = "button";
    addTime.dataset.action = "open-due-time";
    addTime.setAttribute("aria-label", "Add due time");
    addTime.title = "Add due time";
    addTime.innerHTML = iconSvg("clock");

    detailTools.append(addDate, addTime, createTagPlaceholderPill());
    titleLine.append(detailTools);
  }

  if (task.notesOpen) {
    const notesPanel = document.createElement("div");
    notesPanel.className = "task-notes-panel";

    const subtaskForm = document.createElement("form");
    subtaskForm.className = "subtask-form";
    subtaskForm.innerHTML = `
      <label class="sr-only">New sub-task</label>
      <input type="text" placeholder="new sub-task" maxlength="240" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" data-lpignore="true" data-form-type="other">
      <button type="submit" aria-label="Add sub-task">
        ${iconSvg("enter", "enter-glyph")}
      </button>
    `;
    subtaskForm.classList.add("notes-panel-main");
    notesPanel.append(subtaskForm);

    const subtaskList = document.createElement("ul");
    subtaskList.className = "subtask-list";
    if (isTimedCompletionStackingActive()) {
      renderTaskStack(subtaskList, childTasks, category, depth + 1, task.id);
    } else {
      childTasks.forEach((subtask) => {
        subtaskList.append(createTaskElement(subtask, category, depth + 1, task.id));
      });
    }
    subtaskList.classList.add("notes-panel-main");
    notesPanel.append(subtaskList);

    item.append(notesPanel);
  }

  titleLine.append(notesIndicator);
  item.append(taskControls, taskContent);

  if (appState.showTaskDeleteButtons) {
    const deleteButton = document.createElement("button");
    deleteButton.className = "icon-button delete";
    deleteButton.type = "button";
    deleteButton.innerHTML = iconSvg("trash");
    deleteButton.dataset.action = "delete";
    deleteButton.setAttribute("aria-label", `Delete ${task.title}`);
    item.append(deleteButton);
  }

  return item;
}

function shouldShowTaskReorderHandles() {
  if (isDueCategoryActive()) return false;
  return appState.showTaskReorderHandles !== false;
}

function shouldShowTaskCheckboxes() {
  if (isDueCategoryActive()) return true;
  return appState.showTaskCheckboxes !== false;
}

function isTimedCompletionStackingActive() {
  return appState.timedCompletionEnabled && shouldShowTaskCheckboxes();
}

function getTimedCompletionSeconds() {
  return normalizeTimedCompletionSeconds(appState.timedCompletionSeconds);
}

function normalizeTimedCompletionSeconds(value) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed)) return defaultTimedCompletionSeconds;
  return Math.min(maxTimedCompletionSeconds, Math.max(minTimedCompletionSeconds, parsed));
}

function handleTaskCompletionToggle(category, taskId, checked) {
  updateTask(category, taskId, (task) => {
    if (!checked) {
      task.completed = false;
      delete task.completedAt;
      clearTaskCompletionPending(task);
      return;
    }

    if (isTimedCompletionStackingActive() && !task.completed) {
      const delaySeconds = getTimedCompletionSeconds();
      if (delaySeconds === 0) {
        task.completed = true;
        task.completedAt = Date.now();
        clearTaskCompletionPending(task);
        return;
      }

      task.completed = false;
      delete task.completedAt;
      task.completionPendingAt = Date.now();
      task.completionDelaySeconds = delaySeconds;
      return;
    }

    task.completed = true;
    task.completedAt = Date.now();
    clearTaskCompletionPending(task);
  });
}

function clearTaskCompletionPending(task) {
  delete task.completionPendingAt;
  delete task.completionDelaySeconds;
}

function isTaskCompletionPending(task) {
  return Number.isFinite(task.completionPendingAt) && Number.isFinite(task.completionDelaySeconds);
}

function getTaskCompletionRemainingMs(task) {
  if (!isTaskCompletionPending(task)) return getTimedCompletionSeconds() * 1000;
  const endsAt = task.completionPendingAt + task.completionDelaySeconds * 1000;
  return Math.max(0, endsAt - Date.now());
}

function clearCompletionTimers() {
  completionTimers.forEach((timerId) => window.clearTimeout(timerId));
  completionTimers = new Map();
}

function scheduleAllPendingCompletions() {
  appState.categories.forEach((category) => {
    flattenTasks(category.tasks).forEach((task) => schedulePendingCompletion(category, task));
  });
}

function schedulePendingCompletion(category, task) {
  if (!isTaskCompletionPending(task)) return;

  const timerKey = `${category.id}:${task.id}`;
  const completeTask = () => completePendingTask(category.id, task.id);
  const remainingMs = getTaskCompletionRemainingMs(task);
  const timerId = window.setTimeout(completeTask, Math.max(0, remainingMs));
  completionTimers.set(timerKey, timerId);
}

function completePendingTask(categoryId, taskId) {
  const category = appState.categories.find((item) => item.id === categoryId);
  if (!category) return;

  let didComplete = false;
  updateTask(category, taskId, (task) => {
    if (!isTaskCompletionPending(task) || task.completed) return;
    task.completed = true;
    task.completedAt = Date.now();
    clearTaskCompletionPending(task);
    didComplete = true;
  });

  if (didComplete) saveAndRender();
}

function clearPendingCompletions(categories) {
  categories.forEach((category) => {
    flattenTasks(category.tasks).forEach(clearTaskCompletionPending);
  });
}

function createTagPlaceholderPill() {
  const tagPill = document.createElement("button");
  tagPill.className = "tag-placeholder-pill";
  tagPill.type = "button";
  tagPill.setAttribute("aria-label", "Add tag");
  tagPill.title = "Add tag";
  tagPill.innerHTML = `
    ${iconSvg("tag", "tag-placeholder-icon")}
    ${iconSvg("plus", "tag-placeholder-plus")}
  `;
  return tagPill;
}

function createNoteLineTicks(lineCount) {
  const ticks = document.createElement("span");
  ticks.className = "note-line-ticks";
  ticks.setAttribute("aria-hidden", "true");

  for (let index = 0; index < Math.max(1, lineCount); index += 1) {
    const tick = document.createElement("span");
    ticks.append(tick);
  }

  return ticks;
}

function toggleTaskNotes(category, taskId, anchorElement = null) {
  updateTask(category, taskId, (task) => {
    task.notesOpen = !task.notesOpen;
    if (task.notesOpen && task.notesFieldOpen === undefined) {
      task.notesFieldOpen = Boolean(task.notes);
    }
    if (task.notesOpen && !task.notes) {
      task.notesFieldOpen = false;
    }
  });
  saveAndRender();
}

function collapseTaskTierForReorder(category, parentId) {
  const taskList = getTaskListForParent(category, parentId);
  taskList?.forEach((task) => {
    task.notesOpen = false;
    task.notesFieldOpen = false;
  });
}

function startTaskDrag(event, dragHandle) {
  if (isDueCategoryActive()) return;
  if (event.button !== 0 && event.pointerType !== "touch") return;

  let taskItem = dragHandle.closest(".task-item");
  let container = taskItem?.parentElement;
  let activeDragHandle = dragHandle;
  if (!taskItem || !container) return;

  event.preventDefault();
  event.stopPropagation();

  if (appState.autoCollapseOnReorder !== false) {
    const taskId = taskItem.dataset.id;
    const parentId = taskItem.dataset.parentId || "";
    const category = getTaskCategoryFromElement(taskItem);
    collapseTaskTierForReorder(category, parentId);
    saveState();
    renderTasks();
    taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
    container = taskItem?.parentElement;
    activeDragHandle = taskItem?.querySelector(".task-handle");
    if (!taskItem || !container) return;
  }

  const category = getTaskCategoryFromElement(taskItem);
  taskDragState = {
    categoryId: category.id,
    parentId: taskItem.dataset.parentId || "",
    taskId: taskItem.dataset.id,
    taskItem,
    container,
    dropContainer: container,
    dropParentId: taskItem.dataset.parentId || "",
    indicator: createTaskDropIndicator(taskItem),
    initialIndicators: null,
    initialIndicatorsVisible: false,
    nestHoverTaskId: null,
    nestHoverTimer: null,
    nestHoverIndicator: null,
    gutterHoverTimer: null,
    gutterHoverIndicator: null,
    gutterHoverTargetId: null,
    nestedDropTaskId: null,
    focusContextId: null,
    pendingFocusContextId: null,
    autoOpenedNestTaskId: null,
    scrollFrame: null,
    scrollLastFrameTime: null,
    scrollSpeed: 0,
    previousClientY: event.clientY,
    lastClientX: event.clientX,
    lastClientY: event.clientY,
    startX: event.clientX,
    startY: event.clientY,
    moved: false
  };

  activeDragHandle?.setPointerCapture?.(event.pointerId);
  taskItem.classList.add("drag-grabbed");
  placeInitialTaskDropIndicators();
  setTaskFocusContext(taskItem.dataset.parentId || "", false);
  updateTaskDragScrollAffordance();
  document.body.classList.add("task-drag-active");
  window.addEventListener("pointermove", handleTaskDragMove, { passive: false });
  window.addEventListener("pointerup", finishTaskDrag, { once: true });
  window.addEventListener("pointercancel", cancelTaskDrag, { once: true });
}

function handleTaskDragMove(event) {
  if (!taskDragState) return;

  event.preventDefault();
  taskDragState.previousClientY = taskDragState.lastClientY;
  taskDragState.lastClientX = event.clientX;
  taskDragState.lastClientY = event.clientY;
  updateTaskDragAutoScroll(event.clientY);
  const distance = Math.hypot(event.clientX - taskDragState.startX, event.clientY - taskDragState.startY);
  if (distance > 4) {
    taskDragState.moved = true;
    taskDragState.taskItem.classList.add("dragging");
  }

  if (!taskDragState.moved) return;

  updateTaskDragDestination(event);
}

function updateTaskDragDestination(event = null) {
  if (!taskDragState?.moved) return;
  const dragEvent = event || {
    clientX: taskDragState.lastClientX,
    clientY: taskDragState.lastClientY
  };

  if (trackGutterFocusContextTarget(dragEvent)) return;

  if (trackNestedTaskDropTarget(dragEvent)) return;

  const focusContainer = getActiveFocusContextContainer();
  const focusParentId = getActiveFocusContextId();
  if (!focusContainer) return;

  const originalAwareTarget = getOriginalAwareTaskDropTarget(focusContainer, focusParentId, dragEvent.clientY);
  if (originalAwareTarget === undefined) return;

  if (isOriginalTaskDropTarget(focusContainer, originalAwareTarget)) {
    placeInitialTaskDropIndicators();
    taskDragState.indicator.remove();
    return;
  }

  clearInitialTaskDropIndicators();
  placeTaskDropIndicatorAt(focusContainer, focusParentId, originalAwareTarget);
}

function placeInitialTaskDropIndicators() {
  if (!taskDragState) return;

  const { container, taskItem } = taskDragState;
  clearInitialTaskDropIndicators();
  const initialIndicators = createTaskInitialDropIndicators(taskItem);
  taskDragState.initialIndicators = initialIndicators;
  if (getAdjacentTaskElement(taskItem, "up")) {
    container.insertBefore(initialIndicators.before, taskItem);
  } else {
    initialIndicators.before.remove();
  }
  container.insertBefore(initialIndicators.after, taskItem.nextSibling);
  taskDragState.initialIndicatorsVisible = true;
}

function clearInitialTaskDropIndicators() {
  if (!taskDragState) return;

  taskDragState.initialIndicators?.before?.remove();
  taskDragState.initialIndicators?.after?.remove();
  taskDragState.initialIndicators = null;
  taskDragState.initialIndicatorsVisible = false;
}

function updateTaskDragAutoScroll(clientY) {
  if (!taskDragState) return;

  updateTaskDragScrollAffordance();
  const rect = list.getBoundingClientRect();
  const canScrollUp = list.scrollTop > 0;
  const canScrollDown = list.scrollTop + list.clientHeight < list.scrollHeight - 1;
  let speed = 0;

  if (canScrollUp && clientY >= rect.top && clientY <= rect.top + taskDragScrollZone) {
    const depth = (rect.top + taskDragScrollZone - clientY) / taskDragScrollZone;
    speed = -taskDragScrollMaxSpeed * clampUnit(depth);
  } else if (canScrollDown && clientY <= rect.bottom && clientY >= rect.bottom - taskDragScrollZone) {
    const depth = (clientY - (rect.bottom - taskDragScrollZone)) / taskDragScrollZone;
    speed = taskDragScrollMaxSpeed * clampUnit(depth);
  }

  taskDragState.scrollSpeed = speed;
  if (speed) {
    startTaskDragAutoScroll();
  } else {
    stopTaskDragAutoScrollFrame();
  }
}

function startTaskDragAutoScroll() {
  if (!taskDragState || taskDragState.scrollFrame) return;

  taskDragState.scrollLastFrameTime = null;
  taskDragState.scrollFrame = window.requestAnimationFrame(runTaskDragAutoScroll);
}

function runTaskDragAutoScroll(timestamp) {
  if (!taskDragState) return;

  const speed = taskDragState.scrollSpeed;
  if (!speed) {
    stopTaskDragAutoScrollFrame();
    updateTaskDragScrollAffordance();
    return;
  }

  const previousTop = list.scrollTop;
  const elapsed = taskDragState.scrollLastFrameTime
    ? Math.min(32, timestamp - taskDragState.scrollLastFrameTime)
    : 16;
  taskDragState.scrollLastFrameTime = timestamp;
  list.scrollTop += speed * (elapsed / 16);
  updateTaskDragScrollAffordance();

  const hitTop = speed < 0 && list.scrollTop <= 0;
  const hitBottom = speed > 0 && list.scrollTop + list.clientHeight >= list.scrollHeight - 1;
  if (list.scrollTop === previousTop || hitTop || hitBottom) {
    taskDragState.scrollSpeed = 0;
    stopTaskDragAutoScrollFrame();
    return;
  }

  updateTaskDragDestination();
  taskDragState.scrollFrame = window.requestAnimationFrame(runTaskDragAutoScroll);
}

function stopTaskDragAutoScrollFrame() {
  if (!taskDragState?.scrollFrame) return;

  window.cancelAnimationFrame(taskDragState.scrollFrame);
  taskDragState.scrollFrame = null;
  taskDragState.scrollLastFrameTime = null;
}

function stopTaskDragAutoScroll() {
  if (taskDragState) {
    taskDragState.scrollSpeed = 0;
    stopTaskDragAutoScrollFrame();
  }
  taskListWrap?.classList.remove("drag-scroll-up", "drag-scroll-down");
}

function updateTaskDragScrollAffordance() {
  const canScrollUp = list.scrollTop > 0;
  const canScrollDown = list.scrollTop + list.clientHeight < list.scrollHeight - 1;
  taskListWrap?.classList.toggle("drag-scroll-up", Boolean(taskDragState && canScrollUp));
  taskListWrap?.classList.toggle("drag-scroll-down", Boolean(taskDragState && canScrollDown));
}

function clampUnit(value) {
  return Math.max(0, Math.min(1, value));
}

function getOriginalAwareTaskDropTarget(container, parentId, clientY) {
  if (!taskDragState) return undefined;

  const taskItems = [...container.children].filter((child) =>
    isTaskDragSibling(child, container, parentId)
  );
  if (!taskItems.length) return null;

  const firstRect = taskItems[0].getBoundingClientRect();
  if (clientY < firstRect.top) return taskItems[0];

  for (let index = 0; index < taskItems.length; index += 1) {
    const item = taskItems[index];
    const rect = item.getBoundingClientRect();
    if (clientY >= rect.top && clientY <= rect.bottom) return undefined;

    const nextItem = taskItems[index + 1];
    if (!nextItem) {
      return clientY > rect.bottom ? null : undefined;
    }

    const nextRect = nextItem.getBoundingClientRect();
    if (clientY > rect.bottom && clientY < nextRect.top) return nextItem;
  }

  return undefined;
}

function isOriginalTaskDropTarget(container, target) {
  if (!taskDragState) return false;
  if (container !== taskDragState.container) return false;
  const originalNextTask = getAdjacentTaskElement(taskDragState.taskItem, "down");
  return (
    target === taskDragState.taskItem ||
    target === originalNextTask ||
    (!originalNextTask && target === null)
  );
}

function trackNestedTaskDropTarget(event) {
  if (!taskDragState) return false;

  let targetItem = getTaskItemAtDragPoint(event);
  if (collapseAutoOpenedNestIfExited(event)) {
    targetItem = getTaskItemAtDragPoint(event);
  }
  if (!isValidNestDropTarget(targetItem) || !isTaskInActiveFocusContext(targetItem)) {
    clearTaskNestHover();
    return false;
  }

  const isContentHover = isTaskContentDragHover(event, targetItem);
  if (
    taskDragState.nestedDropTaskId === targetItem.dataset.id &&
    isUnlockedNestedDropArea(event, targetItem)
  ) {
    const childList = getTaskChildListElement(targetItem);
    if (childList) {
      placeTaskDropIndicator(childList, targetItem.dataset.id, event.clientY);
      return true;
    }
  }

  if (!isContentHover) {
    clearTaskNestHover();
  }

  placeTaskDropIndicator(targetItem.parentElement, getActiveFocusContextId(), event.clientY);
  if (isContentHover) {
    queueNestedTaskDrop(targetItem);
  }
  return true;
}

function getTaskItemAtDragPoint(event) {
  if (!taskDragState) return null;

  const hoveredElement = document.elementFromPoint(event.clientX, event.clientY);
  const hoveredItem = hoveredElement?.closest?.(".task-item");
  if (hoveredItem) return hoveredItem;

  const verticallyAlignedItems = [...list.querySelectorAll(".task-item")]
    .filter((item) => {
      if (item.dataset.id === taskDragState.taskId) return false;
      if (item.dataset.categoryId !== taskDragState.categoryId) return false;
      const rect = item.getBoundingClientRect();
      return event.clientY >= rect.top && event.clientY <= rect.bottom;
    })
    .sort((first, second) => {
      const firstDepth = Number(first.dataset.depth || 0);
      const secondDepth = Number(second.dataset.depth || 0);
      return secondDepth - firstDepth;
    });

  return verticallyAlignedItems[0] || null;
}

function trackGutterFocusContextTarget(event) {
  if (!taskDragState || !getActiveFocusContextId()) return false;
  const gutterTarget = getGutterFocusContextTarget(event);
  if (!gutterTarget) {
    clearGutterFocusContextHover();
    return false;
  }

  queueGutterFocusContextDrop(gutterTarget);
  return true;
}

function getGutterFocusContextTarget(event) {
  const activeContextId = getActiveFocusContextId();
  if (!activeContextId) return null;

  if (isPointInsideTopLevelGutter(event)) {
    return { indicator: taskTierProgress, targetContextId: "" };
  }

  return null;
}

function isPointInsideTopLevelGutter(event) {
  if (!taskListWrap?.classList.contains("task-reorder-enabled")) return false;

  const rect = taskListWrap.getBoundingClientRect();
  const gutterWidth = Number.parseFloat(getComputedStyle(taskListWrap).paddingLeft) || 0;
  return (
    event.clientX >= rect.left &&
    event.clientX <= rect.left + gutterWidth &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom
  );
}

function queueGutterFocusContextDrop(gutterTarget) {
  if (!taskDragState || taskDragState.gutterHoverTimer) return;
  if (!gutterTarget || gutterTarget.targetContextId === getActiveFocusContextId()) return;

  clearTaskNestHover();
  taskDragState.gutterHoverIndicator = gutterTarget.indicator;
  taskDragState.gutterHoverTargetId = gutterTarget.targetContextId;
  beginTaskFocusContextTransition(gutterTarget.targetContextId);
  gutterTarget.indicator?.classList.add("nest-dwell-filling");
  gutterTarget.indicator && (gutterTarget.indicator.style.animationDuration = `${taskNestHoverDelay}ms`);
  taskDragState.gutterHoverTimer = window.setTimeout(() => {
    openGutterFocusContext();
  }, taskNestHoverDelay);
}

function openGutterFocusContext() {
  if (!taskDragState) return;

  const targetContextId = taskDragState.gutterHoverTargetId || "";
  taskDragState.gutterHoverIndicator?.classList.remove("nest-dwell-filling");
  taskDragState.gutterHoverTimer = null;
  taskDragState.gutterHoverIndicator = null;
  taskDragState.gutterHoverTargetId = null;
  setTaskFocusContext(targetContextId, false);
  taskDragState.nestedDropTaskId = null;
  taskDragState.autoOpenedNestTaskId = null;
  updateTaskDragDestination();
}

function clearGutterFocusContextHover() {
  if (!taskDragState?.gutterHoverTimer) return;

  window.clearTimeout(taskDragState.gutterHoverTimer);
  taskDragState.gutterHoverTimer = null;
  const pendingContextId = taskDragState.gutterHoverTargetId || "";
  taskDragState.gutterHoverIndicator?.classList.remove("nest-dwell-filling");
  taskDragState.gutterHoverIndicator = null;
  taskDragState.gutterHoverTargetId = null;
  if ((taskDragState.pendingFocusContextId || "") === pendingContextId) {
    clearTaskFocusContextVisual(pendingContextId);
    setTaskFocusContext(taskDragState.focusContextId || "", false);
  }
}

function isTaskContentDragHover(event, targetItem) {
  if (!targetItem) return false;

  const titleLine = targetItem.querySelector(":scope > .task-content > .task-title-line, :scope > .task-title-line");
  if (!titleLine) return false;

  const rect = titleLine.getBoundingClientRect();
  return (
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom
  );
}

function getActiveFocusContextId() {
  return taskDragState?.focusContextId || "";
}

function getActiveFocusContextContainer() {
  if (!taskDragState) return null;

  const contextId = getActiveFocusContextId();
  if (!contextId) return list;

  const contextItem = list.querySelector(`.task-item[data-id="${CSS.escape(contextId)}"]`);
  return contextItem ? getTaskChildListElement(contextItem) : null;
}

function isTaskInActiveFocusContext(taskItem) {
  if (!taskDragState || !taskItem) return false;
  return (taskItem.dataset.parentId || "") === getActiveFocusContextId();
}

function isUnlockedNestedDropArea(event, targetItem) {
  if (!targetItem) return false;

  const titleLine = targetItem.querySelector(":scope > .task-content > .task-title-line, :scope > .task-title-line");
  const titleRect = titleLine?.getBoundingClientRect();
  if (titleRect && event.clientY >= titleRect.top && event.clientY <= titleRect.bottom) {
    return isTaskContentDragHover(event, targetItem);
  }

  const rect = targetItem.getBoundingClientRect();
  return (
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom
  );
}

function queueNestedTaskDrop(targetItem) {
  if (!taskDragState) return;
  const targetTaskId = targetItem.dataset.id;
  if (taskDragState.nestHoverTaskId === targetTaskId) return;

  clearTaskNestHover();
  taskDragState.nestHoverTaskId = targetTaskId;
  taskDragState.nestHoverIndicator = createTaskNestHoverIndicator(targetItem);
  taskDragState.nestHoverTimer = window.setTimeout(() => {
    openNestedTaskDropTarget(targetTaskId);
  }, taskNestHoverDelay);
}

function openNestedTaskDropTarget(targetTaskId) {
  if (!taskDragState || taskDragState.nestHoverTaskId !== targetTaskId) return;

  let targetItem = list.querySelector(`.task-item[data-id="${CSS.escape(targetTaskId)}"]`);
  if (!isValidNestDropTarget(targetItem)) return;

  targetItem = openTaskForNestedDrop(targetItem);
  const childList = getTaskChildListElement(targetItem);
  if (!childList) return;

  window.clearTimeout(taskDragState.nestHoverTimer);
  taskDragState.nestHoverIndicator?.classList.remove("nest-dwell-filling");
  taskDragState.nestHoverTimer = null;
  taskDragState.nestHoverIndicator = null;
  setTaskFocusContext(targetTaskId, false);
  taskDragState.nestedDropTaskId = targetTaskId;
  placeTaskDropIndicator(childList, targetItem.dataset.id, taskDragState.lastClientY);
}

function collapseAutoOpenedNestIfExited(event) {
  if (!taskDragState?.autoOpenedNestTaskId) return false;

  const openedTaskId = taskDragState.autoOpenedNestTaskId;
  const openedItem = list.querySelector(`.task-item[data-id="${CSS.escape(openedTaskId)}"]`);
  if (!openedItem) {
    setTaskFocusContext(taskDragState.parentId || "", true);
    taskDragState.autoOpenedNestTaskId = null;
    taskDragState.nestedDropTaskId = null;
    return false;
  }

  const hoveredElement = document.elementFromPoint(event.clientX, event.clientY);
  if (hoveredElement && openedItem.contains(hoveredElement)) return false;

  const rect = openedItem.getBoundingClientRect();
  if (event.clientY >= rect.top && event.clientY <= rect.bottom) return false;

  collapseAutoOpenedNestedTask(getTaskDragDirection());
  return true;
}

function clearTaskNestHover() {
  if (!taskDragState) return;

  window.clearTimeout(taskDragState.nestHoverTimer);
  taskDragState.nestHoverIndicator?.classList.remove("nest-dwell-filling");
  if (taskDragState.pendingFocusContextId) {
    clearTaskFocusContextVisual(taskDragState.pendingFocusContextId);
    setTaskFocusContext(taskDragState.focusContextId || "", false);
  }
  taskDragState.nestHoverTaskId = null;
  taskDragState.nestHoverTimer = null;
  taskDragState.nestHoverIndicator = null;
  taskDragState.pendingFocusContextId = null;
  if (!taskDragState.nestedDropTaskId) {
    setTaskFocusContext(taskDragState.focusContextId || "", false);
  }
}

function createTaskNestHoverIndicator(targetItem) {
  const handle = targetItem.querySelector(":scope > .task-controls > .task-handle");
  if (!handle) return null;

  handle.classList.remove("nest-tier-focused", "nest-tier-draining");
  handle.classList.add("nest-dwell-filling");
  handle.style.animationDuration = `${taskNestHoverDelay}ms`;
  beginTaskFocusContextTransition(targetItem.dataset.id);
  return handle;
}

function beginTaskFocusContextTransition(nextContextId) {
  if (!taskDragState) return;
  if ((taskDragState.focusContextId || "") === nextContextId) return;

  drainTaskFocusContext(taskDragState.focusContextId || "");
  taskDragState.pendingFocusContextId = nextContextId;
}

function setTaskFocusContext(contextId, animate = true) {
  if (!taskDragState) return;

  const nextContextId = contextId || "";
  const previousContextId = taskDragState.focusContextId || "";
  if (previousContextId && previousContextId !== nextContextId) {
    animate ? drainTaskFocusContext(previousContextId) : clearTaskFocusContextVisual(previousContextId);
  } else if (!previousContextId && previousContextId !== nextContextId) {
    animate ? drainTaskFocusContext("") : clearTaskFocusContextVisual("");
  }

  taskDragState.focusContextId = nextContextId;
  taskDragState.pendingFocusContextId = null;
  fillTaskFocusContext(nextContextId);
}

function fillTaskFocusContext(contextId) {
  const indicator = getTaskFocusContextIndicator(contextId);
  if (!indicator) return;

  indicator.classList.remove("nest-tier-draining", "nest-dwell-filling");
  indicator.classList.add("nest-tier-focused");
}

function drainTaskFocusContext(contextId) {
  const indicator = getTaskFocusContextIndicator(contextId);
  if (!indicator) return;

  indicator.classList.remove("nest-tier-focused", "nest-dwell-filling");
  indicator.classList.add("nest-tier-draining");
  indicator.style.animationDuration = `${taskNestHoverDelay}ms`;
  window.setTimeout(() => {
    indicator.classList.remove("nest-tier-draining");
  }, taskNestHoverDelay);
}

function clearTaskFocusContextVisual(contextId) {
  const indicator = getTaskFocusContextIndicator(contextId);
  indicator?.classList.remove("nest-dwell-filling", "nest-tier-focused", "nest-tier-draining");
}

function clearTaskFocusContext() {
  if (!taskDragState) return;

  window.clearTimeout(taskDragState.gutterHoverTimer);
  taskDragState.gutterHoverTimer = null;
  taskDragState.gutterHoverIndicator?.classList.remove("nest-dwell-filling");
  taskDragState.gutterHoverIndicator = null;
  taskDragState.gutterHoverTargetId = null;
  clearTaskFocusContextVisual(taskDragState.focusContextId || "");
  clearTaskFocusContextVisual(taskDragState.pendingFocusContextId || "");
  taskDragState.focusContextId = null;
  taskDragState.pendingFocusContextId = null;
}

function getTaskFocusContextIndicator(contextId) {
  if (!contextId) return taskTierProgress;

  return list.querySelector(`.task-item[data-id="${CSS.escape(contextId)}"] > .task-controls > .task-handle`);
}

function placeTaskDropIndicator(container, parentId, clientY) {
  if (!taskDragState) return undefined;

  const insertionTarget = getTaskDropInsertionTarget(container, parentId, clientY);
  if (insertionTarget === undefined) return;

  placeTaskDropIndicatorAt(container, parentId, insertionTarget);
}

function placeTaskDropIndicatorAt(container, parentId, insertionTarget) {
  if (!taskDragState) return;

  container.insertBefore(taskDragState.indicator, insertionTarget);
  taskDragState.dropContainer = container;
  taskDragState.dropParentId = parentId;
}

function getTaskDropInsertionTarget(container, parentId, clientY) {
  if (!taskDragState) return undefined;

  const siblingItems = [...container.children].filter((child) =>
    isValidTaskDropTarget(child, container, parentId)
  );
  if (!siblingItems.length) return null;

  const firstRect = siblingItems[0].getBoundingClientRect();
  if (clientY < firstRect.top) return siblingItems[0];

  for (let index = 0; index < siblingItems.length; index += 1) {
    const item = siblingItems[index];
    const rect = item.getBoundingClientRect();
    if (clientY >= rect.top && clientY <= rect.bottom) return undefined;

    const nextItem = siblingItems[index + 1];
    if (!nextItem) {
      return clientY > rect.bottom ? null : undefined;
    }

    const nextRect = nextItem.getBoundingClientRect();
    if (clientY > rect.bottom && clientY < nextRect.top) return nextItem;
  }

  return undefined;
}

function isTaskDragSibling(targetItem, container, parentId) {
  return (
    taskDragState &&
    targetItem &&
    targetItem.matches?.(".task-item") &&
    targetItem.parentElement === container &&
    targetItem.dataset.categoryId === taskDragState.categoryId &&
    (targetItem.dataset.parentId || "") === parentId
  );
}

function isValidTaskDropTarget(targetItem, container = taskDragState?.container, parentId = taskDragState?.parentId) {
  return (
    isTaskDragSibling(targetItem, container, parentId) &&
    targetItem !== taskDragState.taskItem &&
    !targetItem.matches?.(".task-drop-indicator")
  );
}

function isValidNestDropTarget(targetItem) {
  if (!taskDragState || !targetItem) return false;
  if (targetItem.dataset.id === taskDragState.taskId) return false;
  if (targetItem.dataset.categoryId !== taskDragState.categoryId) return false;

  const category = appState.categories.find((item) => item.id === taskDragState.categoryId);
  const draggedTask = findTask(category?.tasks || [], taskDragState.taskId);
  return draggedTask ? !findTask(draggedTask.subtasks || [], targetItem.dataset.id) : false;
}

function openTaskForNestedDrop(targetItem) {
  if (!taskDragState) return targetItem;

  const category = appState.categories.find((item) => item.id === taskDragState.categoryId);
  const targetTask = findTask(category?.tasks || [], targetItem.dataset.id);
  if (!targetTask || targetTask.notesOpen) return targetItem;

  mutateTaskOpenStateForDrag(targetTask.id, () => {
    targetTask.notesOpen = true;
    if (targetTask.notesFieldOpen === undefined || !targetTask.notes) {
      targetTask.notesFieldOpen = false;
    }
  });
  taskDragState.autoOpenedNestTaskId = targetTask.id;
  return list.querySelector(`.task-item[data-id="${CSS.escape(targetTask.id)}"]`) || targetItem;
}

function collapseAutoOpenedNestedTask(direction = "down") {
  if (!taskDragState?.autoOpenedNestTaskId) return;

  const taskId = taskDragState.autoOpenedNestTaskId;
  const category = appState.categories.find((item) => item.id === taskDragState.categoryId);
  const task = findTask(category?.tasks || [], taskId);
  if (!task) {
    taskDragState.autoOpenedNestTaskId = null;
    taskDragState.nestedDropTaskId = null;
    return;
  }

  mutateTaskOpenStateForDrag(taskId, () => {
    task.notesOpen = false;
  });
  setTaskFocusContext(taskDragState.parentId || "", true);
  taskDragState.autoOpenedNestTaskId = null;
  taskDragState.nestedDropTaskId = null;
}

function mutateTaskOpenStateForDrag(taskId, mutator) {
  const anchor = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  const anchorTop = anchor?.getBoundingClientRect().top;

  mutator();
  saveState();
  renderTasks();
  refreshTaskDragElements();

  if (anchor?.dataset?.id && Number.isFinite(anchorTop)) {
    const newAnchor = list.querySelector(`.task-item[data-id="${CSS.escape(anchor.dataset.id)}"]`);
    if (newAnchor) {
      list.scrollTop += newAnchor.getBoundingClientRect().top - anchorTop;
    }
  }
}

function getAdjacentTaskElement(item, direction) {
  let sibling = direction === "up" ? item.previousElementSibling : item.nextElementSibling;
  while (sibling) {
    if (sibling.matches?.(".task-item")) return sibling;
    sibling = direction === "up" ? sibling.previousElementSibling : sibling.nextElementSibling;
  }
  return null;
}

function getTaskDragDirection() {
  if (!taskDragState) return "down";
  return taskDragState.lastClientY < taskDragState.previousClientY ? "up" : "down";
}

function refreshTaskDragElements() {
  if (!taskDragState) return false;

  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskDragState.taskId)}"]`);
  if (!taskItem) return false;

  taskDragState.taskItem = taskItem;
  taskDragState.container = taskItem.parentElement;
  taskDragState.taskItem.classList.add("drag-grabbed", "dragging");
  updateTaskDragScrollAffordance();
  return true;
}

function getTaskChildListElement(taskItem) {
  return [...taskItem.children]
    .find((child) => child.classList?.contains("task-notes-panel"))
    ?.querySelector(".subtask-list");
}

function finishTaskDrag() {
  if (!taskDragState) return;

  window.removeEventListener("pointermove", handleTaskDragMove);
  const { categoryId, taskId, taskItem, dropContainer, dropParentId, indicator, moved } = taskDragState;
  clearTaskNestHover();
  clearInitialTaskDropIndicators();
  stopTaskDragAutoScroll();
  clearTaskFocusContext();
  taskItem.classList.remove("drag-grabbed", "dragging");
  document.body.classList.remove("task-drag-active");
  taskDragState = null;

  if (!moved || !indicator.isConnected) {
    indicator.remove();
    suppressImmediateTaskClick();
    return;
  }

  const category = appState.categories.find((item) => item.id === categoryId);
  if (!category) {
    render();
    return;
  }

  const orderedIds = [...dropContainer.children]
    .flatMap((child) => {
      if (child === indicator) return [taskId];
      if (!child.matches?.(".task-item") || child === taskItem) return [];
      return [child.dataset.id];
    });
  indicator.remove();
  moveTaskToTaskList(category.tasks, taskId, dropParentId, orderedIds);
  taskMoveFadeId = taskId;
  suppressImmediateTaskClick();
  saveAndRender();
}

function cancelTaskDrag() {
  if (!taskDragState) return;

  window.removeEventListener("pointermove", handleTaskDragMove);
  clearTaskNestHover();
  clearInitialTaskDropIndicators();
  stopTaskDragAutoScroll();
  clearTaskFocusContext();
  taskDragState.taskItem.classList.remove("drag-grabbed", "dragging");
  taskDragState.indicator.remove();
  document.body.classList.remove("task-drag-active");
  taskDragState = null;
  suppressImmediateTaskClick();
  render();
}

function createTaskDropIndicator(taskItem) {
  const indicator = document.createElement("li");
  indicator.className = "task-drop-indicator";
  indicator.setAttribute("aria-hidden", "true");
  const reorderColor = getComputedStyle(taskItem).getPropertyValue("--task-reorder-color").trim();
  if (reorderColor) indicator.style.setProperty("--task-reorder-color", reorderColor);
  return indicator;
}

function createTaskInitialDropIndicators(taskItem) {
  return {
    before: createTaskDropIndicator(taskItem),
    after: createTaskDropIndicator(taskItem)
  };
}

function suppressImmediateTaskClick() {
  suppressNextTaskClick = true;
  window.clearTimeout(suppressTaskClickTimer);
  suppressTaskClickTimer = window.setTimeout(clearTaskClickSuppression, 0);
}

function clearTaskClickSuppression() {
  suppressNextTaskClick = false;
  window.clearTimeout(suppressTaskClickTimer);
  suppressTaskClickTimer = null;
}

function scheduleNotesBlurRender(nextTarget) {
  window.clearTimeout(notesBlurRenderTimer);
  const isInteractiveTarget = Boolean(
    nextTarget?.closest?.(`
      button,
      input,
      textarea,
      select,
      label,
      a,
      [data-action],
      .task-title,
      .inline-editor
    `)
  );
  notesBlurRenderTimer = window.setTimeout(() => {
    renderTasks();
    notesBlurRenderTimer = null;
  }, isInteractiveTarget ? 180 : 0);
}

function moveTaskToTaskList(rootTasks, taskId, targetParentId, orderedIds) {
  const movedTask = takeTaskById(rootTasks, taskId);
  if (!movedTask) return;

  const targetList = getTargetTaskList(rootTasks, targetParentId);
  if (!targetList) {
    rootTasks.push(movedTask);
    return;
  }

  const taskById = new Map(targetList.map((task) => [task.id, task]));
  taskById.set(movedTask.id, movedTask);

  const reordered = orderedIds
    .map((id) => taskById.get(id))
    .filter(Boolean);

  targetList.forEach((task) => {
    if (!orderedIds.includes(task.id)) {
      reordered.push(task);
    }
  });

  if (!orderedIds.includes(movedTask.id)) {
    reordered.push(movedTask);
  }

  targetList.splice(0, targetList.length, ...reordered);
}

function getTargetTaskList(rootTasks, parentId) {
  if (!parentId) return rootTasks;

  const parentTask = findTask(rootTasks, parentId);
  if (!parentTask) return null;

  parentTask.subtasks = parentTask.subtasks || [];
  return parentTask.subtasks;
}

function getTaskListForParent(category, parentId) {
  if (!category) return null;
  if (!parentId) return category.tasks;

  const parentTask = findTask(category.tasks, parentId);
  return parentTask?.subtasks || null;
}

function takeTaskById(tasks, taskId) {
  const index = tasks.findIndex((task) => task.id === taskId);
  if (index >= 0) {
    return tasks.splice(index, 1)[0];
  }

  for (const task of tasks) {
    const found = takeTaskById(task.subtasks || [], taskId);
    if (found) return found;
  }

  return null;
}

function isDesktopTaskBodyToggleTarget(target) {
  if (window.matchMedia("(max-width: 720px)").matches) return false;

  return !target.closest(`
    button,
    input,
    textarea,
    select,
    label,
    a,
    [contenteditable],
    .inline-editor,
    .task-title,
    .task-note-summary-text,
    .task-note-empty-line,
    .due-pill-group,
    .detail-tools,
    .subtask-form,
    .title-editor-actions
  `);
}

function toggleTaskNotesField(category, taskId) {
  updateTask(category, taskId, (task) => {
    task.notesFieldOpen = task.notesFieldOpen === false;
  });
  saveAndRender();
}

function openTaskNotesField(category, taskId) {
  updateTask(category, taskId, (task) => {
    task.notesOpen = true;
    task.notesFieldOpen = true;
  });
  saveAndRender();
  requestAnimationFrame(() => {
    const notes = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"] [data-action="notes"]`);
    if (!notes) return;

    notes.focus();
    notes.setSelectionRange(notes.value.length, notes.value.length);
    resizeNotesField(notes);
  });
}

function startTaskEdit(taskId, titleElement, event) {
  if (!titleElement) return;

  const category = getTaskCategoryFromElement(titleElement);
  const task = findTask(category.tasks, taskId);
  if (!task) return;

  startInlineEdit(titleElement, task.title, (value) => {
    task.title = value;
    saveState();
  }, {
    allowEmpty: true,
    emptyText: "task name...",
    caretClientX: event?.clientX,
    titleActions: true,
    multiline: true,
    autosize: true,
    autosizeBuffer: 50
  });
}

function startCategoryEdit(categoryId, nameElement) {
  const category = appState.categories.find((item) => item.id === categoryId);
  if (!category) return;

  startInlineEdit(nameElement, category.name, (value) => {
    category.name = value;
    saveState();
  }, {
    onInput: (value) => refreshCategoryLetterBadges(category, value)
  });
}

function startDueTimeEdit(taskItem) {
  const taskId = taskItem.dataset.id;
  const category = getTaskCategoryFromElement(taskItem);
  const task = findTask(category.tasks, taskId);
  const control = taskItem.querySelector("[data-action='open-due-time']");

  if (!task || !control) return;

  const originalTime = task.dueTime || "";
  const initialTime = parseTimeValue(task.dueTime || "09:00");
  const use24HourTime = Boolean(appState.use24HourTime);
  let period = initialTime.hour >= 12 ? "PM" : "AM";
  const initialHour = use24HourTime ? initialTime.hour : initialTime.hour % 12 || 12;
  const editor = document.createElement("span");
  editor.className = "due-time-editor due-picker-editor editing";

  const hourInput = createTimeSegmentInput("hour", initialHour, use24HourTime ? 23 : 12, use24HourTime ? 0 : 1);
  const minuteInput = createTimeSegmentInput("minute", snapMinute(initialTime.minute), 59);
  const separator = document.createElement("span");
  separator.textContent = ":";
  const periodSwitch = use24HourTime ? null : createTimePeriodSwitch(period);
  const actions = createPickerActions(
    () => finish(true),
    () => finish(false)
  );

  editor.append(hourInput, separator, minuteInput);
  if (periodSwitch) editor.append(periodSwitch);
  editor.append(actions);

  const editorHost = control.closest(".task-due-meta, .detail-tools");
  if (editorHost) {
    editorHost.replaceChildren(editor);
  } else {
    control.replaceWith(editor);
  }
  hourInput.focus();
  hourInput.select();

  const saveTime = () => {
    const hourValue = Number(hourInput.value);
    let hour = use24HourTime
      ? wrapValue(Number.isFinite(hourValue) ? hourValue : 0, 23)
      : wrapValue(Number.isFinite(hourValue) && hourValue > 0 ? hourValue : 12, 12, 1);
    const minute = Math.round((Number(minuteInput.value) || 0) / 5) * 5;
    if (!use24HourTime) {
      hour = hour % 12;
      if (period === "PM") hour += 12;
    }
    task.dueTime = `${toTwoDigits(hour)}:${toTwoDigits(wrapMinute(minute))}`;
    saveState();
  };

  const finish = (shouldSave) => {
    if (!document.body.contains(editor)) return;

    if (shouldSave) {
      saveTime();
    } else {
      task.dueTime = originalTime;
      saveState();
    }
    flushCloudSave();
    render();
  };

  [hourInput, minuteInput].forEach((input) => {
    input.addEventListener("input", saveTime);

    input.addEventListener("wheel", (event) => {
      event.preventDefault();
      const direction = event.deltaY < 0 ? 1 : -1;
      stepTimeSegment(input, direction);
      saveTime();
    }, { passive: false });

    attachPickerSpinner(input, (direction) => {
      stepTimeSegment(input, direction);
      saveTime();
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        finish(true);
      }

      if (event.key === "Escape") {
        event.preventDefault();
        finish(false);
      }
    });
  });

  periodSwitch?.addEventListener("click", () => {
    period = stepTimePeriod(periodSwitch, period);
    saveTime();
  });

  periodSwitch?.addEventListener("wheel", (event) => {
    event.preventDefault();
    period = stepTimePeriod(periodSwitch, period);
    saveTime();
  }, { passive: false });

  if (periodSwitch) {
    attachPickerSpinner(periodSwitch, () => {
      period = stepTimePeriod(periodSwitch, period);
      saveTime();
    }, { threshold: 24 });
  }

  periodSwitch?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      periodSwitch.click();
    }
  });

  editor.addEventListener("blur", () => {
    window.setTimeout(() => {
      if (document.body.contains(editor) && !editor.contains(document.activeElement)) {
        finish(true);
      }
    }, 120);
  }, true);
}

function startDueDateEdit(taskItem) {
  const taskId = taskItem.dataset.id;
  const category = getTaskCategoryFromElement(taskItem);
  const task = findTask(category.tasks, taskId);
  const control =
    taskItem.querySelector("[data-action='open-due-date']") ||
    taskItem.querySelector(".detail-tools .detail-tool-button");

  if (!task || !control) return;

  const originalDate = task.dueDate || "";
  const initialDate = parseDateValue(task.dueDate || getTodayDateValue());
  const editor = document.createElement("span");
  editor.className = "due-date-editor due-picker-editor editing";

  const monthInput = createDateSegmentInput("month", monthNames[initialDate.month - 1], 12);
  const dayInput = createDateSegmentInput("day", initialDate.day, 31);
  const yearInput = createDateSegmentInput("year", initialDate.year, 99, 3);
  const firstSeparator = document.createElement("span");
  firstSeparator.textContent = "/";
  const secondSeparator = document.createElement("span");
  secondSeparator.textContent = "/";
  const actions = createPickerActions(
    () => finish(true),
    () => finish(false)
  );

  editor.append(monthInput, firstSeparator, dayInput, secondSeparator, yearInput, actions);
  const editorHost = control.closest(".task-due-meta, .detail-tools");
  if (editorHost) {
    editorHost.replaceChildren(editor);
  } else {
    control.replaceWith(editor);
  }
  monthInput.focus();
  monthInput.select();

  const saveDate = () => {
    const year = normalizeYear(yearInput.value);
    const month = parseMonthName(monthInput.value);
    const day = clampDay(year, month, Number(dayInput.value) || 1);
    monthInput.value = monthNames[month - 1];
    dayInput.value = toTwoDigits(day);
    yearInput.value = formatShortYear(year);
    task.dueDate = `${year}-${toTwoDigits(month)}-${toTwoDigits(day)}`;
    saveState();
  };

  const finish = (shouldSave) => {
    if (!document.body.contains(editor)) return;

    if (shouldSave) {
      saveDate();
    } else {
      task.dueDate = originalDate;
      if (!originalDate) {
        task.dueTime = "";
      }
      saveState();
    }
    flushCloudSave();
    render();
  };

  [monthInput, dayInput, yearInput].forEach((input) => {
    input.addEventListener("input", saveDate);

    input.addEventListener("wheel", (event) => {
      event.preventDefault();
      const direction = event.deltaY < 0 ? 1 : -1;
      stepDateSegment(input, direction);
      saveDate();
    }, { passive: false });

    attachPickerSpinner(input, (direction) => {
      stepDateSegment(input, direction);
      saveDate();
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        finish(true);
      }

      if (event.key === "Escape") {
        event.preventDefault();
        finish(false);
      }
    });
  });

  editor.addEventListener("blur", () => {
    window.setTimeout(() => {
      if (document.body.contains(editor) && !editor.contains(document.activeElement)) {
        finish(true);
      }
    }, 120);
  }, true);
}

function stepTimeSegment(input, direction) {
  const increment = input.dataset.part === "hour" ? 1 : 5;
  const max = Number(input.max);
  const min = Number(input.min) || 0;
  const currentValue = Number(input.value) || 0;
  input.value = toTwoDigits(
    input.dataset.part === "hour"
      ? wrapValue(currentValue + direction * increment, max, min)
      : wrapMinute(currentValue + direction * increment)
  );
}

function stepTimePeriod(periodSwitch, period) {
  const nextPeriod = period === "AM" ? "PM" : "AM";
  periodSwitch.dataset.period = nextPeriod;
  periodSwitch.textContent = nextPeriod;
  return nextPeriod;
}

function stepDateSegment(input, direction) {
  if (input.dataset.part === "year") {
    input.value = formatShortYear(normalizeYear(input.value) + direction);
  } else if (input.dataset.part === "month") {
    input.value = monthNames[wrapValue(parseMonthName(input.value) + direction, 12, 1) - 1];
  } else {
    input.value = toTwoDigits(wrapValue((Number(input.value) || 1) + direction, 31, 1));
  }
}

function attachPickerSpinner(element, onStep, options = {}) {
  const threshold = options.threshold || 18;
  let drag = null;

  const endDrag = () => {
    if (!drag) return;
    drag = null;
  };

  element.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 && event.pointerType !== "touch") return;

    event.preventDefault();
    element.focus?.();
    drag = {
      y: event.clientY,
      carry: 0
    };
    element.setPointerCapture?.(event.pointerId);
  });

  element.addEventListener("pointermove", (event) => {
    if (!drag) return;

    event.preventDefault();
    const delta = event.clientY - drag.y;
    drag.y = event.clientY;
    drag.carry += delta;

    const steps = Math.trunc(drag.carry / threshold);
    if (steps !== 0) {
      const direction = steps > 0 ? -1 : 1;
      for (let index = 0; index < Math.abs(steps); index += 1) {
        onStep(direction);
      }
      drag.carry -= steps * threshold;
    }
  });

  element.addEventListener("pointerup", endDrag);
  element.addEventListener("pointercancel", endDrag);
  element.addEventListener("lostpointercapture", endDrag);
}

function createTimeSegmentInput(part, value, max, min = 0) {
  const input = document.createElement("input");
  input.className = "due-time-segment";
  input.type = "text";
  input.inputMode = "numeric";
  disableMobileAutofill(input);
  input.maxLength = 2;
  input.value = toTwoDigits(Number(value));
  input.min = String(min);
  input.max = String(max);
  input.dataset.part = part;
  input.setAttribute("aria-label", `Due time ${part}`);
  return input;
}

function createTimePeriodSwitch(period) {
  const button = document.createElement("button");
  button.className = "time-period-switch";
  button.type = "button";
  button.dataset.period = period;
  button.textContent = period;
  button.setAttribute("aria-label", "Due time AM or PM");
  return button;
}

function createDateSegmentInput(part, value, max, length = 2) {
  const input = document.createElement("input");
  input.className = `due-date-segment ${part}`;
  input.type = "text";
  input.inputMode = part === "month" ? "text" : "numeric";
  disableMobileAutofill(input);
  input.maxLength = length;
  input.value =
    part === "month"
      ? value
      : part === "year"
        ? formatShortYear(value)
        : toTwoDigits(Number(value));
  input.max = String(max);
  input.dataset.part = part;
  input.setAttribute("aria-label", `Due date ${part}`);
  return input;
}

function createPickerActions(onDone, onCancel) {
  const actions = document.createElement("span");
  actions.className = "picker-actions";

  const done = document.createElement("button");
  done.className = "picker-action done";
  done.type = "button";
  done.setAttribute("aria-label", "Done");
  done.innerHTML = iconSvg("check");
  done.addEventListener("click", onDone);

  const cancel = document.createElement("button");
  cancel.className = "picker-action cancel";
  cancel.type = "button";
  cancel.setAttribute("aria-label", "Cancel");
  cancel.innerHTML = iconSvg("x");
  cancel.addEventListener("click", onCancel);

  actions.append(done, cancel);
  return actions;
}

function parseDateValue(value) {
  const [year, month, day] = value.split("-").map(Number);
  return { year, month, day };
}

function parseMonthName(value) {
  const normalizedValue = String(value).trim().toLowerCase();
  const monthIndex = monthNames.findIndex((month) =>
    month.toLowerCase().startsWith(normalizedValue)
  );
  return monthIndex >= 0 ? monthIndex + 1 : 1;
}

function normalizeYear(value) {
  const currentFullYear = new Date().getFullYear();
  const rawValue = String(value).trim().replace(/^'/, "");
  const numericValue = Number(rawValue);
  if (!Number.isFinite(numericValue)) return currentFullYear;

  const fullYear = numericValue < 100 ? 2000 + numericValue : numericValue;
  return Math.max(1900, Math.min(9999, fullYear));
}

function formatShortYear(value) {
  return `'${toTwoDigits(normalizeYear(value) % 100)}`;
}

function clampDay(year, month, day) {
  const lastDay = new Date(year, month, 0).getDate();
  return Math.max(1, Math.min(lastDay, day));
}

function snapMinute(value) {
  return toTwoDigits(wrapMinute(Math.round(Number(value || 0) / 5) * 5));
}

function wrapValue(value, max, min = 0) {
  const range = max - min + 1;
  return ((value - min) % range + range) % range + min;
}

function wrapMinute(value) {
  return ((value % 60) + 60) % 60;
}

function toTwoDigits(value) {
  return String(value).padStart(2, "0");
}

function parseTimeValue(value) {
  const [rawHour = "0", rawMinute = "0"] = String(value || "").split(":");
  return {
    hour: wrapValue(Number(rawHour) || 0, 23),
    minute: wrapMinute(Number(rawMinute) || 0)
  };
}

function startInlineEdit(target, currentValue, onSave, options = {}) {
  if (!target || target.querySelector(".inline-editor")) return;

  inlineEditGeneration += 1;
  const generation = inlineEditGeneration;
  let finished = false;
  const editor = document.createElement(options.multiline ? "textarea" : "input");
  editor.className = `inline-editor${options.autosize ? " autosize" : ""}`;
  if (editor instanceof HTMLInputElement) {
    editor.type = "text";
  }
  disableMobileAutofill(editor);
  editor.spellcheck = false;
  editor.value = currentValue;
  editor.maxLength = 120;
  if (editor instanceof HTMLTextAreaElement) {
    editor.rows = 1;
  }
  if (options.autosize) {
    editor.dataset.autosizeBuffer = String(options.autosizeBuffer ?? 8);
    editor.dataset.emptyText = options.emptyText || "";
  }

  target.replaceChildren(editor);
  if (options.titleActions) {
    const actions = createTitleEditorActions(editor);
    target.append(actions);
  }
  if (options.autosize) {
    updateInlineEditorWidth(editor);
    editor.addEventListener("input", () => updateInlineEditorWidth(editor));
  }
  editor.addEventListener("input", () => {
    options.onInput?.(editor.value);
  });
  editor.focus();
  if (Number.isFinite(options.caretClientX)) {
    setEditorCaretFromPoint(editor, options.caretClientX);
  } else {
    editor.select();
  }

  const restoreTargetText = (value) => {
    target.textContent = value || options.emptyText || currentValue;
    target.classList.toggle("empty", Boolean(options.emptyText && !value));
  };

  const finish = (shouldSave, optionsForFinish = {}) => {
    if (finished) return;
    finished = true;
    const value = editor.value.trim();
    const shouldKeepValue = shouldSave && (value || options.allowEmpty);

    if (shouldKeepValue) {
      onSave(value);
    }
    flushCloudSave();

    const completeRender = () => {
      const activeElement = document.activeElement;
      const focusMovedToEditor =
        activeElement?.matches?.("input, textarea, select, .inline-editor") ||
        activeElement?.closest?.(".due-picker-editor");

      if (generation === inlineEditGeneration && !focusMovedToEditor) {
        render();
        return;
      }

      restoreTargetText(shouldKeepValue ? value : currentValue);
    };

    if (optionsForFinish.deferRender) {
      window.setTimeout(completeRender, 0);
      return;
    }

    completeRender();
  };

  editor.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      finish(true);
    }

    if (event.key === "Escape") {
      event.preventDefault();
      finish(false);
    }
  });

  editor.addEventListener("blur", () => finish(true, { deferRender: true }));
}

function createTitleEditorActions(editor) {
  const actions = document.createElement("span");
  actions.className = "title-editor-actions";
  actions.addEventListener("pointerdown", (event) => event.preventDefault());

  const copy = document.createElement("button");
  copy.className = "title-editor-action";
  copy.type = "button";
  copy.setAttribute("aria-label", "Copy title");
  copy.innerHTML = iconSvg("copy");
  copy.addEventListener("click", async () => {
    editor.focus();
    try {
      await navigator.clipboard.writeText(editor.value);
    } catch {
      editor.select();
      document.execCommand("copy");
    }
  });

  const selectAll = document.createElement("button");
  selectAll.className = "title-editor-action";
  selectAll.type = "button";
  selectAll.setAttribute("aria-label", "Select all title text");
  selectAll.innerHTML = iconSvg("select-all");
  selectAll.addEventListener("click", () => {
    editor.focus();
    editor.select();
  });

  actions.append(copy, selectAll);
  return actions;
}

function setEditorCaretFromPoint(editor, clientX) {
  if (!notesMeasureContext) {
    notesMeasureContext = document.createElement("canvas").getContext("2d");
  }

  const styles = window.getComputedStyle(editor);
  notesMeasureContext.font = styles.font || `${styles.fontWeight} ${styles.fontSize} ${styles.fontFamily}`;

  const rect = editor.getBoundingClientRect();
  const paddingLeft = Number.parseFloat(styles.paddingLeft) || 0;
  const offset = Math.max(0, clientX - rect.left - paddingLeft + editor.scrollLeft);
  let caret = editor.value.length;

  for (let index = 0; index <= editor.value.length; index += 1) {
    const width = notesMeasureContext.measureText(editor.value.slice(0, index)).width;
    if (width >= offset) {
      const previousWidth = notesMeasureContext.measureText(editor.value.slice(0, Math.max(index - 1, 0))).width;
      caret = offset - previousWidth > width - offset ? index : Math.max(index - 1, 0);
      break;
    }
  }

  editor.setSelectionRange(caret, caret);
}

function updateInlineEditorWidth(editor) {
  if (!notesMeasureContext) {
    notesMeasureContext = document.createElement("canvas").getContext("2d");
  }

  const styles = window.getComputedStyle(editor);
  notesMeasureContext.font = styles.font || `${styles.fontWeight} ${styles.fontSize} ${styles.fontFamily}`;

  const buffer = Number.parseFloat(editor.dataset.autosizeBuffer) || 8;
  const text = editor.value || editor.dataset.emptyText || "";
  const textWidth = Math.ceil(notesMeasureContext.measureText(text).width);
  const width = Math.max(textWidth + buffer, 72);
  editor.parentElement?.style.setProperty("--editor-text-width", `${width}px`);

  if (editor instanceof HTMLTextAreaElement) {
    editor.style.width = "100%";
    editor.style.height = "auto";
    editor.style.height = `${Math.max(editor.scrollHeight, 30)}px`;
  } else {
    editor.style.width = `${width}px`;
  }
}

function disableMobileAutofill(field) {
  if (!field) return;

  field.autocomplete = "off";
  field.autocapitalize = "sentences";
  field.spellcheck = false;
  field.setAttribute("autocorrect", "off");
  field.setAttribute("data-lpignore", "true");
  field.setAttribute("data-form-type", "other");
}

function resizeNotesField(notes) {
  const styles = window.getComputedStyle(notes);
  const lineHeight = getNotesLineHeight(styles);
  const visibleRows = Math.max(1, notes.value.split("\n").length);
  const stableInset = Number.parseFloat(styles.getPropertyValue("--note-stable-inset")) || 0;
  notes.style.height = "auto";
  notes.style.height = `${visibleRows * lineHeight + stableInset}px`;
  notes.scrollTop = 0;
  requestAnimationFrame(() => {
    notes.scrollTop = 0;
  });
  notes.closest(".task-note-summary")?.style.setProperty(
    "--note-editor-width",
    `${getNotesTextWidth(notes.value, "longest", styles)}px`
  );
  notes.closest(".task-note-summary")?.style.setProperty(
    "--note-first-line-width",
    `${getNotesTextWidth(notes.value, "first", styles)}px`
  );
  notes.closest(".task-item")
    ?.querySelector(".task-note-summary-label")
    ?.style.setProperty("--note-visible-lines", String(getVisibleNoteLineCount(notes.value, "all")));
  syncNoteLineTicks(notes);
  updateNotesTail(notes, styles);
}

function syncNoteLineTicks(notes) {
  const label = notes.closest(".task-item")?.querySelector(".task-note-summary-label.line-dots");
  const ticks = label?.querySelector(".note-line-ticks");
  if (!ticks) return;

  const lineCount = getVisibleNoteLineCount(notes.value, "all");
  while (ticks.children.length < lineCount) {
    ticks.append(document.createElement("span"));
  }
  while (ticks.children.length > lineCount) {
    ticks.lastElementChild?.remove();
  }
}

function getVisibleNoteLineCount(notes, mode = "all") {
  if (mode === "first") return 1;
  return Math.max(1, String(notes || "").split("\n").length);
}

function getNotesLineHeight(styles = null) {
  const targetStyles = styles || window.getComputedStyle(list);
  return Number.parseFloat(targetStyles.lineHeight) || 17;
}

function getNotesTextWidth(notes, mode = "longest", styles = null) {
  if (!notesMeasureContext) {
    notesMeasureContext = document.createElement("canvas").getContext("2d");
  }

  const targetStyles = styles || window.getComputedStyle(list);
  notesMeasureContext.font =
    targetStyles.font || `${targetStyles.fontWeight} ${targetStyles.fontSize} ${targetStyles.fontFamily}`;

  const lines = String(notes || "").split("\n");
  const selectedLines = mode === "first" ? [lines[0] || ""] : lines;
  const textWidth = Math.max(
    ...selectedLines.map((line) => notesMeasureContext.measureText(line || " ").width)
  );
  const tailLength = Number.parseFloat(targetStyles.getPropertyValue("--notes-tail-length")) || 60;
  return Math.min(Math.ceil(textWidth) + tailLength + 18, 720);
}

function updateNotesTail(notes, styles = window.getComputedStyle(notes)) {
  if (!notesMeasureContext) {
    notesMeasureContext = document.createElement("canvas").getContext("2d");
  }

  const font = styles.font || `${styles.fontWeight} ${styles.fontSize} ${styles.fontFamily}`;
  notesMeasureContext.font = font;

  const paddingLeft = Number.parseFloat(styles.paddingLeft) || 0;
  const paddingRight = Number.parseFloat(styles.paddingRight) || 0;
  const availableWidth = Math.max(notes.clientWidth - paddingLeft - paddingRight, 30);
  const lastLine = notes.value.split("\n").pop() || "";
  const measuredWidth = notesMeasureContext.measureText(lastLine).width;
  let lastVisualLineWidth = measuredWidth;

  if (measuredWidth > availableWidth) {
    lastVisualLineWidth = measuredWidth % availableWidth || availableWidth;
  }

  const tailLength = Number.parseFloat(styles.getPropertyValue("--notes-tail-length")) || 60;
  const lineWidth = Math.min(Math.ceil(lastVisualLineWidth + tailLength), availableWidth);
  notes.style.setProperty("--notes-line-width", `${Math.max(lineWidth, tailLength)}px`);
}

function trimTrailingNotesNewline(notes) {
  if (!notes.value.endsWith("\n")) return;

  const cursorPosition = notes.selectionStart;
  notes.value = notes.value.replace(/\n+$/u, "");
  notes.setSelectionRange(
    Math.min(cursorPosition, notes.value.length),
    Math.min(cursorPosition, notes.value.length)
  );
}

function getFirstNoteLine(notes) {
  return (notes || "").split("\n").find((line) => line.trim())?.trim() || "";
}

function hasHiddenNoteLines(notes) {
  const lines = (notes || "").split("\n");
  const firstVisibleIndex = lines.findIndex((line) => line.trim());
  if (firstVisibleIndex === -1) return false;

  return lines.slice(firstVisibleIndex + 1).some((line) => line.trim());
}

function createTask(title) {
  return {
    id: createId(),
    title,
    dueDate: "",
    dueTime: "",
    notes: "",
    notesOpen: false,
    notesFieldOpen: true,
    completed: false,
    createdAt: Date.now(),
    subtasks: []
  };
}

function updateTask(category, taskId, updater) {
  const task = findTask(category.tasks, taskId);
  if (task) {
    updater(task);
  }
}

function findTask(tasks, taskId) {
  for (const task of tasks) {
    if (task.id === taskId) return task;
    const found = findTask(task.subtasks || [], taskId);
    if (found) return found;
  }
  return null;
}

function removeTaskById(tasks, taskId) {
  return tasks
    .filter((task) => task.id !== taskId)
    .map((task) => ({ ...task, subtasks: removeTaskById(task.subtasks || [], taskId) }));
}

function removeTasksWhere(tasks, predicate) {
  return tasks
    .filter((task) => !predicate(task))
    .map((task) => ({ ...task, subtasks: removeTasksWhere(task.subtasks || [], predicate) }));
}

function flattenTasks(tasks) {
  return tasks.flatMap((task) => [task, ...flattenTasks(task.subtasks || [])]);
}

function countTasks(tasks, predicate = () => true) {
  return flattenTasks(tasks).filter(predicate).length;
}

function normalizeTasks(tasks) {
  return tasks.map((task) => {
    const normalized = {
      ...task,
      dueDate: task.dueDate || "",
      dueTime: task.dueTime || "",
      notes: task.notes || "",
      notesOpen: Boolean(task.notesOpen),
      notesFieldOpen: task.notesFieldOpen !== false,
      completedAt: Number.isFinite(task.completedAt) ? task.completedAt : undefined,
      completionPendingAt: Number.isFinite(task.completionPendingAt)
        ? task.completionPendingAt
        : undefined,
      completionDelaySeconds: Number.isFinite(task.completionDelaySeconds)
        ? normalizeTimedCompletionSeconds(task.completionDelaySeconds)
        : undefined,
      subtasks: normalizeTasks(task.subtasks || [])
    };

    if (!normalized.completedAt) delete normalized.completedAt;
    if (!normalized.completionPendingAt || !normalized.completionDelaySeconds) {
      clearTaskCompletionPending(normalized);
    }
    return normalized;
  });
}

function getDueTasks() {
  return appState.categories
    .flatMap((category) =>
      flattenTasks(category.tasks)
        .filter((task) => task.dueDate)
        .map((task) => ({ ...task, sourceCategory: category }))
    )
    .sort((first, second) => {
      return getDueTimestamp(first) - getDueTimestamp(second);
    });
}

function getDueTaskGroups(tasks) {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrowStart = new Date(todayStart);
  tomorrowStart.setDate(todayStart.getDate() + 1);
  const nextWeekEnd = new Date(todayStart);
  nextWeekEnd.setDate(todayStart.getDate() + 8);

  const groups = [
    { label: "Up next", tasks: [] },
    { label: "Today", tasks: [] },
    { label: "Next week", tasks: [] }
  ];

  tasks.forEach((task) => {
    const dueDate = parseLocalDate(task.dueDate);
    if (dueDate < todayStart) {
      groups[0].tasks.push(task);
    } else if (dueDate < tomorrowStart) {
      groups[1].tasks.push(task);
    } else if (dueDate < nextWeekEnd) {
      groups[2].tasks.push(task);
    } else {
      groups[2].tasks.push(task);
    }
  });

  if (groups[0].tasks.length === 0) {
    const nextTask = groups[2].tasks.shift();
    if (nextTask) {
      groups[0].tasks.push(nextTask);
    }
  }

  return groups;
}

function parseLocalDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function getDueTimestamp(task) {
  const time = task.dueTime || "23:59";
  return new Date(`${task.dueDate}T${time}`).getTime();
}

function isDueCategoryActive() {
  return appState.activeCategoryId === dueCategoryId;
}

function getTaskCategoryFromElement(element) {
  const taskItem = element.closest(".task-item");
  const categoryId = taskItem?.dataset.categoryId;
  return appState.categories.find((category) => category.id === categoryId) || getActiveCategory();
}

function getActiveCategory() {
  return (
    appState.categories.find((category) => category.id === appState.activeCategoryId) ||
    appState.categories[0]
  );
}

function saveAndRender() {
  ensureUsableState();
  saveState();
  render();
}

function ensureUsableState() {
  if (isValidState(appState) && !isBlankShellState(appState)) {
    appState = prepareStoredState(appState);
    return;
  }

  const recoveredState = loadState();
  appState = isValidState(recoveredState) && !isBlankShellState(recoveredState)
    ? recoveredState
    : createDefaultState();
  localStorage.setItem(storageKey, JSON.stringify(appState));
}

function focusMatchingTaskInput(sourceForm) {
  requestAnimationFrame(() => {
    const targetForm = [...document.querySelectorAll("[data-task-form]")]
      .find((taskForm) => taskForm.classList.contains("task-form-bottom") === sourceForm.classList.contains("task-form-bottom"));
    const targetInput = targetForm?.querySelector("input:not(:disabled)");
    focusWithoutScrolling(targetInput);
  });
}

function focusSubtaskInput(taskId) {
  requestAnimationFrame(() => {
    const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
    focusWithoutScrolling(taskItem?.querySelector(".subtask-form input"));
  });
}

function focusWithoutScrolling(element) {
  if (!element) return;

  try {
    element.focus({ preventScroll: true });
  } catch {
    element.focus();
  }
}

function saveState() {
  if (!isValidState(appState)) {
    console.error("Refusing to save invalid Choreganizer state:", appState);
    return;
  }

  persistLocalState(appState);
  queueCloudSave();
}

function persistLocalState(state) {
  const currentValue = localStorage.getItem(storageKey);
  if (currentValue) {
    localStorage.setItem(storageBackupKey, currentValue);
  }
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function loadState() {
  const savedState = readStoredState(storageKey);
  const backupState = readStoredState(storageBackupKey);
  const legacyState = createLegacyState();

  if (isBlankShellState(savedState)) {
    if (backupState && !isBlankShellState(backupState)) return prepareStoredState(backupState);
    if (legacyState) return prepareStoredState(legacyState);
    return createDefaultState();
  }

  if (savedState && backupState && getStateWeight(backupState) > getStateWeight(savedState)) {
    return prepareStoredState(backupState);
  }

  if (savedState && legacyState && getStateWeight(legacyState) > getStateWeight(savedState)) {
    return prepareStoredState(legacyState);
  }

  if (savedState) return prepareStoredState(savedState);
  if (backupState) return prepareStoredState(backupState);
  if (legacyState) return prepareStoredState(legacyState);

  return createDefaultState();
}

function repairBlankStoredState() {
  const savedState = readStoredState(storageKey);
  if (!isBlankShellState(savedState)) return;

  localStorage.setItem(storageBackupKey, JSON.stringify(savedState));
  localStorage.setItem(storageKey, JSON.stringify(appState));
}

function renderRecoveryNotice() {
  document.querySelector("#state-recovery-notice")?.remove();
  if (countStoredTasks(appState) > 0) return;

  const candidate = getBestRecoveryCandidate();
  if (!candidate) return;

  const workspaceMain = document.querySelector(".workspace-main");
  if (!workspaceMain) return;

  const notice = document.createElement("div");
  notice.id = "state-recovery-notice";
  notice.className = "state-recovery-notice";
  notice.innerHTML = `
    <span>Found ${candidate.taskCount} saved ${candidate.taskCount === 1 ? "task" : "tasks"} in ${candidate.label}.</span>
    <button type="button">Restore</button>
  `;
  notice.querySelector("button").addEventListener("click", () => {
    appState = prepareStoredState(candidate.state);
    saveAndRender();
  });
  workspaceMain.prepend(notice);
}

function getBestRecoveryCandidate() {
  return getRecoveryCandidates()
    .filter((candidate) => candidate.taskCount > 0)
    .sort((first, second) => second.taskCount - first.taskCount)[0] || null;
}

function getRecoveryCandidates() {
  const candidates = [];
  const savedState = readStoredState(storageKey);
  const backupState = readStoredState(storageBackupKey);
  const legacyState = createLegacyState();

  if (savedState && savedState !== appState) {
    candidates.push(createRecoveryCandidate("current storage", savedState));
  }
  if (backupState) {
    candidates.push(createRecoveryCandidate("backup storage", backupState));
  }
  if (legacyState) {
    candidates.push(createRecoveryCandidate("legacy storage", legacyState));
  }

  return candidates.filter(Boolean);
}

function createRecoveryCandidate(label, state) {
  if (!isValidState(state)) return null;
  return {
    label,
    state,
    taskCount: countStoredTasks(state)
  };
}

window.ChoreganizerRecovery = {
  summary: () => getRecoveryCandidates().map(({ label, taskCount }) => ({ label, taskCount })),
  restoreBest: () => {
    const candidate = getBestRecoveryCandidate();
    if (!candidate) return false;
    appState = prepareStoredState(candidate.state);
    saveAndRender();
    return true;
  }
};

function readStoredState(key) {
  try {
    const state = JSON.parse(localStorage.getItem(key));
    if (isValidState(state)) return state;
    return coerceStoredState(state);
  } catch {
    return null;
  }
}

function coerceStoredState(state) {
  if (!state || !Array.isArray(state.categories) || state.categories.length === 0) return null;

  const categories = state.categories
    .filter((category) => category && Array.isArray(category.tasks))
    .map((category) => ({
      id: typeof category.id === "string" && category.id ? category.id : createId(),
      name: typeof category.name === "string" && category.name ? category.name : "Untitled",
      color: typeof category.color === "string" && category.color ? category.color : "#42c8bd",
      icon: categoryIconOptions.includes(category.icon) ? category.icon : "letter",
      tasks: normalizeTasks(category.tasks)
    }));

  if (categories.length === 0) return null;

  const activeCategoryId = categories.some((category) => category.id === state.activeCategoryId)
    ? state.activeCategoryId
    : categories[0].id;

  const recoveredState = {
    theme: "dark",
    sidebarCollapsed: Boolean(state.sidebarCollapsed),
    showTaskDeleteButtons: Boolean(state.showTaskDeleteButtons),
    showTaskControlMenu: state.showTaskControlMenu !== false,
    taskControlMode: state.taskControlMode === "hamburger" ? "hamburger" : "checkbox",
    showTaskReorderHandles: Boolean(state.showTaskReorderHandles),
    showTaskCheckboxes: state.showTaskCheckboxes !== false,
    timedCompletionEnabled: Boolean(state.timedCompletionEnabled),
    timedCompletionSeconds: normalizeTimedCompletionSeconds(state.timedCompletionSeconds),
    autoCollapseOnReorder: state.autoCollapseOnReorder !== false,
    use24HourTime: Boolean(state.use24HourTime),
    wrapTaskTitles: Boolean(state.wrapTaskTitles),
    activeCategoryId,
    categories
  };

  return isValidState(recoveredState) ? recoveredState : null;
}

function prepareStoredState(state) {
  state.theme = "dark";
  state.sidebarCollapsed = Boolean(state.sidebarCollapsed);
  state.showTaskDeleteButtons = Boolean(state.showTaskDeleteButtons);
  state.showTaskControlMenu = state.showTaskControlMenu !== false;
  state.taskControlMode = state.taskControlMode === "hamburger" ? "hamburger" : "checkbox";
  state.showTaskReorderHandles =
    state.showTaskReorderHandles === undefined
      ? state.taskControlMode === "hamburger"
      : Boolean(state.showTaskReorderHandles);
  state.showTaskCheckboxes =
    state.showTaskCheckboxes === undefined
      ? state.taskControlMode === "checkbox"
      : Boolean(state.showTaskCheckboxes);
  state.timedCompletionEnabled = Boolean(state.timedCompletionEnabled);
  state.timedCompletionSeconds = normalizeTimedCompletionSeconds(state.timedCompletionSeconds);
  state.autoCollapseOnReorder = state.autoCollapseOnReorder !== false;
  state.use24HourTime = Boolean(state.use24HourTime);
  state.wrapTaskTitles = Boolean(state.wrapTaskTitles);
  state.categories.forEach((category) => {
    category.icon = categoryIconOptions.includes(category.icon) ? category.icon : "letter";
    category.tasks = normalizeTasks(category.tasks);
  });
  const activeCategoryExists = state.categories.some(
    (category) => category.id === state.activeCategoryId
  );
  if (!activeCategoryExists && state.activeCategoryId !== dueCategoryId) {
    state.activeCategoryId = state.categories[0].id;
  }
  return state;
}

function countStoredTasks(state) {
  return state.categories.reduce((total, category) => total + countStoredTaskList(category.tasks), 0);
}

function getStateWeight(state) {
  if (!isValidState(state)) return 0;
  return countStoredTasks(state) * 1000 + state.categories.length;
}

function isBlankShellState(state) {
  return (
    isValidState(state) &&
    countStoredTasks(state) === 0 &&
    state.categories.length <= 1
  );
}

function countStoredTaskList(tasks) {
  return tasks.reduce((total, task) => total + 1 + countStoredTaskList(task.subtasks || []), 0);
}

function createDefaultState() {
  const legacyTasks = loadLegacyTasks();
  const firstCategoryId = createId();

  return {
    theme: "dark",
    sidebarCollapsed: false,
    showTaskDeleteButtons: false,
    showTaskControlMenu: true,
    taskControlMode: "checkbox",
    showTaskReorderHandles: false,
    showTaskCheckboxes: true,
    timedCompletionEnabled: false,
    timedCompletionSeconds: defaultTimedCompletionSeconds,
    autoCollapseOnReorder: true,
    use24HourTime: false,
    wrapTaskTitles: false,
    activeCategoryId: firstCategoryId,
    categories: [
      {
        id: firstCategoryId,
        name: "Today",
        color: "#42c8bd",
        icon: "letter",
        tasks: normalizeTasks(legacyTasks)
      },
      {
        id: createId(),
        name: "Work",
        color: "#f3b35b",
        icon: "briefcase",
        tasks: []
      },
      {
        id: createId(),
        name: "Home",
        color: "#8fb7ff",
        icon: "letter",
        tasks: []
      }
    ]
  };
}

function createLegacyState() {
  const legacyTasks = loadLegacyTasks();
  if (legacyTasks.length === 0) return null;

  const firstCategoryId = createId();
  return {
    theme: "dark",
    sidebarCollapsed: false,
    showTaskDeleteButtons: false,
    showTaskControlMenu: true,
    taskControlMode: "checkbox",
    showTaskReorderHandles: false,
    showTaskCheckboxes: true,
    timedCompletionEnabled: false,
    timedCompletionSeconds: defaultTimedCompletionSeconds,
    autoCollapseOnReorder: true,
    use24HourTime: false,
    wrapTaskTitles: false,
    activeCategoryId: firstCategoryId,
    categories: [
      {
        id: firstCategoryId,
        name: "Today",
        color: "#42c8bd",
        icon: "letter",
        tasks: normalizeTasks(legacyTasks)
      }
    ]
  };
}

function loadLegacyTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(legacyStorageKey));
    return Array.isArray(savedTasks) ? savedTasks : [];
  } catch {
    return [];
  }
}

function isValidState(state) {
  return (
    state &&
    (state.showTaskDeleteButtons === undefined || typeof state.showTaskDeleteButtons === "boolean") &&
    (state.showTaskControlMenu === undefined || typeof state.showTaskControlMenu === "boolean") &&
    (state.taskControlMode === undefined || ["hamburger", "checkbox"].includes(state.taskControlMode)) &&
    (state.showTaskReorderHandles === undefined || typeof state.showTaskReorderHandles === "boolean") &&
    (state.showTaskCheckboxes === undefined || typeof state.showTaskCheckboxes === "boolean") &&
    (state.timedCompletionEnabled === undefined || typeof state.timedCompletionEnabled === "boolean") &&
    (state.timedCompletionSeconds === undefined ||
      (Number.isFinite(state.timedCompletionSeconds) &&
        state.timedCompletionSeconds >= minTimedCompletionSeconds &&
        state.timedCompletionSeconds <= maxTimedCompletionSeconds)) &&
    (state.autoCollapseOnReorder === undefined || typeof state.autoCollapseOnReorder === "boolean") &&
    (state.use24HourTime === undefined || typeof state.use24HourTime === "boolean") &&
    (state.wrapTaskTitles === undefined || typeof state.wrapTaskTitles === "boolean") &&
    Array.isArray(state.categories) &&
    state.categories.length > 0 &&
    state.categories.every((category) => {
      return (
            typeof category.id === "string" &&
            typeof category.name === "string" &&
            typeof category.color === "string" &&
            (category.icon === undefined || categoryIconOptions.includes(category.icon)) &&
            Array.isArray(category.tasks)
      );
    })
  );
}

function formatDueDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return `${monthNames[month - 1]} ${day}, ${formatShortYear(year)}`;
}

function formatDueTime(value) {
  const { hour, minute } = parseTimeValue(value);
  if (appState.use24HourTime) {
    return `${toTwoDigits(hour)}:${toTwoDigits(minute)}`;
  }

  const period = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 || 12}:${toTwoDigits(minute)} ${period}`;
}

function getTodayDateValue() {
  const today = new Date();
  return `${today.getFullYear()}-${toTwoDigits(today.getMonth() + 1)}-${toTwoDigits(today.getDate())}`;
}

function renderCategoryBadge(target, category) {
  target.replaceChildren();
  target.style.setProperty("--category-color", category.color);
  target.style.setProperty("--category-color-soft", hexToRgb(category.color, 0.16));

  const icon = getCategoryIcon(category);
  if (icon === "letter") {
    target.textContent = getCategoryInitial(category.name);
    return;
  }

  target.innerHTML = getCategoryIconSvg(icon);
}

function refreshCategoryLetterBadges(category, name) {
  if (getCategoryIcon(category) !== "letter") return;

  const previewCategory = { ...category, name };
  const rowBadge = categoryList.querySelector(
    `.category-row[data-id="${CSS.escape(category.id)}"] .category-swatch`
  );
  if (rowBadge) {
    renderCategoryBadge(rowBadge, previewCategory);
  }

  if (category.id === appState.activeCategoryId) {
    renderCategoryBadge(categoryColorToggle, previewCategory);
  }

  const letterIconButton = categoryColorMenu.querySelector("[data-icon='letter']");
  if (letterIconButton) {
    letterIconButton.textContent = getCategoryInitial(name);
  }
}

function getCategoryInitial(name) {
  return String(name || "?").trim().charAt(0).toUpperCase() || "?";
}

function getCategoryIcon(category) {
  return categoryIconOptions.includes(category.icon) ? category.icon : "letter";
}

function getCategoryIconLabel(icon) {
  return {
    letter: "letter",
    bag: "grocery bag",
    cart: "shopping cart",
    plane: "plane",
    briefcase: "briefcase",
    message: "message bubble"
  }[icon] || "letter";
}

function getCategoryIconSvg(icon) {
  return categoryIconOptions.includes(icon) && icon !== "letter" ? iconSvg(icon) : "";
}

function hexToRgb(hex, alpha) {
  const value = hex.replace("#", "");
  const red = parseInt(value.slice(0, 2), 16);
  const green = parseInt(value.slice(2, 4), 16);
  const blue = parseInt(value.slice(4, 6), 16);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function getContrastColor(hex) {
  const value = hex.replace("#", "");
  const red = parseInt(value.slice(0, 2), 16);
  const green = parseInt(value.slice(2, 4), 16);
  const blue = parseInt(value.slice(4, 6), 16);
  const brightness = (red * 299 + green * 587 + blue * 114) / 1000;
  return brightness > 145 ? "#061213" : "#ffffff";
}

function shadeHex(hex, percent) {
  const value = hex.replace("#", "");
  const amount = Math.round(2.55 * percent);
  const red = clamp(parseInt(value.slice(0, 2), 16) + amount);
  const green = clamp(parseInt(value.slice(2, 4), 16) + amount);
  const blue = clamp(parseInt(value.slice(4, 6), 16) + amount);
  return `#${toHex(red)}${toHex(green)}${toHex(blue)}`;
}

function clamp(value) {
  return Math.max(0, Math.min(255, value));
}

function toHex(value) {
  return value.toString(16).padStart(2, "0");
}
