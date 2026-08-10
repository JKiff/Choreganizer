const legacyStorageKey = "donewise.tasks";
console.log("app.js latest loaded");
const appVersion = "6.63";
const storageKey = "donewise.categories.v1";
const storageBackupKey = `${storageKey}.backup`;
const syncDeviceIdKey = "donewise.sync.deviceId";
const syncRevisionKey = "donewise.sync.revision";
const localEmulatorHostKey = "donewise.localEmulator.host";
const bugReportAffiliationKey = "donewise.bugReport.affiliation";
const localEmulatorPort = 5000;
const localFeatureManifestCategoryId = "__local_feature_manifest__";
const localFeatureManifestSeedVersion = "2026-08-09-inline-command-palette-v1";
const localFeatureManifestSeedTimestamp = Date.parse("2026-08-06T00:00:00.000Z");
const dsmPhase = 1;
const dsmFrameHistoryLimit = 24;
const dsmStructuralHistoryLimit = 32;
const layoutDebugHistoryLimit = 32;
// Mobile DSM glide tuning. Velocity is measured in timeline pixels per millisecond.
const dsmMobileGlide = {
  minimumLaunchVelocity: 0.08,
  maximumLaunchVelocity: 2.6,
  velocitySmoothing: 0.35,
  distanceMultiplier: 1,
  frictionPerFrame: 0.92,
  stopVelocity: 0.015,
  maximumDurationMs: 900
};
const fallbackFirebaseConfig = {
  apiKey: "AIzaSyDpWVJS3AEAQJOZnCwpzVn5albIG4hxf8c",
  authDomain: "choreganizer-2a962.firebaseapp.com",
  projectId: "choreganizer-2a962",
  storageBucket: "choreganizer-2a962.firebasestorage.app",
  messagingSenderId: "910285426069",
  appId: "1:910285426069:web:fff1918fa7403b5842ba9c",
  measurementId: "G-3GBXTRPP9P",
  projectNumber: "910285426069",
  version: "2"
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
const categoryStack = document.querySelector(".category-stack");
const categoryForm = document.querySelector("#category-form");
const categoryInput = document.querySelector("#category-input");
const addCategoryButton = document.querySelector("#add-category");
const addCategoryMobileButton = document.querySelector("#add-category-mobile");
const categoryColorInput = document.querySelector("#category-color");
const categoryColorPicker = document.querySelector("#category-color-picker");
const categoryColorToggle = document.querySelector("#category-color-toggle");
const categoryColorMenu = document.querySelector("#category-color-menu");
const categoryTitleCluster = document.querySelector(".category-title-cluster");
const categoryTitlePilltabs = document.querySelector(".category-title-pilltabs");
const categorySortingPanel = document.querySelector("#category-sorting-panel");
const categoryPreferencesPanel = document.querySelector("#category-preferences-panel");
const categoryNewTaskPositionToggle = document.querySelector("#category-new-task-position");
const activeCategoryTitle = document.querySelector("#active-category-title");
const workspaceMain = document.querySelector(".workspace-main");
const workspaceTitleRow = document.querySelector(".workspace-title-row");
const mobilePullHeader = document.querySelector(".mobile-pull-header");
const taskControlStrip = document.querySelector("#task-control-strip");
const titleMenuWrap = document.querySelector("#category-title-menu-wrap");
const titleMenuToggle = document.querySelector("#category-title-menu-toggle");
const titleMenu = document.querySelector("#category-title-menu");
const titleDeleteCategory = document.querySelector("#title-delete-category");
const titleArchiveCompleted = document.querySelector("#title-archive-completed");
const titleAutoArchiveCompleted = document.querySelector("#title-auto-archive-completed");
const showTaskControlMenuToggle = document.querySelector("#show-task-control-menu-toggle");
const showTaskDeleteToggle = document.querySelector("#show-task-delete-toggle");
const showTaskReorderToggle = document.querySelector("#show-task-reorder-toggle");
const showTaskCheckboxToggle = document.querySelector("#show-task-checkbox-toggle");
const timedCompletionToggle = document.querySelector("#timed-completion-toggle");
const timedCompletionSecondsInput = document.querySelector("#timed-completion-seconds");
const timeFormatToggle = document.querySelector("#time-format-toggle");
const textWrapToggle = document.querySelector("#text-wrap-toggle");
const nestingBoundaryToggle = document.querySelector("#nesting-boundary-toggle");
const uiDebugToggle = document.querySelector("#ui-debug-toggle");
const debugElementList = document.querySelector("#debug-element-list");
const uiScaleInput = document.querySelector("#ui-scale-input");
const uiScaleOutput = document.querySelector("#ui-scale-output");
const hotkeysOpenButton = document.querySelector("#hotkeys-open");
const hotkeysWindow = document.querySelector("#hotkeys-window");
const hotkeysCloseButton = document.querySelector("#hotkeys-close");
const hotkeysSearchInput = document.querySelector("#hotkeys-search");
const hotkeysList = document.querySelector("#hotkeys-list");
const findWindow = document.querySelector("#find-window");
const findCloseButton = document.querySelector("#find-close");
const findInput = document.querySelector("#find-input");
const findTabs = document.querySelector("#find-tabs");
const findResults = document.querySelector("#find-results");
const bugReportDialog = document.querySelector("#bug-report-dialog");
const bugReportCloseButton = document.querySelector("#bug-report-close");
const bugReportCancelButton = document.querySelector("#bug-report-cancel");
const bugReportSubmitButton = document.querySelector("#bug-report-submit");
const bugReportCode = document.querySelector("#bug-report-code");
const bugReportVersion = document.querySelector("#bug-report-version");
const bugReportAffiliation = document.querySelector("#bug-report-affiliation");
const bugReportSummary = document.querySelector("#bug-report-summary");
const bugReportStatus = document.querySelector("#bug-report-status");
const exportSnapshotButton = document.querySelector("#export-snapshot");
const importSnapshotButton = document.querySelector("#import-snapshot");
const snapshotFileInput = document.querySelector("#snapshot-file-input");
const snapshotStatus = document.querySelector("#snapshot-status");
const collapseAllTasksButton = document.querySelector("#collapse-all-tasks");
const globalMenuToggle = document.querySelector("#global-menu-toggle");
const mobileGlobalMenuToggle = document.querySelector("#mobile-global-menu-toggle");
const globalMenu = document.querySelector("#global-menu");
const globalMenuFind = document.querySelector("#global-menu-find");
const globalMenuSettings = document.querySelector("#global-menu-settings");
const globalMenuHotkeys = document.querySelector("#global-menu-hotkeys");
const sidebarCollapse = document.querySelector("#sidebar-collapse");
const mobileSidebarCollapse = document.querySelector("#mobile-sidebar-collapse");
const sidebarTitle = document.querySelector(".sidebar-header h1");
const settingsMenu = document.querySelector("#settings-menu");
const settingsClose = document.querySelector("#settings-close");
const openLocalEmulatorButton = document.querySelector("#open-local-emulator");
const signInButton = document.querySelector("#signInBtn");
const signOutButton = document.querySelector("#signOutBtn");
const dueCategoryId = "__due__";
const calendarCategoryId = "__calendar__";
const presetCategoryColors = ["#42c8bd", "#f3b35b", "#8fb7ff", "#d98cff", "#ff7a62", "#86c99a"];
const categoryIconOptions = [
  "letter",
  "choreganizer-logo",
  "choreganizer",
  "person-torso",
  "music-notes",
  "house",
  "open-book",
  "pencil",
  "apple",
  "lightning-bolt",
  "thumbs-up",
  "tag",
  "bag",
  "cart",
  "plane",
  "briefcase",
  "message"
];
const pullRefreshThreshold = 72;
const pullRefreshMax = 96;
const pullRefreshMinimumAnimationMs = 1680;
const pullRefreshRetreatMs = 680;
const pullRefreshReloadDelayMs = 120;
const pullRefreshAnimationKey = "choreganizerPullRefreshStartedAt";
const syncTombstoneRetentionMs = 90 * 24 * 60 * 60 * 1000;
const snapshotFormatVersion = 1;
const taskEditModeFeatures = ["subject", "pills", "content"];
const defaultUiScale = 1;
const minUiScale = 0.8;
const maxUiScale = 1.6;
const newTaskEnterModes = ["stayInput", "focusTask"];
const categorySortModes = ["custom", "alphabetical", "datetime"];
const categorySortDirections = {
  alphabetical: ["ascending", "descending"],
  datetime: ["ascending", "descending"]
};
const categoryNewTaskPositions = ["beginning", "end"];
const taskCollapsedLayoutPolicy = {
  subjectRowPills: {
    datetime: "active",
    tags: "active"
  },
  subjectRowOverflow: "truncate-subject"
};
const inlineTagRowFallbackRetractedWidth = 42;
const inlineTagRowIconRetractedWidth = 32;
const inlineTagRowDragStartPx = 8;
const inlineTagRowTapSlopPx = 10;
const findScopes = [
  { id: "category", label: "Categories" },
  { id: "subject", label: "Subjects" },
  { id: "content", label: "Content" },
  { id: "tag", label: "Tags" }
];
const bugReportAffiliationIds = ["layout", "dsm", "cloud-sync", "tabmenu", "contextmenu"];
const hotkeyActions = [
  {
    id: "find",
    label: "Find",
    defaultShortcut: "Ctrl+F"
  },
  {
    id: "openHotkeys",
    label: "Open hotkeys",
    defaultShortcut: "Ctrl+,"
  },
  {
    id: "copyFocusedElement",
    label: "Copy focused element",
    defaultShortcut: "Ctrl+C"
  },
  {
    id: "moveTask",
    label: "Move focused item",
    defaultShortcut: "M"
  },
  {
    id: "toggleFocusedTaskPin",
    label: "Pin focused task",
    defaultShortcut: "P"
  },
  {
    id: "toggleFocusedTaskFavorite",
    label: "Favorite focused task",
    defaultShortcut: "F"
  },
  {
    id: "toggleFocusedTaskNotesField",
    label: "Expand or collapse focused task notes",
    defaultShortcut: "N"
  },
  {
    id: "archiveCompletedTasks",
    label: "Archive completed tasks",
    defaultShortcut: "Ctrl+Shift+A"
  },
  {
    id: "openDateTimePicker",
    label: "Open date and time picker",
    defaultShortcut: "Alt+D"
  },
  {
    id: "openTagPicker",
    label: "Open tag picker",
    defaultShortcut: "Alt+T"
  },
  {
    id: "reportBugSnapshot",
    label: "Report bug snapshot",
    defaultShortcut: "Alt+B"
  },
  {
    id: "focusCategoryInput",
    label: "Focus add category",
    defaultShortcut: "Shift+C"
  },
  {
    id: "focusCategoryRail",
    label: "Focus category rail",
    defaultShortcut: "Shift+R"
  },
  {
    id: "focusTaskInput",
    label: "Focus add task",
    defaultShortcut: "Shift+A"
  },
  {
    id: "focusSubtaskInput",
    label: "Focus add subtask",
    defaultShortcut: "Shift+S"
  },
  {
    id: "focusCategoryTitle",
    label: "Focus category title",
    defaultShortcut: "Shift+T"
  },
  {
    id: "focusSubject",
    label: "Focus subject",
    defaultShortcut: "Alt+S"
  },
  {
    id: "focusPill",
    label: "Focus pill row",
    defaultShortcut: "Alt+P"
  },
  {
    id: "focusContentEditor",
    label: "Focus content editor",
    defaultShortcut: "Alt+C"
  }
];
const debugElementOptions = [
  {
    id: "taskCardDimensions",
    label: "Task card dimensions",
    selector: ".task-item",
    shellClass: "debug-shell-task-card-dimensions",
    color: "#facc15",
    defaultEnabled: false
  },
  {
    id: "taskItem",
    label: "Task card",
    selector: ".task-item",
    shellClass: "debug-shell-task-item",
    color: "#ffb74d"
  },
  {
    id: "taskControls",
    label: "Controls",
    selector: ".task-controls",
    shellClass: "debug-shell-task-controls",
    color: "#7ec4ff"
  },
  {
    id: "titleLine",
    label: "Title line",
    selector: ".task-title-line",
    shellClass: "debug-shell-title-line",
    color: "#ff64ae"
  },
  {
    id: "title",
    label: "editor-slot",
    selector: ".task-title",
    shellClass: "debug-shell-title",
    color: "#62ffc6"
  },
  {
    id: "editor",
    label: "Editor",
    selector: ".inline-editor",
    shellClass: "debug-shell-editor",
    color: "#ffff70"
  },
  {
    id: "pills",
    label: "Pill row",
    selector: ".detail-tools, .task-due-meta",
    shellClass: "debug-shell-pills",
    color: "#ffd166"
  },
  {
    id: "notesPanel",
    label: "Doc panel",
    selector: ".task-notes-panel",
    shellClass: "debug-shell-notes-panel",
    color: "#b68cff"
  },
  {
    id: "notesText",
    label: "Doc text",
    selector: ".task-notes, .task-note-summary",
    shellClass: "debug-shell-notes-text",
    color: "#8ecae6"
  },
  {
    id: "subtasks",
    label: "Subtasks",
    selector: ".subtask-list, .subtask-form",
    shellClass: "debug-shell-subtasks",
    color: "#a3e635"
  },
  {
    id: "ctptFrame",
    label: "CTPT frame",
    selector: ".mobile-pull-header",
    shellClass: "debug-shell-ctpt-frame",
    color: "#ff8bd1"
  },
  {
    id: "deckFrame",
    label: "Deck frame",
    selector: ".task-list-frame",
    shellClass: "debug-shell-deck-frame",
    color: "#5eead4"
  },
  {
    id: "deckTopSpacer",
    label: "Deck top spacer",
    selector: ".task-list-frame-spacer",
    shellClass: "debug-shell-deck-top-spacer",
    color: "#fb923c"
  }
];
const uiScaleVariables = {
  "--pane-edge-pad": 12,
  "--task-widget-pad": 8,
  "--task-handle-lane": 14,
  "--task-check-lane": 22,
  "--task-enter-size": 36,
  "--task-title-editor-size": 30,
  "--task-title-row-size": 24,
  "--task-delete-size": 38,
  "--sidebar-expanded-min": 260,
  "--sidebar-expanded-max": 330,
  "--sidebar-collapsed-width": 58,
  "--sidebar-control-size": 34,
  "--category-sidebar-gap": 18,
  "--header-card-height": 62
};
const taskNestHoverDelay = 520;
const taskDragScrollZone = 72;
const taskDragScrollMaxSpeed = 18;
const tabMenuTraceLimit = 160;
const bugReportSinkPort = 5189;
const defaultTimedCompletionSeconds = 3;
const minTimedCompletionSeconds = 0;
const maxTimedCompletionSeconds = 30;
const mobilePullHeaderHideOvershoot = 8;
const hideTaskNotesFieldToggle = true;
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
  const classes = ["svg-icon", `icon-${icon}`, className].filter(Boolean).join(" ");
  return `<span class="${classes}" aria-hidden="true"></span>`;
}

function getTaskCardStateIconMarkup(state) {
  if (state === "maximized") {
    return `<svg class="task-card-state-maximize-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 4h7v7M20 4l-8 8M11 20H4v-7M4 20l8-8"></path></svg>`;
  }
  return iconSvg("chevron-down", state === "open" ? "task-card-state-open-icon" : "");
}

function contextMenuDotsMarkup() {
  return `<span class="context-menu-dots" aria-hidden="true"><i></i><i></i><i></i></span>`;
}

function createMoveMarqueeElement() {
  const marquee = document.createElement("span");
  marquee.className = "move-marquee";
  marquee.setAttribute("aria-hidden", "true");
  marquee.innerHTML = `
    <svg focusable="false">
      <rect class="move-marquee-path" pathLength="100"></rect>
    </svg>
  `;
  return marquee;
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

function initTitleLayoutDebug() {
  const params = new URLSearchParams(window.location.search);

  if (params.get("debugTitle") === "0") {
    appState.uiDebug = false;
  } else if (params.get("debugTitle") === "1") {
    appState.uiDebug = true;
  }

  if (params.has("debugTitle")) {
    params.delete("debugTitle");
    const query = params.toString();
    const cleanUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", cleanUrl);
  }

  const panel = document.createElement("div");
  panel.className = "title-debug-panel";
  panel.textContent = "Title debug active";
  panel.addEventListener("click", handleDebugPanelClick);
  document.body.append(panel);


  const refreshPanel = (event) => {
    if (
      event?.target instanceof Element &&
      event.target.closest(".title-debug-panel")
    ) return;
    if (event?.target instanceof Element) {
      lastDebugSourceElement = getClosestDebugElement(event.target) || event.target;
    }
    window.requestAnimationFrame(() => {
      updateTitleLayoutDebugPanel(lastDebugSourceElement || document.activeElement, panel);
    });
  };

  document.addEventListener("pointerdown", refreshPanel, true);
  document.addEventListener("focusin", refreshPanel, true);
  document.addEventListener("input", refreshPanel, true);
  document.addEventListener("keyup", refreshPanel, true);
  document.addEventListener("wheel", refreshPanel, true);
  document.addEventListener("selectionchange", () =>
    updateTitleLayoutDebugPanel(lastDebugSourceElement || document.activeElement, panel)
  );
  window.addEventListener("resize", () => {
    updateTitleLayoutDebugPanel(lastDebugSourceElement || document.activeElement, panel);
  });
  window.setTimeout(() => {
    updateTitleLayoutDebugPanel(lastDebugSourceElement || document.activeElement, panel);
  }, 0);
}

function createAddressSlug(value) {
  return String(value || "")
    .trim()
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/gu, "")
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-+|-+$/gu, "") || "untitled";
}

function createTaskAddress(category, taskId) {
  const path = getTaskPath(category?.tasks || [], taskId);
  return `#/${[category?.name || "category", ...path.map((task) => task.title || "task")]
    .map(createAddressSlug)
    .map(encodeURIComponent)
    .join("/")}`;
}

function createAbsoluteTaskShortcutUrl(address) {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = address.startsWith("#") ? address.slice(1) : address;
  return url.href;
}

async function spawnTaskLocationShortcut(name, address) {
  const url = createAbsoluteTaskShortcutUrl(address);
  if (isMobileCategoryRail() && navigator.share) {
    try {
      await navigator.share({ title: name, text: name, url });
      return true;
    } catch (error) {
      if (error?.name === "AbortError") return false;
    }
  }
  if (!isMobileCategoryRail()) {
    const fileName = `${createAddressSlug(name)}.url`;
    downloadBlob(new Blob([`[InternetShortcut]\r\nURL=${url}\r\n`], { type: "application/internet-shortcut" }), fileName);
    return true;
  }
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(url);
    return true;
  }
  window.prompt("Copy shortcut address", url);
  return true;
}

function resolveTaskAddressFromLocation() {
  const segments = window.location.hash.replace(/^#\/?/u, "").split("/").filter(Boolean).map((part) => {
    try { return decodeURIComponent(part); } catch { return part; }
  });
  if (segments.length < 2) return false;
  const category = appState.categories.find((item) => createAddressSlug(item.name) === segments[0]);
  if (!category) return false;
  let tasks = category.tasks || [];
  const path = [];
  for (const segment of segments.slice(1)) {
    const task = tasks.find((item) => createAddressSlug(item.title) === segment);
    if (!task) return false;
    path.push(task);
    tasks = task.subtasks || [];
  }
  const destination = path.at(-1);
  if (!destination) return false;
  path.slice(0, -1).forEach((task) => { task.childrenOpen = true; });
  appState.activeCategoryId = category.id;
  appState.focusedElement = { type: "task", taskId: destination.id };
  rememberFocusedTaskForCategory(category.id, destination.id);
  return true;
}

function isTitleFocusHoldActive() {
  return Boolean(appState.uiDebug);
}

function updateTitleLayoutDebugPanel(sourceElement, panel) {
  if (!panel) return;
  if (!appState.uiDebug || !isDebugElementEnabled("taskCardDimensions")) {
    panel.hidden = true;
    panel.replaceChildren();
    return;
  }
  panel.hidden = false;
  const source = sourceElement instanceof Element ? sourceElement : null;
  const activeElement = getDebugRootElement(source);
  if (!activeElement) return;

  const debugTree = createDebugTree(activeElement);
  const visibleTree = filterDebugTree(debugTree, false);
  const mutedTree = filterDebugTree(debugTree, true);
  const showMuted = Boolean(panel.dataset.showMuted === "1");
  const copyRows = [];

  const toolbar = document.createElement("div");
  toolbar.className = "title-debug-toolbar";
  toolbar.append(
    createTitleDebugCopyButton(panel),
    createDebugPanelActionButton(titleDebugPanelCollapsed ? "show" : "hide", "toggle-title-debug-panel"),
    createDebugPanelActionButton("Expand all", "expand-all"),
    createDebugPanelActionButton("Collapse all", "collapse-all"),
    createDebugPanelActionButton(`Muted (${mutedTree.length})`, "toggle-muted", mutedTree.length === 0)
  );
  panel.classList.toggle("debug-panel-collapsed", titleDebugPanelCollapsed);
  if (titleDebugPanelCollapsed) {
    panel.dataset.copyText = copyRows.join("\n");
    panel.replaceChildren(toolbar);
    return;
  }

  const tree = document.createElement("div");
  tree.className = "title-debug-tree";
  tree.append(createDebugTreeHeader());
  visibleTree.forEach((node) => {
    tree.append(createDebugTreeNode(node, 0, copyRows));
  });

  const mutedSection = document.createElement("div");
  mutedSection.className = "title-debug-muted";
  mutedSection.hidden = !showMuted || mutedTree.length === 0;
  if (showMuted && mutedTree.length) {
    const mutedHeader = document.createElement("div");
    mutedHeader.className = "title-debug-muted-header";
    mutedHeader.textContent = "Muted";
    mutedSection.append(mutedHeader);
    mutedTree.forEach((node) => mutedSection.append(createMutedDebugNode(node, copyRows)));
  }

  panel.dataset.copyText = copyRows.join("\n");
  panel.replaceChildren(toolbar, tree, mutedSection);
}

function getDebugRootElement(source) {
  if (!(source instanceof Element)) return null;
  if (source.closest(".title-debug-panel")) return lastDebugSourceElement || null;
  return source.closest(".task-item") || getClosestDebugElement(source) || source;
}

function createDebugTree(rootElement) {
  return collectDebugChildNodes(rootElement, true);
}

function collectDebugChildNodes(element, includeSelf = false) {
  const nodes = [];
  const option = getDebugOptionForElement(element);
  if (includeSelf && option && isDebugElementEnabled(option.id)) {
    const node = createDebugNode(element, option);
    node.children = collectDebugChildNodes(element, false);
    return [node];
  }

  getDebugFirstOrderChildren(element).forEach((child) => {
    const childOption = getDebugOptionForElement(child);
    if (childOption && isDebugElementEnabled(childOption.id)) {
      const node = createDebugNode(child, childOption);
      node.children = collectDebugChildNodes(child, false);
      nodes.push(node);
    } else {
      nodes.push(...collectDebugChildNodes(child, false));
    }
  });

  return nodes;
}

function getDebugFirstOrderChildren(element) {
  return [...element.children].flatMap((child) => {
    const childDisplay = window.getComputedStyle(child).display;
    return childDisplay === "contents" ? [...child.children] : [child];
  });
}

function createDebugNode(element, option) {
  const key = getDebugElementKey(element, option);
  if (!debugExpandedKeys.has(key) && ["taskItem", "titleLine"].includes(option.id)) {
    debugExpandedKeys.add(key);
  }
  return {
    key,
    element,
    option,
    label: getDebugElementLabel(element, option),
    index: getDebugElementIndex(element),
    metrics: getDebugElementMetrics(element),
    children: []
  };
}

function filterDebugTree(nodes, muted) {
  return nodes.flatMap((node) => {
    const isMuted = debugMutedKeys.has(node.key);
    if (isMuted) {
      return muted ? [{ ...node, children: [] }] : [];
    }
    if (muted) return filterDebugTree(node.children, true);
    return [{ ...node, children: filterDebugTree(node.children, false) }];
  });
}

function createDebugTreeNode(node, depth, copyRows) {
  const rowWrap = document.createElement("div");
  rowWrap.className = "title-debug-node";
  rowWrap.style.setProperty("--debug-row-color", node.option.color);
  rowWrap.style.setProperty("--debug-depth", String(depth));

  const row = document.createElement("div");
  row.className = "title-debug-node-row";

  const expander = document.createElement("button");
  expander.className = "title-debug-expander";
  expander.type = "button";
  expander.dataset.debugAction = "toggle";
  expander.dataset.debugKey = node.key;
  expander.disabled = node.children.length === 0;
  expander.textContent = debugExpandedKeys.has(node.key) ? "v" : ">";
  expander.setAttribute("aria-label", `${debugExpandedKeys.has(node.key) ? "Collapse" : "Expand"} ${node.label}`);

  const label = document.createElement("span");
  label.className = "title-debug-node-label";
  label.textContent = node.label;

  const muteButton = document.createElement("button");
  muteButton.className = "title-debug-node-action";
  muteButton.type = "button";
  muteButton.dataset.debugAction = "mute";
  muteButton.dataset.debugKey = node.key;
  muteButton.textContent = "mute";

  row.append(expander, label, createDebugGridCell(node.index), ...createDebugMetricCells(node.metrics), muteButton);
  rowWrap.append(row);

  copyRows.push(`${"  ".repeat(depth)}${node.label}\tindex:${node.index}\t${formatDebugMetricCopy(node.metrics)}`);

  if (debugExpandedKeys.has(node.key)) {
    node.children.forEach((child) => rowWrap.append(createDebugTreeNode(child, depth + 1, copyRows)));
  }

  return rowWrap;
}

function createMutedDebugNode(node, copyRows) {
  const row = document.createElement("div");
  row.className = "title-debug-muted-node";
  row.style.setProperty("--debug-row-color", node.option.color);

  const label = document.createElement("span");
  label.textContent = node.label;

  const recallButton = document.createElement("button");
  recallButton.type = "button";
  recallButton.dataset.debugAction = "recall";
  recallButton.dataset.debugKey = node.key;
  recallButton.textContent = "recall";

  row.append(label, recallButton);
  copyRows.push(`[muted] ${node.label}\t${formatDebugMetricCopy(node.metrics)}`);
  return row;
}

function createDebugTreeHeader() {
  const header = document.createElement("div");
  header.className = "title-debug-node-row title-debug-node-header";
  ["", "element", "index", ...getDebugMetricLabels(), ""].forEach((label) => {
    header.append(createDebugGridCell(label));
  });
  return header;
}

function createDebugMetricCells(metrics) {
  return getDebugMetricLabels().map((label) => createDebugGridCell(metrics[label] ?? "-"));
}

function createDebugGridCell(value) {
  const cell = document.createElement("span");
  cell.className = "title-debug-grid-cell";
  cell.textContent = value;
  return cell;
}

function getDebugMetricLabels() {
  return ["top", "bottom", "h", "w", "pt", "pb", "bt", "bb", "scroll", "align", "self"];
}

function createDebugPanelActionButton(label, action, disabled = false) {
  const button = document.createElement("button");
  button.className = "title-debug-panel-action";
  button.type = "button";
  button.dataset.debugAction = action;
  button.disabled = disabled;
  button.textContent = label;
  return button;
}

function handleDebugPanelClick(event) {
  const button = event.target.closest("[data-debug-action]");
  if (!button) return;

  event.stopPropagation();
  const action = button.dataset.debugAction;
  const key = button.dataset.debugKey;
  if (action === "toggle" && key) {
    toggleDebugExpandedKey(key);
  } else if (action === "mute" && key) {
    debugMutedKeys.add(key);
  } else if (action === "recall" && key) {
    debugMutedKeys.delete(key);
  } else if (action === "expand-all") {
    getCurrentDebugTreeKeys().forEach((treeKey) => debugExpandedKeys.add(treeKey));
  } else if (action === "collapse-all") {
    debugExpandedKeys.clear();
  } else if (action === "toggle-muted") {
    const panel = button.closest(".title-debug-panel");
    panel.dataset.showMuted = panel.dataset.showMuted === "1" ? "0" : "1";
  } else if (action === "toggle-title-debug-panel") {
    titleDebugPanelCollapsed = !titleDebugPanelCollapsed;
  } else if (action === "report-ui-bug") {
    reportUiBug();
    return;
  } else {
    return;
  }

  updateTitleLayoutDebugPanel(lastDebugSourceElement || document.activeElement, document.querySelector(".title-debug-panel"));
}

function toggleDebugExpandedKey(key) {
  if (debugExpandedKeys.has(key)) {
    debugExpandedKeys.delete(key);
  } else {
    debugExpandedKeys.add(key);
  }
}

function getCurrentDebugTreeKeys() {
  const root = getDebugRootElement(lastDebugSourceElement || document.activeElement);
  if (!root) return [];
  const keys = [];
  const visit = (node) => {
    keys.push(node.key);
    node.children.forEach(visit);
  };
  createDebugTree(root).forEach(visit);
  return keys;
}

function getDebugElementMetrics(element) {
  const rect = element.getBoundingClientRect();
  const styles = window.getComputedStyle(element);
  const scroll =
    element instanceof HTMLTextAreaElement || element instanceof HTMLInputElement
      ? `${element.scrollTop}/${element.clientHeight}/${element.scrollHeight}`
      : "-";
  return {
    top: rect.top.toFixed(1),
    bottom: rect.bottom.toFixed(1),
    h: rect.height.toFixed(1),
    w: rect.width.toFixed(1),
    pt: formatDebugNumber(styles.paddingTop),
    pb: formatDebugNumber(styles.paddingBottom),
    bt: formatDebugNumber(styles.borderTopWidth),
    bb: formatDebugNumber(styles.borderBottomWidth),
    scroll,
    align: styles.alignItems || "-",
    self: styles.alignSelf || "-"
  };
}

function formatDebugMetricCopy(metrics) {
  return Object.entries(metrics).map(([key, value]) => `${key}:${value}`).join("\t");
}

function getDebugElementLabel(element, option) {
  return option.label;
}

function getDebugElementIndex(element) {
  if (!(element instanceof Element)) return "-";

  const siblings = [...(element.parentElement?.children || [])]
    .flatMap((child) => {
      const childDisplay = window.getComputedStyle(child).display;
      return childDisplay === "contents" ? [...child.children] : [child];
    })
    .filter((sibling) => {
      const option = getDebugOptionForElement(sibling);
      return option && isDebugElementEnabled(option.id);
    });
  const index = siblings.indexOf(element);
  return index >= 0 ? String(index + 1) : "-";
}

function getDebugElementKey(element, option) {
  const taskItem = element.matches(".task-item") ? element : element.closest(".task-item");
  const taskId = taskItem?.dataset.id || "";
  if (taskId) {
    const parentId = element.matches(".task-item") ? element.dataset.parentId || "" : "";
    return `${option.id}:${taskId}:${parentId}`;
  }

  return `${option.id}:${getDebugElementPath(element)}`;
}

function getDebugElementPath(element) {
  const parts = [];
  let current = element;
  while (current && current !== document.body) {
    const index = [...current.parentElement?.children || []].indexOf(current);
    parts.unshift(`${current.tagName.toLowerCase()}:${index}`);
    current = current.parentElement;
  }
  return parts.join("/");
}

function getClosestDebugElement(element) {
  if (!(element instanceof Element)) return null;
  return debugElementOptions
    .slice()
    .reverse()
    .map((option) => element.closest(option.selector))
    .find((candidate) => candidate instanceof Element) || null;
}

function getDebugOptionForElement(element) {
  if (!(element instanceof Element)) return null;
  return debugElementOptions.find((option) => element.matches(option.selector)) || null;
}

function createTitleDebugCopyButton(panel) {
  const button = document.createElement("button");
  button.className = "title-debug-copy";
  button.type = "button";
  button.textContent = "{}";
  button.setAttribute("aria-label", "Copy UI debug panel");
  button.title = "Copy debug panel";
  button.addEventListener("click", async (event) => {
    event.stopPropagation();
    try {
      await copyTextToClipboard(panel.dataset.copyText || "");
      button.textContent = "ok";
    } catch (error) {
      console.error("Failed to copy UI debug panel:", error);
      button.textContent = "!";
    }
    window.setTimeout(() => {
      button.textContent = "{}";
    }, 900);
  });
  return button;
}

function createTitleDebugCell(text, className = "", rowColor = "") {
  const cell = document.createElement("span");
  if (className) cell.className = className;
  if (rowColor) cell.style.setProperty("--debug-row-color", rowColor);
  cell.textContent = text;
  return cell;
}

function formatDebugNumber(value) {
  const number = Number.parseFloat(value);
  return Number.isFinite(number) ? number.toFixed(1) : "-";
}

function createDefaultDebugElements() {
  return Object.fromEntries(debugElementOptions.map((option) => [option.id, option.defaultEnabled !== false]));
}

function normalizeDebugElements(debugElements) {
  const normalized = createDefaultDebugElements();
  if (!debugElements || typeof debugElements !== "object" || Array.isArray(debugElements)) {
    return normalized;
  }

  debugElementOptions.forEach((option) => {
    if (typeof debugElements[option.id] === "boolean") {
      normalized[option.id] = debugElements[option.id];
    }
  });
  return normalized;
}

function isDebugElementEnabled(id) {
  return appState.debugElements?.[id] !== false;
}

function createDefaultHotkeys() {
  return Object.fromEntries(hotkeyActions.map((action) => [action.id, action.defaultShortcut]));
}

function normalizeHotkeys(hotkeys) {
  const normalized = createDefaultHotkeys();
  if (!hotkeys || typeof hotkeys !== "object" || Array.isArray(hotkeys)) return normalized;

  const isBeforeNotesHotkeySplit =
    normalizeHotkeyString(hotkeys.focusTaskInput) === "Alt+N" &&
    !Object.prototype.hasOwnProperty.call(hotkeys, "editTaskNotes");
  const isBeforeUnifiedMoveHotkey = normalizeHotkeyString(hotkeys.moveTask) === "Alt+M";
  hotkeyActions.forEach((action) => {
    if (isBeforeNotesHotkeySplit && action.id === "focusTaskInput") return;
    if (isBeforeUnifiedMoveHotkey && action.id === "moveTask") return;
    const shortcut = normalizeHotkeyString(hotkeys[action.id]);
    if (shortcut) normalized[action.id] = shortcut;
  });
  if (normalizeHotkeyString(hotkeys.focusTaskInput) === "N") {
    normalized.focusTaskInput = "Shift+A";
  }
  const oldNotesShortcut = normalizeHotkeyString(hotkeys.editTaskNotes);
  if (!hotkeys.focusContentEditor && oldNotesShortcut && oldNotesShortcut !== "Alt+N") {
    normalized.focusContentEditor = oldNotesShortcut;
  }
  return normalized;
}

function normalizeFocusedElement(focusedElement, fallbackTaskId = "") {
  if (focusedElement && typeof focusedElement === "object" && !Array.isArray(focusedElement)) {
    const type = ["crControl", "category", "categoryTitleControl", "task", "subtaskInput", "taskInput", "archive"].includes(focusedElement.type) ? focusedElement.type : "task";
    const taskId = typeof focusedElement.taskId === "string" ? focusedElement.taskId : "";
    return { type, taskId };
  }

  return {
    type: "task",
    taskId: typeof fallbackTaskId === "string" ? fallbackTaskId : ""
  };
}

function normalizeHotkeyString(value) {
  if (typeof value !== "string") return "";
  const parts = value
    .split("+")
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length === 0) return "";

  const modifiers = new Set();
  let key = "";
  parts.forEach((part) => {
    const lower = part.toLowerCase();
    if (["ctrl", "control"].includes(lower)) modifiers.add("Ctrl");
    else if (["cmd", "command", "meta"].includes(lower)) modifiers.add("Meta");
    else if (lower === "alt" || lower === "option") modifiers.add("Alt");
    else if (lower === "shift") modifiers.add("Shift");
    else key = formatHotkeyKey(part);
  });

  if (!key) return "";
  return [...["Ctrl", "Meta", "Alt", "Shift"].filter((modifier) => modifiers.has(modifier)), key].join("+");
}

function shortcutFromKeyboardEvent(event) {
  const key = formatHotkeyKey(event.key);
  if (!key || ["Control", "Meta", "Alt", "Shift"].includes(key)) return "";

  return [
    event.ctrlKey ? "Ctrl" : "",
    event.metaKey ? "Meta" : "",
    event.altKey ? "Alt" : "",
    event.shiftKey ? "Shift" : "",
    key
  ].filter(Boolean).join("+");
}

function formatHotkeyKey(key) {
  const keyName = String(key || "").trim();
  if (!keyName) return "";
  if (keyName.length === 1) return keyName.toUpperCase();

  const aliases = {
    " ": "Space",
    arrowup: "ArrowUp",
    arrowdown: "ArrowDown",
    arrowleft: "ArrowLeft",
    arrowright: "ArrowRight",
    escape: "Escape",
    esc: "Escape",
    enter: "Enter",
    return: "Enter",
    backspace: "Backspace",
    delete: "Delete",
    del: "Delete",
    tab: "Tab"
  };
  return aliases[keyName.toLowerCase()] || keyName[0].toUpperCase() + keyName.slice(1);
}

function getHotkeyActionForEvent(event) {
  const shortcut = shortcutFromKeyboardEvent(event);
  if (!shortcut) return null;
  return hotkeyActions.find((action) => appState.hotkeys?.[action.id] === shortcut) || null;
}

let appState = loadState();
let pendingCategoryEditId = null;
let pendingActiveCategoryEditId = null;
let notesMeasureContext = null;
let inlineEditGeneration = 0;
let auth = null;
let provider = null;
let firebaseAuthApi = null;
let firestoreApi = null;
let firebaseApp = null;
let firestoreDb = null;
let firestorePersistenceEnabled = false;
let currentUser = null;
let cloudSaveTimer = null;
let isApplyingCloudState = false;
let cloudUnsubscribe = null;
let lastSyncedRevision = readStoredSyncRevision();
let cloudRevision = lastSyncedRevision;
let hasPendingCloudSave = false;
let lastCloudSyncError = null;
const syncDeviceId = readOrCreateSyncDeviceId();
let lastLocalDataMutationAt = 0;
let lastCloudAcknowledgedLocalMutationAt = 0;
let pullStartY = null;
let pullDistance = 0;
let pullRefreshing = false;
let taskDragState = null;
let taskMoveFadeId = null;
let taskPinAnimationId = "";
let taskEditModeState = null;
const pendingTaskMenuFrameRevealTokens = new WeakMap();
const taskWidgetFrameScrollPositions = new Map();
let categoryRailReturnTarget = null;
let completionTimers = new Map();
let suppressNextTaskClick = false;
let suppressTaskClickTimer = null;
let lastPointerDownTarget = null;
let textFocusPointerTarget = null;
let textFocusPointerId = null;
let textFocusClickTarget = null;
let textFocusPointerStartX = 0;
let textFocusPointerStartY = 0;
let textFocusPointerMaxDistance = 0;
let mobileCategoryExpanded = false;
let sidebarTitleResizeFrame = null;
let activeTagPicker = null;
let activeTagPickerSession = null;
let activeTagCustomization = null;
let activeDateTimePicker = null;
let lastDebugSourceElement = null;
let titleDebugPanelCollapsed = false;
let recordingHotkeyActionId = null;
let focusedHotkeyActionId = "";
let activeFindScope = "subject";
let focusedFindResultIndex = -1;
let currentFindMatches = [];
let keyboardMoveState = null;
let categoryMoveState = null;
let activeTaskContextMenu = null;
let maximizedTaskView = null;
let activeContentLinkEditor = null;
let activeInlineCommandPalette = null;
let activeGlobalContextMenu = null;
let pendingBugReportDraft = null;
let mobileTaskMoveControls = null;
let categoryMoveControls = null;
let taskWidgetFrameBoundsFrame = null;
let suppressTaskWidgetFrameScrollSave = false;
let dsmProjection = null;
let dsmFrameHistory = [];
let dsmStructuralHistory = [];
let dsmTickIndex = 0;
let dsmPositionSaveTimer = null;
let suppressDsmPhysicalScroll = false;
let dsmNavigationAnimationFrame = null;
let dsmNavigationAnimationToken = 0;
let pendingDsmModelRebase = null;
let activeDsmCaretNavigation = null;
let mobileNotesCaretRevealToken = 0;
let categoryMoveFadeId = "";
let categoryMoveRestoreAddPullOpen = null;
let categoryLongPressTimer = null;
let categoryLongPressPointerId = null;
let taskCheckboxSpaceHeld = false;
let taskCheckboxSpaceLastTaskId = "";
let taskCheckboxSpaceTargetChecked = null;
let pendingArchiveFocusHandoff = null;
let shouldCenterInitialTaskDeckFocus = true;
let mobileTaskCameraFrame = null;
let mobileTaskCameraHandoffAnimations = [];
let mobileIndentAlignmentTaskId = "";
let mobileIndentFocusPriorityTaskId = "";
let mobileCategoryTitlePull = 0;
let mobileCategoryTitleSnapUntil = 0;
let mobileCategoryAddPullOpen = true;
let mobileCategoryRailGesture = null;
let mobileTaskDeckPullGesture = null;
let mobileDsmGestureSequence = 0;
let mobileDsmGlideFrame = null;
let mobileDsmGlideToken = 0;
let mobileTaskDeckManualScrollUntil = 0;
let mobileTaskDeckLastScrollTop = 0;
let mobileDeckDeferredActivation = null;
let mobileEditorVisibilitySuppressedUntil = 0;
let pendingCloudUiMutation = null;
let inlineTagRowDragState = null;
const inlineTagRowMetrics = new Map();
let taskTitleScrollDragState = null;
let pendingMobileTaskCameraBehavior = "";
let pendingMobileTaskCameraHandoff = null;
let newTaskEnterWheelReady = false;
let categorySortingWheelReady = false;
let taskCardStateWheelReady = false;
let temporaryNewTaskEnterMode = "";
let temporaryNewTaskEnterKeyDown = false;
let stickyNewTaskEnterChordDown = false;
const debugExpandedKeys = new Set();
const debugMutedKeys = new Set();
let tabMenuTraceEntries = [];
let tabMenuTraceIndex = 0;
let layoutDebugHistory = [];
let layoutDebugFrameIndex = 0;
const mobileTapGestureThreshold = 7;

window.addEventListener("resize", () => {
  closeTaskContextMenu();
  if (keyboardMoveState?.mode === "mobile" && !isMobileCategoryRail()) {
    cancelKeyboardMove();
    return;
  }
  renderShell();
  scheduleResizeSidebarTitle();
  updateCategoryTitleControlLayout();
  scheduleMobileTaskCamera(getFocusedTaskId(), "auto", true);
  scheduleTaskWidgetFrameBounds();
});
window.visualViewport?.addEventListener("resize", handleMobileVisualViewportChange);
window.visualViewport?.addEventListener("scroll", () => {
  handleMobileVisualViewportChange();
  scheduleTaskWidgetFrameBounds();
});

document.addEventListener("click", handleTabMenuTraceInputEvent, true);
document.addEventListener("keydown", handleTabMenuTraceInputEvent, true);
document.addEventListener("keydown", handleDsmCaretNavigationKeyDown, true);
document.addEventListener("keyup", handleDsmCaretNavigationKeyUp, true);

function handleTabMenuTraceInputEvent(event) {
  if (!shouldRecordTabMenuTraceEvent(event)) return;
  recordTabMenuTraceEvent(event, "before");
  queueTabMenuTraceAfterEvent(event);
}

function shouldRecordTabMenuTraceEvent(event) {
  if (!event || bugReportDialog?.contains?.(event.target)) return false;
  const target = event.target instanceof Element ? event.target : null;
  if (target?.closest?.(".task-item")) return true;
  return appState.focusedElement?.type === "task" && Boolean(appState.focusedElement.taskId);
}
list?.addEventListener("scroll", () => {
  handleMobileTaskPaneScroll();
  scheduleTaskWidgetFrameBounds();
}, { passive: true });
list?.addEventListener("scroll", preserveTaskContextMenuAnchor, { passive: true });
list?.addEventListener("touchmove", markMobileTaskDeckManualScroll, { passive: true });
list?.addEventListener("touchstart", handleMobileTaskDeckTouchStart, { passive: false });
list?.addEventListener("touchmove", handleMobileTaskDeckTouchMove, { passive: false });
list?.addEventListener("touchend", handleMobileTaskDeckTouchEnd, { passive: true });
list?.addEventListener("touchcancel", handleMobileTaskDeckTouchEnd, { passive: true });
list?.addEventListener("click", handleInlineTagRowClick, true);
list?.addEventListener("pointerdown", handleTaskTitleScrollPointerDown, true);
list?.addEventListener("pointermove", handleTaskTitleScrollPointerMove, true);
list?.addEventListener("pointerup", handleTaskTitleScrollPointerEnd, true);
list?.addEventListener("pointercancel", handleTaskTitleScrollPointerEnd, true);
handleMobileVisualViewportChange();
if ("ResizeObserver" in window && sidebarTitle) {
  new ResizeObserver(scheduleResizeSidebarTitle).observe(sidebarTitle);
}

document.addEventListener(
  "pointerdown",
  (event) => {
    lastPointerDownTarget = event.target;
    const textTarget = getTextFocusTarget(event.target);
    textFocusPointerTarget = textTarget;
    textFocusPointerId = textTarget ? event.pointerId : null;
    textFocusClickTarget = null;
    textFocusPointerStartX = event.clientX;
    textFocusPointerStartY = event.clientY;
    textFocusPointerMaxDistance = 0;

    if (shouldDelayNativeTextFocus(textTarget)) {
      event.preventDefault();
    }
  },
  true
);

document.addEventListener(
  "pointermove",
  (event) => {
    if (!textFocusPointerTarget || event.pointerId !== textFocusPointerId) return;
    textFocusPointerMaxDistance = Math.max(
      textFocusPointerMaxDistance,
      Math.hypot(event.clientX - textFocusPointerStartX, event.clientY - textFocusPointerStartY)
    );
  },
  true
);

document.addEventListener(
  "pointerup",
  (event) => {
    const textTarget = getTextFocusTarget(event.target);
    const isSameField =
      textTarget &&
      textTarget === textFocusPointerTarget &&
      (textFocusPointerId === null || event.pointerId === textFocusPointerId);
    const releaseDistance = Math.hypot(
      event.clientX - textFocusPointerStartX,
      event.clientY - textFocusPointerStartY
    );
    const wasTap = Math.max(textFocusPointerMaxDistance, releaseDistance) < mobileTapGestureThreshold;

    textFocusClickTarget = isSameField && wasTap ? textTarget : null;

    if (isSameField && wasTap && shouldDelayNativeTextFocus(textTarget)) {
      focusWithoutScrolling(textTarget);
    }

    textFocusPointerTarget = null;
    textFocusPointerId = null;
    textFocusPointerMaxDistance = 0;
  },
  true
);

document.addEventListener(
  "pointercancel",
  (event) => {
    if (textFocusPointerId !== null && event.pointerId !== textFocusPointerId) return;
    textFocusPointerTarget = null;
    textFocusPointerId = null;
    textFocusClickTarget = null;
    textFocusPointerMaxDistance = 0;
  },
  true
);

document.addEventListener("touchstart", handlePullStart, { passive: true });
document.addEventListener("touchmove", handlePullMove, { passive: false });
document.addEventListener("touchend", handlePullEnd);
document.addEventListener("touchcancel", resetPullRefresh);
document.addEventListener("keyup", (event) => {
  if (event.key === " ") resetTaskCheckboxSpaceHold();
});
window.addEventListener("blur", () => {
  resetTaskCheckboxSpaceHold();
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") flushCloudSave();
});
document.addEventListener("focusout", schedulePendingCloudUiMutation);
window.addEventListener("pagehide", flushCloudSave);
list.addEventListener("scroll", () => {
  if (taskDragState) updateTaskDragScrollAffordance();
  scheduleTaskWidgetFrameBounds();
});
list.addEventListener(
  "wheel",
  (event) => {
    cancelMobileDsmGlide();
    markMobileTaskDeckManualScroll();
    const delta = normalizeWheelDeltaY(event);
    if (applyDsmTimelineDelta(delta, { source: "wheel" })) {
      event.preventDefault();
      event.stopPropagation();
    }
  },
  { passive: false, capture: true }
);

function normalizeWheelDeltaY(event) {
  let delta = Number(event.deltaY) || 0;
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) delta *= 16;
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) delta *= list?.clientHeight || window.innerHeight || 800;
  return delta;
}

function getUiBugReportSinkUrl() {
  const host = window.location.hostname || "127.0.0.1";
  return `http://${host}:${bugReportSinkPort}/bug-report`;
}

async function reportUiBug(options = {}) {
  const bugId = options.bugId || createBugReportCode();
  const summary = String(options.summary || "Marked from bug report dialog").trim() || "Marked from bug report dialog";
  const affiliation = normalizeBugReportAffiliation(options.affiliation);
  const marker = {
    kind: "bug-marker",
    bugId,
    summary,
    affiliation,
    at: new Date().toISOString()
  };

  const payload = createUiBugReportPayload(bugId, marker, { summary, affiliation });
  const endpoint = getUiBugReportSinkUrl();
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
  } catch (error) {
    console.warn("Failed to write UI bug report:", error);
  }
  recordLocalBugReportIndexEntry({
    code: bugId,
    description: summary,
    affiliation,
    createdAt: marker.at
  });
  return { bugId, summary, affiliation, createdAt: marker.at };
}

function createUiBugReportPayload(bugId, marker, options = {}) {
  const affiliation = normalizeBugReportAffiliation(options.affiliation || marker.affiliation);
  const focusedTaskId = appState.focusedElement?.type === "task" ? appState.focusedElement.taskId : "";
  const payload = {
    format: "choreganizer.ui-bug-report",
    version: 1,
    appVersion,
    bugId,
    summary: options.summary || marker.summary || "",
    affiliation,
    marker,
    href: window.location.href,
    userAgent: navigator.userAgent,
    platform: isMobileCategoryRail() ? "mobile" : "desktop",
    capturedAt: new Date().toISOString(),
    viewport: createViewportDebugSummary(),
    focus: createActiveElementDebugSummary(),
    notesCaret: options.notesCaret || pendingBugReportDraft?.notesCaret || createNotesCaretDebugSnapshot(),
    taskDeck: createTaskDeckGeometrySummary(),
    visibleTasks: createVisibleTaskGeometrySnapshot({ includeControls: true }),
    openMenus: createOpenMenuDebugSummary(),
    activeTask: createActiveTaskDebugSummary(),
    appState: {
      activeCategoryId: appState.activeCategoryId,
      focusedElement: appState.focusedElement,
      uiDebug: Boolean(appState.uiDebug)
    }
  };
  if (affiliation === "tabmenu") {
    payload.tabmenu = {
      data: createTaskTabMenuDataSnapshot(focusedTaskId),
      rendered: createRenderedTaskTabMenuSnapshot(focusedTaskId),
      trace: tabMenuTraceEntries.slice(-tabMenuTraceLimit)
    };
  }
  if (affiliation === "layout") {
    const currentFrame = createSubjectLayoutDebugFrame("bug-report-current");
    payload.layout = {
      atShortcut: pendingBugReportDraft?.layoutAtShortcut || null,
      current: currentFrame,
      frames: [...layoutDebugHistory, currentFrame].filter(Boolean).slice(-layoutDebugHistoryLimit)
    };
  }
  if (affiliation === "dsm") {
    const currentModel = captureDsmFrame("bug-report-current", {
      position: getStoredDsmTimelinePosition(),
      physicalScrollTop: list?.scrollTop || 0,
      rootedTaskId: "",
      delta: 0
    });
    payload.dsm = {
      phase: dsmPhase,
      timelinePosition: getStoredDsmTimelinePosition(),
      currentModel,
      frames: [...dsmFrameHistory, currentModel].slice(-dsmFrameHistoryLimit),
      structuralTransitions: dsmStructuralHistory.slice(-dsmStructuralHistoryLimit),
      pendingModelRebase: pendingDsmModelRebase ? { ...pendingDsmModelRebase } : null
    };
  }
  if (affiliation === "cloud-sync") {
    payload.sync = {
      online: navigator.onLine,
      currentUser: currentUser ? { uid: currentUser.uid, email: currentUser.email || "" } : null,
      firestorePersistenceEnabled,
      cloudRevision,
      lastSyncedRevision,
      hasPendingCloudSave,
      lastCloudSyncError,
      lastLocalDataMutationAt,
      lastCloudAcknowledgedLocalMutationAt
    };
  }
  if (affiliation === "contextmenu") {
    payload.contextmenu = {
      activeGlobalContextMenu: Boolean(activeGlobalContextMenu),
      activeTaskContextMenu: Boolean(activeTaskContextMenu),
      openMenus: createOpenMenuDebugSummary()
    };
  }
  return payload;
}

function setBugReportDialogStatus(message, type = "") {
  if (!bugReportStatus) return;
  bugReportStatus.textContent = message;
  bugReportStatus.classList.toggle("success", type === "success");
  bugReportStatus.classList.toggle("error", type === "error");
}

function createBugReportCode(date = new Date()) {
  const stamp = date.toISOString().replace(/[-:.TZ]/gu, "").slice(0, 14);
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0");
  return `BUG-${stamp}-${suffix}`;
}

function openBugReportDialog() {
  if (!bugReportDialog) return;
  pendingBugReportDraft = {
    bugId: createBugReportCode(),
    notesCaret: createNotesCaretDebugSnapshot(),
    layoutAtShortcut: recordSubjectLayoutDebugFrame("bug-report-shortcut")
  };
  bugReportCode.textContent = pendingBugReportDraft.bugId;
  if (bugReportVersion) bugReportVersion.textContent = `Version ${appVersion}`;
  bugReportAffiliation.value = readStoredBugReportAffiliation();
  bugReportSummary.value = "";
  setBugReportDialogStatus("");
  bugReportDialog.hidden = false;
  focusWithoutScrolling(bugReportSummary);
}

function closeBugReportDialog() {
  if (!bugReportDialog) return;
  bugReportDialog.hidden = true;
  pendingBugReportDraft = null;
  setBugReportDialogStatus("");
}

async function submitBugReportDialog() {
  if (!pendingBugReportDraft) {
    openBugReportDialog();
    return;
  }
  const summary = bugReportSummary?.value.trim() || "";
  const affiliation = storeBugReportAffiliation(bugReportAffiliation?.value);
  bugReportSubmitButton.disabled = true;
  setBugReportDialogStatus("Saving bug snapshot...");
  try {
    const report = await reportUiBug({
      bugId: pendingBugReportDraft.bugId,
      summary,
      affiliation
    });
    setBugReportDialogStatus(`Saved ${report.bugId}.`, "success");
    window.setTimeout(closeBugReportDialog, 450);
  } finally {
    bugReportSubmitButton.disabled = false;
  }
}

function normalizeBugReportAffiliation(value) {
  const normalized = String(value || "").trim().toLowerCase();
  if (normalized === "deck" || normalized === "layout") return "layout";
  if (normalized === "sync" || normalized === "cloud sync") return "cloud-sync";
  if (normalized === "tab menu" || normalized === "tab-menu") return "tabmenu";
  if (normalized === "context menu" || normalized === "context-menu") return "contextmenu";
  return bugReportAffiliationIds.includes(normalized) ? normalized : "layout";
}

function readStoredBugReportAffiliation() {
  try {
    return normalizeBugReportAffiliation(localStorage.getItem(bugReportAffiliationKey));
  } catch {
    return "layout";
  }
}

function storeBugReportAffiliation(value) {
  const affiliation = normalizeBugReportAffiliation(value);
  try {
    localStorage.setItem(bugReportAffiliationKey, affiliation);
  } catch {
    // Noncritical preference; bug reporting still works without storage.
  }
  return affiliation;
}

function normalizeLocalBugReports(reports) {
  if (!Array.isArray(reports)) return [];
  const byCode = new Map();
  reports.forEach((report) => {
    const code = typeof report?.code === "string" ? report.code.trim() : "";
    if (!code) return;
    const createdAt = typeof report.createdAt === "string" && report.createdAt
      ? report.createdAt
      : new Date().toISOString();
    byCode.set(code, {
      code,
      description: typeof report.description === "string" ? report.description.slice(0, 240) : "",
      affiliation: normalizeBugReportAffiliation(report.affiliation),
      createdAt
    });
  });
  return [...byCode.values()].sort((first, second) => second.createdAt.localeCompare(first.createdAt)).slice(0, 80);
}

function recordLocalBugReportIndexEntry(report) {
  appState.localBugReports = normalizeLocalBugReports([report, ...(appState.localBugReports || [])]);
  if (isLocalFeatureManifestSeedHost()) {
    refreshLocalFeatureManifestCategory();
  }
  saveViewAndRender();
}

function createViewportDebugSummary() {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
    devicePixelRatio: window.devicePixelRatio || 1,
    visualViewport: createVisualViewportDebugSummary()
  };
}

function createVisualViewportDebugSummary() {
  const viewport = window.visualViewport;
  if (!viewport) return null;
  return {
    width: Math.round(viewport.width),
    height: Math.round(viewport.height),
    offsetLeft: Math.round(viewport.offsetLeft),
    offsetTop: Math.round(viewport.offsetTop),
    scale: viewport.scale
  };
}

function createElementGeometrySummary(element) {
  if (!(element instanceof HTMLElement)) return null;
  const rect = element.getBoundingClientRect();
  return {
    tagName: element.tagName.toLowerCase(),
    id: element.id || "",
    classes: Array.from(element.classList || []).slice(0, 10),
    hidden: element.hidden || getComputedStyle(element).display === "none",
    rect: {
      left: Math.round(rect.left),
      top: Math.round(rect.top),
      right: Math.round(rect.right),
      bottom: Math.round(rect.bottom),
      width: Math.round(rect.width),
      height: Math.round(rect.height)
    },
    scroll: {
      left: Math.round(element.scrollLeft || 0),
      top: Math.round(element.scrollTop || 0),
      width: Math.round(element.scrollWidth || 0),
      height: Math.round(element.scrollHeight || 0),
      clientWidth: Math.round(element.clientWidth || 0),
      clientHeight: Math.round(element.clientHeight || 0)
    }
  };
}

function createPreciseLayoutElementSummary(element) {
  if (!(element instanceof HTMLElement)) return null;
  const rect = element.getBoundingClientRect();
  const styles = getComputedStyle(element);
  const precise = (value) => Math.round(value * 1000) / 1000;
  return {
    tagName: element.tagName.toLowerCase(),
    id: element.id || "",
    classes: Array.from(element.classList || []),
    connected: element.isConnected,
    contentEditable: element.getAttribute("contenteditable") || "",
    rect: {
      left: precise(rect.left), top: precise(rect.top), right: precise(rect.right), bottom: precise(rect.bottom),
      width: precise(rect.width), height: precise(rect.height)
    },
    offsets: {
      top: element.offsetTop, left: element.offsetLeft,
      width: element.offsetWidth, height: element.offsetHeight
    },
    scroll: {
      left: precise(element.scrollLeft || 0), top: precise(element.scrollTop || 0),
      width: precise(element.scrollWidth || 0), height: precise(element.scrollHeight || 0),
      clientWidth: precise(element.clientWidth || 0), clientHeight: precise(element.clientHeight || 0)
    },
    computed: {
      display: styles.display, position: styles.position, boxSizing: styles.boxSizing,
      width: styles.width, height: styles.height, minWidth: styles.minWidth, minHeight: styles.minHeight,
      maxWidth: styles.maxWidth, maxHeight: styles.maxHeight,
      paddingTop: styles.paddingTop, paddingRight: styles.paddingRight,
      paddingBottom: styles.paddingBottom, paddingLeft: styles.paddingLeft,
      marginTop: styles.marginTop, marginRight: styles.marginRight,
      marginBottom: styles.marginBottom, marginLeft: styles.marginLeft,
      borderTopWidth: styles.borderTopWidth, borderRightWidth: styles.borderRightWidth,
      borderBottomWidth: styles.borderBottomWidth, borderLeftWidth: styles.borderLeftWidth,
      gridTemplateColumns: styles.gridTemplateColumns, gridTemplateRows: styles.gridTemplateRows,
      gridColumn: styles.gridColumn, gridRow: styles.gridRow,
      gap: styles.gap, rowGap: styles.rowGap, columnGap: styles.columnGap,
      alignItems: styles.alignItems, alignSelf: styles.alignSelf,
      justifyItems: styles.justifyItems, justifySelf: styles.justifySelf,
      lineHeight: styles.lineHeight, fontSize: styles.fontSize,
      overflowX: styles.overflowX, overflowY: styles.overflowY, transform: styles.transform
    }
  };
}

function createSubjectLayoutDebugFrame(source, taskId = "") {
  if (!list) return null;
  const editingItem = list.querySelector(".task-item:has(.task-title.title-editing)");
  const focusedTaskId = appState.focusedElement?.type === "task" ? appState.focusedElement.taskId : "";
  const resolvedTaskId = taskId || editingItem?.dataset.id || focusedTaskId;
  const item = resolvedTaskId
    ? list.querySelector(`.task-item[data-id="${CSS.escape(resolvedTaskId)}"]`)
    : null;
  const surface = item?.querySelector(":scope > .task-card-surface") || null;
  const subjectRow = surface?.querySelector(":scope > .task-subject-row") || null;
  const titleLine = subjectRow?.querySelector(":scope > .task-subject-line > .task-title-line") || null;
  const tmhr = surface?.querySelector(":scope > .task-menu-region > .task-menu-tabs") || null;
  const widgetSlot = tmhr?.querySelector(".task-menu-member-front > .task-menu-widget-slot") || null;
  const rectOf = (element) => element instanceof HTMLElement ? element.getBoundingClientRect() : null;
  const cardRect = rectOf(surface);
  const rowRect = rectOf(subjectRow);
  const tmhrRect = rectOf(tmhr);
  const slotRect = rectOf(widgetSlot);
  return {
    index: ++layoutDebugFrameIndex,
    source,
    at: performance.now(),
    capturedAt: new Date().toISOString(),
    taskId: resolvedTaskId || "",
    platform: isMobileCategoryRail() ? "mobile" : "desktop",
    activeElement: createActiveElementDebugSummary(),
    taskEditModeState: taskEditModeState ? { ...taskEditModeState } : null,
    dsmTimelinePosition: getStoredDsmTimelinePosition(),
    deckScrollTop: list.scrollTop,
    elements: {
      item: createPreciseLayoutElementSummary(item),
      card: createPreciseLayoutElementSummary(surface),
      subjectRow: createPreciseLayoutElementSummary(subjectRow),
      checkboxHost: createPreciseLayoutElementSummary(subjectRow?.querySelector(":scope > .task-checkbox-host")),
      checkboxVisual: createPreciseLayoutElementSummary(subjectRow?.querySelector(".task-check-visual")),
      subjectLine: createPreciseLayoutElementSummary(subjectRow?.querySelector(":scope > .task-subject-line")),
      titleLine: createPreciseLayoutElementSummary(titleLine),
      subjectFlow: createPreciseLayoutElementSummary(titleLine?.querySelector(":scope > .task-subject-flow")),
      title: createPreciseLayoutElementSummary(titleLine?.querySelector(".task-title")),
      saveButton: createPreciseLayoutElementSummary(titleLine?.querySelector(".task-title-edit-save")),
      rightControls: createPreciseLayoutElementSummary(subjectRow?.querySelector(":scope > .task-right-controls")),
      menuRegion: createPreciseLayoutElementSummary(surface?.querySelector(":scope > .task-menu-region")),
      tmhr: createPreciseLayoutElementSummary(tmhr),
      activeTmh: createPreciseLayoutElementSummary(tmhr?.querySelector(".task-menu-header-front, .task-menu-header-datetime, .task-menu-header-tag")),
      widgetSlot: createPreciseLayoutElementSummary(widgetSlot)
    },
    relationships: {
      cardToSubjectTop: cardRect && rowRect ? rowRect.top - cardRect.top : null,
      subjectHeight: rowRect?.height ?? null,
      subjectBottomToTmhrTop: rowRect && tmhrRect ? tmhrRect.top - rowRect.bottom : null,
      cardTopToTmhrTop: cardRect && tmhrRect ? tmhrRect.top - cardRect.top : null,
      tmhrHeight: tmhrRect?.height ?? null,
      tmhrTopToWidgetTop: tmhrRect && slotRect ? slotRect.top - tmhrRect.top : null,
      subjectBottomToWidgetTop: rowRect && slotRect ? slotRect.top - rowRect.bottom : null
    }
  };
}

function recordSubjectLayoutDebugFrame(source, taskId = "") {
  const frame = createSubjectLayoutDebugFrame(source, taskId);
  if (!frame) return null;
  layoutDebugHistory.push(frame);
  if (layoutDebugHistory.length > layoutDebugHistoryLimit) {
    layoutDebugHistory.splice(0, layoutDebugHistory.length - layoutDebugHistoryLimit);
  }
  return frame;
}

function createTaskDeckGeometrySummary() {
  return createElementGeometrySummary(list);
}

function createVisibleTaskGeometrySnapshot(options = {}) {
  if (!list) return [];
  const frame = list.getBoundingClientRect();
  return [...list.querySelectorAll(".task-item > .task-card-surface")]
    .map((surface) => {
      const item = surface.closest(".task-item");
      const rect = surface.getBoundingClientRect();
      const visible = rect.bottom >= frame.top && rect.top <= frame.bottom;
      if (!visible) return null;
      const row = surface.querySelector(":scope > .task-subject-row");
      const slot = surface.querySelector(":scope .task-menu-member-front .task-menu-widget-slot");
      const summary = {
        taskId: item?.dataset.id || "",
        categoryId: item?.dataset.categoryId || "",
        parentId: item?.dataset.parentId || "",
        open: item?.classList.contains("task-open") || false,
        focused: item?.classList.contains("focused") || false,
        card: createElementGeometrySummary(surface),
        subjectRow: createElementGeometrySummary(row),
        widgetSlot: createElementGeometrySummary(slot)
      };
      if (options.includeControls) {
        summary.controls = createElementGeometrySummary(surface.querySelector(":scope .task-controls"));
      }
      return summary;
    })
    .filter(Boolean)
    .slice(0, 20);
}

function createOpenMenuDebugSummary() {
  return [...document.querySelectorAll(".app-context-menu:not([hidden]), .title-menu:not([hidden]), .task-context-menu:not([hidden]), .floating-window:not([hidden])")]
    .map((element) => createElementGeometrySummary(element))
    .filter(Boolean)
    .slice(0, 16);
}

function createActiveTaskDebugSummary() {
  const focusedTaskId = appState.focusedElement?.taskId || "";
  if (!focusedTaskId || !list) return null;
  const item = list.querySelector(`.task-item[data-id="${CSS.escape(focusedTaskId)}"]`);
  return item ? createElementGeometrySummary(item) : null;
}

function createTaskTabMenuDataSnapshot(taskId) {
  if (!taskId) return null;
  const category = getActiveCategory();
  const task = findTask(category?.tasks || [], taskId);
  if (!task) return null;
  return {
    taskId,
    categoryId: category?.id || "",
    title: task.title || "",
    activeTaskMenu: normalizeTaskMenuKind(task.activeTaskMenu),
    lastEditedContent: task.lastEditedContent || "",
    notesOpen: Boolean(task.notesOpen),
    notesFieldOpen: task.notesFieldOpen !== false,
    dueDate: task.dueDate || "",
    dueTime: task.dueTime || "",
    endDate: task.endDate || "",
    endTime: task.endTime || "",
    endAutoAdjust: task.endAutoAdjust !== false,
    tags: normalizeTaskTags(task.tags),
    tabMenuMembers: normalizeTaskTabMenuMembers(task).map((member) => ({
      id: member.id || "",
      type: member.type || "",
      title: member.title || "",
      primary: Boolean(member.primary),
      contentLength: String(member.content || "").length,
      lastContentCaret: Number.isFinite(member.lastContentCaret) ? member.lastContentCaret : 0
    }))
  };
}

function createRenderedTaskTabMenuSnapshot(taskId) {
  if (!taskId || !list) return null;
  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  if (!(taskItem instanceof HTMLElement)) return null;
  const surface = taskItem.querySelector(":scope > .task-card-surface");
  return {
    task: createElementGeometrySummary(taskItem),
    surface: createElementGeometrySummary(surface),
    activeKind: taskItem.querySelector(".task-tab-menu-member.task-menu-member-front")?.dataset.taskMenuKind || "",
    mode: taskItem.dataset.taskMenuMode || "",
    members: [...taskItem.querySelectorAll(":scope > .task-card-surface .task-tab-menu-member")]
      .map((member) => createRenderedTabMenuMemberSnapshot(member))
      .filter(Boolean)
  };
}

function createRenderedTabMenuMemberSnapshot(member) {
  if (!(member instanceof HTMLElement)) return null;
  const header = member.querySelector(":scope > .task-menu-member-header");
  const control = header?.querySelector(".task-menu-tab-notes, .due-date-pill[data-pill-kind='datetime'], [data-action='open-tag-picker'], .task-menu-tab-add");
  const slot = member.querySelector(":scope > .task-menu-widget-slot");
  return {
    kind: member.dataset.taskMenuKind || "",
    mode: member.dataset.taskMenuMode || "",
    front: member.classList.contains("task-menu-member-front"),
    classes: Array.from(member.classList || []),
    member: createElementGeometrySummary(member),
    header: createElementGeometrySummary(header),
    control: createElementGeometrySummary(control),
    widgetSlot: createElementGeometrySummary(slot),
    controlText: (control?.textContent || "").trim().replace(/\s+/gu, " ").slice(0, 120),
    controlHtml: control?.outerHTML?.slice(0, 500) || "",
    ariaLabel: control?.getAttribute("aria-label") || "",
    ariaExpanded: control?.getAttribute("aria-expanded") || "",
    ariaSelected: control?.getAttribute("aria-selected") || ""
  };
}

function recordTabMenuTraceEvent(event, phase = "before") {
  const taskId = getTabMenuTraceTaskId(event);
  if (!taskId) return;
  tabMenuTraceIndex += 1;
  const target = event?.target instanceof Element ? event.target : null;
  const entry = {
    index: tabMenuTraceIndex,
    at: new Date().toISOString(),
    phase,
    eventType: event?.type || "",
    key: event?.key || "",
    code: event?.code || "",
    action: event?.syntheticAction || target?.closest?.("[data-action]")?.dataset.action || "",
    target: createCompactElementDebugSummary(target),
    task: createTaskTabMenuDataSnapshot(taskId),
    rendered: createCompactRenderedTaskTabMenuSnapshot(taskId)
  };
  tabMenuTraceEntries.push(entry);
  if (tabMenuTraceEntries.length > tabMenuTraceLimit) {
    tabMenuTraceEntries = tabMenuTraceEntries.slice(-tabMenuTraceLimit);
  }
}

function queueTabMenuTraceAfterEvent(event) {
  const type = event?.type || "";
  const key = event?.key || "";
  const code = event?.code || "";
  const action = event?.target instanceof Element
    ? event.target.closest("[data-action]")?.dataset.action || ""
    : "";
  const taskId = getTabMenuTraceTaskId(event);
  if (!taskId) return;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      recordTabMenuTraceEvent({
        type,
        key,
        code,
        target: list?.querySelector?.(`.task-item[data-id="${CSS.escape(taskId)}"]`) || event?.target,
        syntheticAction: action
      }, "after");
    });
  });
}

function getTabMenuTraceTaskId(event) {
  const target = event?.target instanceof Element ? event.target : null;
  const taskItem = target?.closest?.(".task-item");
  if (taskItem?.dataset.id) return taskItem.dataset.id;
  if (appState.focusedElement?.type === "task" && appState.focusedElement.taskId) return appState.focusedElement.taskId;
  return "";
}

function createCompactElementDebugSummary(element) {
  if (!(element instanceof HTMLElement)) return null;
  return {
    tagName: element.tagName.toLowerCase(),
    id: element.id || "",
    classes: Array.from(element.classList || []).slice(0, 8),
    action: element.closest?.("[data-action]")?.dataset.action || "",
    text: (element.textContent || "").trim().replace(/\s+/gu, " ").slice(0, 80),
    taskId: element.closest?.(".task-item")?.dataset.id || ""
  };
}

function createCompactRenderedTaskTabMenuSnapshot(taskId) {
  if (!taskId || !list) return null;
  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  if (!(taskItem instanceof HTMLElement)) return null;
  return {
    activeKind: taskItem.querySelector(".task-tab-menu-member.task-menu-member-front")?.dataset.taskMenuKind || "",
    mode: taskItem.dataset.taskMenuMode || "",
    members: [...taskItem.querySelectorAll(":scope > .task-card-surface .task-tab-menu-member")]
      .map((member) => {
        const control = member.querySelector(".task-menu-tab-notes, .due-date-pill[data-pill-kind='datetime'], [data-action='open-tag-picker'], .task-menu-tab-add");
        const slot = member.querySelector(":scope > .task-menu-widget-slot");
        return {
          kind: member.dataset.taskMenuKind || "",
          mode: member.dataset.taskMenuMode || "",
          front: member.classList.contains("task-menu-member-front"),
          memberClasses: Array.from(member.classList || []).slice(0, 8),
          controlClasses: Array.from(control?.classList || []).slice(0, 8),
          controlText: (control?.textContent || "").trim().replace(/\s+/gu, " ").slice(0, 80),
          controlAria: control?.getAttribute("aria-label") || "",
          widgetHeight: slot instanceof HTMLElement ? Math.round(slot.getBoundingClientRect().height) : 0,
          widgetScrollTop: slot instanceof HTMLElement ? Math.round(slot.scrollTop) : 0
        };
      })
  };
}

function createActiveElementDebugSummary() {
  const element = document.activeElement;
  if (!(element instanceof HTMLElement)) return null;
  const taskItem = element.closest(".task-item");
  const categoryTab = element.closest(".category-tab");
  const classes = Array.from(element.classList || []).slice(0, 12);
  return {
    tagName: element.tagName.toLowerCase(),
    id: element.id || "",
    classes,
    role: element.getAttribute("role") || "",
    ariaLabel: element.getAttribute("aria-label") || "",
    text: (element.textContent || "").trim().slice(0, 160),
    taskId: taskItem?.dataset.id || "",
    categoryId: categoryTab?.dataset.id || ""
  };
}

function createNotesCaretDebugSnapshot() {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return null;
  const range = selection.getRangeAt(0);
  const container = range.startContainer instanceof Element
    ? range.startContainer
    : range.startContainer?.parentElement;
  const notes = getDsmNotesNavigationSurface(container);
  if (!(notes instanceof HTMLElement)) return null;

  const taskItem = notes.closest(".task-item");
  const widgetSlot = notes.closest(".task-menu-widget-slot");
  const caretRect = getCollapsedRangeViewportRect(range);
  const notesRect = notes.getBoundingClientRect();
  return {
    coordinateSpace: "layout-viewport",
    taskId: taskItem?.dataset.id || "",
    noteSectionId: notes.closest("[data-note-section-id]")?.dataset.noteSectionId || "",
    editable: notes.matches("[contenteditable='true'], [contenteditable='plaintext-only']"),
    selectionCollapsed: selection.isCollapsed,
    caret: caretRect ? createRoundedRectSummary(caretRect) : null,
    notesElement: createRoundedRectSummary(notesRect),
    notesScroll: createRoundedScrollSummary(notes),
    widgetScrollTop: widgetSlot?.scrollTop || 0,
    widgetClientHeight: widgetSlot?.clientHeight || 0,
    widgetScrollHeight: widgetSlot?.scrollHeight || 0
  };
}

function createRoundedScrollSummary(element) {
  const round = (value) => Math.round((Number(value) || 0) * 1000) / 1000;
  const styles = getComputedStyle(element);
  return {
    left: round(element.scrollLeft),
    top: round(element.scrollTop),
    width: round(element.scrollWidth),
    height: round(element.scrollHeight),
    clientWidth: round(element.clientWidth),
    clientHeight: round(element.clientHeight),
    overflowX: styles.overflowX,
    overflowY: styles.overflowY
  };
}

function getCollapsedRangeViewportRect(sourceRange) {
  const directRects = [...sourceRange.getClientRects()];
  const directRect = directRects.find((rect) => rect.height > 0) || sourceRange.getBoundingClientRect();
  if (directRect?.height > 0) return directRect;

  const container = sourceRange.startContainer;
  const offset = sourceRange.startOffset;
  if (container?.nodeType === Node.TEXT_NODE && container.textContent?.length) {
    const probe = sourceRange.cloneRange();
    if (offset < container.textContent.length) {
      probe.setEnd(container, offset + 1);
      const rect = [...probe.getClientRects()].find((candidate) => candidate.height > 0);
      if (rect) return { left: rect.left, right: rect.left, top: rect.top, bottom: rect.bottom, width: 0, height: rect.height };
    }
    if (offset > 0) {
      probe.setStart(container, offset - 1);
      const rects = [...probe.getClientRects()];
      const rect = [...rects].reverse().find((candidate) => candidate.height > 0);
      if (rect) return { left: rect.right, right: rect.right, top: rect.top, bottom: rect.bottom, width: 0, height: rect.height };
    }
  }
  return null;
}

function createRoundedRectSummary(rect) {
  const round = (value) => Math.round((Number(value) || 0) * 100) / 100;
  return {
    x: round(rect.x ?? rect.left),
    y: round(rect.y ?? rect.top),
    left: round(rect.left),
    top: round(rect.top),
    right: round(rect.right),
    bottom: round(rect.bottom),
    width: round(rect.width),
    height: round(rect.height)
  };
}

function isLikelyTrackpadScroll(event) {
  if (event.deltaMode !== WheelEvent.DOM_DELTA_PIXEL) return false;
  if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return false;

  const delta = Math.abs(event.deltaY);
  if (delta === 0) return false;
  return delta < 80 || !Number.isInteger(event.deltaY) || delta % 100 !== 0;
}

function setSnapshotStatus(message, type = "") {
  if (!snapshotStatus) return;
  snapshotStatus.textContent = message;
  snapshotStatus.classList.toggle("success", type === "success");
  snapshotStatus.classList.toggle("error", type === "error");
}

async function exportLocalSnapshot() {
  try {
    flushCloudSave();
    const snapshot = createLocalSnapshotPayload();
    const text = `${JSON.stringify(snapshot, null, 2)}\n`;
    const fileName = createSnapshotFileName(snapshot.exportedAt);
    const blob = new Blob([text], { type: "application/json" });

    if (window.showSaveFilePicker) {
      const handle = await window.showSaveFilePicker({
        suggestedName: fileName,
        types: [
          {
            description: "Choreganizer snapshot",
            accept: { "application/json": [".json"] }
          }
        ]
      });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
    } else {
      downloadBlob(blob, fileName);
    }

    setSnapshotStatus(`Saved ${snapshot.taskCount} tasks to ${fileName}.`, "success");
  } catch (error) {
    if (error?.name === "AbortError") {
      setSnapshotStatus("Snapshot save cancelled.");
      return;
    }
    console.error("Failed to export local snapshot:", error);
    setSnapshotStatus("Snapshot save failed.", "error");
  }
}

function createLocalSnapshotPayload() {
  const state = createLocalSnapshotState(appState);
  const exportedAt = new Date().toISOString();
  return {
    format: "choreganizer.snapshot",
    version: snapshotFormatVersion,
    exportedAt,
    taskCount: countStoredTasks(state),
    categoryCount: state.categories.length,
    state
  };
}

function createLocalSnapshotState(state) {
  const snapshotState = prepareStoredState(cloneState(state));
  snapshotState.uiDebug = false;
  snapshotState.debugElements = createDefaultDebugElements();
  snapshotState.taskDrafts = {};
  return snapshotState;
}

function createSnapshotFileName(exportedAt) {
  const stamp = exportedAt
    .replace(/\.\d{3}Z$/u, "Z")
    .replace(/[:.]/gu, "-");
  return `choreganizer-snapshot-${stamp}.json`;
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

async function importLocalSnapshotFromInput(input) {
  const file = input.files?.[0];
  input.value = "";
  if (!file) return;

  try {
    const text = await file.text();
    const state = readSnapshotState(JSON.parse(text));
    if (!state) {
      setSnapshotStatus("Snapshot file was not recognized.", "error");
      return;
    }

    const preparedState = prepareStoredState(state);
    const taskCount = countStoredTasks(preparedState);
    const shouldRestore = window.confirm(
      `Restore ${taskCount} tasks from ${file.name}? This will replace the current app data on this account.`
    );
    if (!shouldRestore) {
      setSnapshotStatus("Snapshot restore cancelled.");
      return;
    }

    appState = preparedState;
    saveAndRender();
    flushCloudSave();
    setSnapshotStatus(`Restored ${taskCount} tasks from ${file.name}.`, "success");
  } catch (error) {
    console.error("Failed to import local snapshot:", error);
    setSnapshotStatus("Snapshot restore failed.", "error");
  }
}

function readSnapshotState(payload) {
  const candidate = payload?.format === "choreganizer.snapshot" ? payload.state : payload;
  if (isValidState(candidate)) return prepareStoredState(cloneState(candidate));
  return coerceStoredState(candidate);
}

taskForms.forEach((taskForm) => {
  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (taskForm.dataset.enterTapHandled === "1") {
      delete taskForm.dataset.enterTapHandled;
      return;
    }
    addTaskFromForm(taskForm, {
      focusMode: getEffectiveNewTaskEnterMode()
    });
  });
});

taskInputs.forEach((taskInput) => {
  taskInput.addEventListener("input", () => {
    saveActiveTaskDraft(taskInput.value);
  });

  taskInput.addEventListener("focus", () => {
    saveActiveTaskDraft(taskInput.value);
    setFocusedTaskInput();
  });

  taskInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;

    event.preventDefault();
    event.stopPropagation();
    addTaskFromForm(taskInput.closest("[data-task-form]"), {
      focusMode: getNewTaskEnterModeForEvent(event)
    });
  }, true);
});

document.addEventListener("keydown", (event) => {
  if (!isFocusWithinAddTaskTextbox()) return;
  if (handleNewTaskEnterStickyChord(event)) return;
  if (event.key !== "Control" || event.shiftKey) return;
  if (temporaryNewTaskEnterKeyDown) return;

  temporaryNewTaskEnterKeyDown = true;
  setTemporaryNewTaskEnterMode(invertNewTaskEnterMode(), { animate: true });
}, true);

document.addEventListener("selectionchange", () => {
  if (!activeInlineCommandPalette) return;
  refreshInlineCommandPalette();
});

document.addEventListener("keyup", (event) => {
  if (event.key === "Control" && temporaryNewTaskEnterKeyDown) {
    temporaryNewTaskEnterKeyDown = false;
    setTemporaryNewTaskEnterMode("", { animate: true });
  }
  if (event.key === "Control" || event.key === "Shift") {
    stickyNewTaskEnterChordDown = false;
  }
}, true);

window.addEventListener("blur", () => {
  if (!temporaryNewTaskEnterKeyDown && !temporaryNewTaskEnterMode && !stickyNewTaskEnterChordDown) return;
  temporaryNewTaskEnterKeyDown = false;
  stickyNewTaskEnterChordDown = false;
  setTemporaryNewTaskEnterMode("", { animate: false });
});

document.querySelectorAll(".enter-submit").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (button.dataset.iwsSuppressClick === "1") {
      delete button.dataset.iwsSuppressClick;
      return;
    }
    if (button.dataset.enterTapHandled === "1") {
      delete button.dataset.enterTapHandled;
      return;
    }
    addTaskFromForm(button.closest("[data-task-form]"));
  });
});

function addTaskFromForm(taskForm, options = {}) {
  ensureUsableState();
  if (isReservedCategoryActive()) return;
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

  prepareNewTaskInputSubmission();
  const category = getActiveCategory();
  const task = createTask(title);
  insertNewTask(category.tasks, task, category);
  if (!findTask(category.tasks, task.id)) {
    saveActiveTaskDraft(title);
    taskInput.value = title;
    taskInput.focus();
    return;
  }
  applyNewTaskFocusBehavior(category, task.id, taskForm, options);
  clearActiveTaskDraft();
  saveAndRender();
  if (isMobileCategoryRail() && getCategoryNewTaskPosition(category) === "beginning") {
    resetTaskPaneScrollPosition();
  }
  restoreNewTaskCreationFocus(task.id, taskForm, options);
}

function prepareNewTaskInputSubmission() {
  closeNewTaskEnterWheelState();
  neutralizeMobileIdleNotesEditors();
  const activeNotes = document.activeElement?.matches?.("[data-action='notes']")
    ? document.activeElement
    : null;
  if (activeNotes) {
    rememberContentCaretForNotes(activeNotes, { save: false });
    activeNotes.blur();
  }
  taskEditModeState = null;
  clearTaskEditModeFeatureMarkers();
  suppressMobileEditorVisibility(700);
}

function neutralizeMobileIdleNotesEditors() {
  if (!isMobileCategoryRail()) return;
  list.querySelectorAll("[data-action='notes']").forEach((notes) => {
    if (notes === document.activeElement) return;
    notes.contentEditable = "false";
    notes.tabIndex = -1;
  });
}

function closeNewTaskEnterWheelState() {
  temporaryNewTaskEnterMode = "";
  temporaryNewTaskEnterKeyDown = false;
  stickyNewTaskEnterChordDown = false;
  document.querySelectorAll(".task-form [data-enter-mode], .subtask-form [data-enter-mode]").forEach((button) => {
    button.indexedWheelSelector?.destroyOverlay();
  });
}

function getNewTaskEnterMode() {
  return newTaskEnterModes.includes(appState.newTaskEnterMode) ? appState.newTaskEnterMode : "focusTask";
}

function getEffectiveNewTaskEnterMode() {
  return newTaskEnterModes.includes(temporaryNewTaskEnterMode) ? temporaryNewTaskEnterMode : getNewTaskEnterMode();
}

function invertNewTaskEnterMode(mode = getNewTaskEnterMode()) {
  return mode === "stayInput" ? "focusTask" : "stayInput";
}

function getNewTaskEnterModeForEvent(event = null) {
  const baseMode = getNewTaskEnterMode();
  if (stickyNewTaskEnterChordDown) return baseMode;
  return event?.shiftKey || event?.ctrlKey ? invertNewTaskEnterMode(baseMode) : baseMode;
}

function handleNewTaskEnterStickyChord(event) {
  if (!event.ctrlKey || !event.shiftKey || event.altKey || event.metaKey) return false;
  if (!["Control", "Shift"].includes(event.key)) return false;

  event.preventDefault();
  event.stopPropagation();
  if (stickyNewTaskEnterChordDown) return true;

  stickyNewTaskEnterChordDown = true;
  temporaryNewTaskEnterKeyDown = false;
  setNewTaskEnterMode(invertNewTaskEnterMode(getNewTaskEnterMode()));
  document.querySelectorAll(".task-form [data-enter-mode]").forEach((button) => {
    const toIndex = getNewTaskEnterMode() === "stayInput" ? 0 : 1;
    button.indexedWheelSelector?.previewIndex(toIndex, {
      duration: 76,
      autoDismissAfterSettle: true,
      autoDismissDelay: 120,
      dismissAfterSettle: true
    });
  });
  return true;
}

function setNewTaskEnterMode(mode) {
  if (!newTaskEnterModes.includes(mode)) return;
  temporaryNewTaskEnterMode = "";
  appState.newTaskEnterMode = mode;
  saveViewState();
  refreshNewTaskEnterControls();
}

function setTemporaryNewTaskEnterMode(mode, options = {}) {
  const nextMode = newTaskEnterModes.includes(mode) ? mode : "";
  if (temporaryNewTaskEnterMode === nextMode && !options.force) return;

  const previousMode = getEffectiveNewTaskEnterMode();
  temporaryNewTaskEnterMode = nextMode;
  refreshNewTaskEnterControls();
  if (options.animate === false) return;

  const fromIndex = previousMode === "stayInput" ? 0 : 1;
  const toIndex = getEffectiveNewTaskEnterMode() === "stayInput" ? 0 : 1;
  document.querySelectorAll(".task-form [data-enter-mode], .subtask-form [data-enter-mode]").forEach((button) => {
    button.indexedWheelSelector?.previewIndex(toIndex, {
      fromIndex,
      duration: 76,
      autoDismissAfterSettle: !nextMode,
      autoDismissDelay: nextMode ? undefined : 90,
      dismissAfterSettle: !nextMode
    });
  });
}

function resolveNewTaskFocusMode(options = {}) {
  return newTaskEnterModes.includes(options.focusMode) ? options.focusMode : getEffectiveNewTaskEnterMode();
}

function applyNewTaskFocusBehavior(category, taskId, taskForm, options = {}) {
  if (resolveNewTaskFocusMode(options) === "focusTask") {
    appState.focusedElement = { type: "task", taskId };
    rememberFocusedTaskForCategory(category.id, taskId);
    return;
  }

  const parentTaskId = taskForm?.closest(".task-item")?.dataset.id || "";
  appState.focusedElement = parentTaskId
    ? { type: "subtaskInput", taskId: parentTaskId }
    : { type: "taskInput", taskId: category.id };
}

function restoreNewTaskCreationFocus(taskId, taskForm, options = {}) {
  if (resolveNewTaskFocusMode(options) === "stayInput") {
    focusMatchingTaskInput(taskForm);
    return;
  }
  requestAnimationFrame(() => {
    const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
    if (!taskItem) return;
    createTaskArrowNavigableElement(taskItem).focus();
  });
}

function getNewTaskEnterControlValue(mode = getNewTaskEnterMode()) {
  return mode === "stayInput" ? "+" : "\u21b5";
}

function refreshNewTaskEnterControls() {
  document.querySelectorAll(".enter-submit, .subtask-form button[type='submit']").forEach((button) => {
    const effectiveMode = getEffectiveNewTaskEnterMode();
    button.dataset.enterMode = effectiveMode;
    button.setAttribute(
      "aria-label",
      effectiveMode === "stayInput"
        ? "Add task and stay in textbox"
        : "Add task and focus created task"
    );
    button.title = effectiveMode === "stayInput"
      ? "Add and stay in textbox"
      : "Add and focus created task";
    button.replaceChildren(createNewTaskEnterGlyph(effectiveMode));
    if (newTaskEnterWheelReady) attachNewTaskEnterWheel(button);
  });
}

function createNewTaskEnterGlyph(mode = getNewTaskEnterMode()) {
  const span = document.createElement("span");
  span.className = `new-task-enter-glyph ${mode === "stayInput" ? "plus-mode" : "enter-mode"}`;
  span.textContent = getNewTaskEnterControlValue(mode);
  span.setAttribute("aria-hidden", "true");
  return span;
}

function attachNewTaskEnterWheel(button) {
  if (button.indexedWheelSelector) return;
  button.indexedWheelSelector = new IndexedWheelSelector(button, {
    values: ["+", "\u21b5"],
    loop: false,
    boundedDisplay: true,
    openOnDrag: true,
    openThreshold: 6,
    syncItemHeightToElement: true,
    slideWholeSelector: true,
    dismissAfterPointerSettle: true,
    mobileTapPins: false,
    autoDismissDelay: 0,
    canManipulate: () => {
      const input = button.closest("[data-task-form], .subtask-form")?.querySelector("input:not(:disabled)");
      return input === document.activeElement;
    },
    getIndex: () => getEffectiveNewTaskEnterMode() === "stayInput" ? 0 : 1,
    setIndex: (index) => setNewTaskEnterMode(index === 0 ? "stayInput" : "focusTask"),
    onDragEnd: () => suppressIndexedWheelButtonClick(button),
    onTap: () => {
      const form = button.closest("[data-task-form], .subtask-form");
      button.dataset.enterTapHandled = "1";
      if (form) form.dataset.enterTapHandled = "1";
      window.setTimeout(() => {
        delete button.dataset.enterTapHandled;
        if (form) delete form.dataset.enterTapHandled;
      }, 220);
      if (form?.matches("[data-task-form]")) {
        addTaskFromForm(form);
      } else if (form?.matches(".subtask-form")) {
        addSubtaskFromForm(form);
      }
    }
  });
  button.addEventListener("keydown", handleNewTaskEnterWheelKey, true);
}

function suppressIndexedWheelButtonClick(button) {
  button.dataset.iwsSuppressClick = "1";
  window.setTimeout(() => {
    delete button.dataset.iwsSuppressClick;
  }, 180);
}

function isFocusWithinAddTaskTextbox(target = document.activeElement) {
  return Boolean(target?.closest?.("[data-task-form]"));
}

function focusAddTaskEnterWheelFromTextbox(input) {
  const button = input?.closest?.("[data-task-form]")?.querySelector(".enter-submit");
  if (!button || button.offsetParent === null) return false;
  focusWithoutScrolling(button);
  return true;
}

function focusNewTaskTextboxForEnterControl(button) {
  const input = button?.closest?.("[data-task-form], .subtask-form")?.querySelector("input:not(:disabled)");
  if (!(input instanceof HTMLInputElement)) return false;
  focusWithoutScrolling(input);
  return true;
}

function handleNewTaskEnterWheelKey(event) {
  handleNewTaskEnterWheelNavigationKey(event);
}

function handleNewTaskEnterWheelNavigationKey(event) {
  const button = event.target?.closest?.(".enter-submit, .subtask-form button[type='submit']");
  if (!button?.indexedWheelSelector) return false;
  if (handleNewTaskEnterWheelTextKey(event, button)) return true;
  if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Enter", " "].includes(event.key)) return false;

  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    event.preventDefault();
    event.stopPropagation();
    button.indexedWheelSelector?.stepBy(event.key === "ArrowUp" ? -1 : 1, {
      duration: 60,
      autoDismissAfterSettle: true,
      autoDismissDelay: 0,
      dismissAfterSettle: true
    });
    return true;
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    event.stopPropagation();
    const rootForm = button.closest("[data-task-form]");
    if (rootForm) {
      categoryRailReturnTarget = {
        categoryId: appState.activeCategoryId,
        focusedElement: { type: "taskInput", taskId: appState.activeCategoryId || "" }
      };
    }
    focusActiveCategoryCard();
    return true;
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    event.stopPropagation();
    const input = button.closest("[data-task-form], .subtask-form")?.querySelector("input");
    focusWithoutScrolling(input);
    return true;
  }

  event.preventDefault();
  event.stopPropagation();
  const form = button.closest("[data-task-form], .subtask-form");
  if (form?.matches("[data-task-form]")) {
    addTaskFromForm(form, { focusMode: getEffectiveNewTaskEnterMode() });
  } else if (form?.matches(".subtask-form")) {
    addSubtaskFromForm(form, { focusMode: getEffectiveNewTaskEnterMode() });
  }
  return true;
}

function handleNewTaskEnterWheelTextKey(event, button) {
  if (event.ctrlKey || event.altKey || event.metaKey) return false;
  if (event.key.length !== 1 || event.key === " ") return false;

  const input = button.closest("[data-task-form], .subtask-form")?.querySelector("input");
  if (!(input instanceof HTMLInputElement)) return false;

  event.preventDefault();
  event.stopPropagation();
  button.indexedWheelSelector?.destroyOverlay();
  focusWithoutScrolling(input);
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? start;
  input.setRangeText(event.key, start, end, "end");
  input.dispatchEvent(new Event("input", { bubbles: true }));
  return true;
}

categoryList.addEventListener("click", (event) => {
  if (event.target.matches(".inline-editor")) return;
  if (categoryMoveState) return;

  const categoryButton = event.target.closest(".category-tab");
  if (!categoryButton) return;

  setFocusedCategory(categoryButton.dataset.id, { render: false });
  if (isMobileCategoryRail() && mobileCategoryExpanded) {
    mobileCategoryExpanded = false;
  }
  saveViewAndRender();
});

categoryList.addEventListener("pointerdown", (event) => {
  const categoryButton = event.target.closest(".category-tab:not(.frozen)");
  if (!categoryButton || event.pointerType !== "touch" || !isMobileCategoryRail()) return;
  categoryLongPressPointerId = event.pointerId;
  clearTimeout(categoryLongPressTimer);
  categoryLongPressTimer = window.setTimeout(() => {
    categoryLongPressTimer = null;
    if (categoryLongPressPointerId !== event.pointerId) return;
    startCategoryMoveMode(categoryButton.dataset.id, "mobile");
  }, 520);
});

categoryStack.addEventListener("touchstart", (event) => {
  if (!isMobileCategoryRail() || mobileCategoryExpanded || categoryMoveState) return;
  if (event.target.closest(".mobile-category-actions")) return;
  const touch = event.touches[0];
  if (!touch) return;
  mobileCategoryRailGesture = {
    pointerId: touch.identifier,
    startX: touch.clientX,
    startY: touch.clientY,
    lastX: touch.clientX,
    direction: 0,
    directionalTravel: 0,
    horizontal: false,
    captured: true
  };
}, { passive: true });

categoryStack.addEventListener("touchmove", (event) => {
  const gesture = mobileCategoryRailGesture;
  if (!gesture) return;
  const touch = [...event.touches].find((item) => item.identifier === gesture.pointerId);
  if (!touch) return;
  const deltaX = touch.clientX - gesture.startX;
  const deltaY = touch.clientY - gesture.startY;
  if (!gesture.horizontal) {
    if (Math.abs(deltaX) < 8 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    gesture.horizontal = true;
  }

  const stepX = touch.clientX - gesture.lastX;
  gesture.lastX = touch.clientX;
  const direction = Math.sign(stepX);
  if (direction && direction !== gesture.direction) {
    gesture.direction = direction;
    gesture.directionalTravel = stepX;
  } else {
    gesture.directionalTravel += stepX;
  }

  if (stepX) {
    categoryList.scrollLeft -= stepX;
  }

  if (!mobileCategoryAddPullOpen && gesture.directionalTravel >= 12) {
    gesture.directionalTravel = 0;
    setMobileCategoryAddPull(true);
  } else if (mobileCategoryAddPullOpen && gesture.directionalTravel <= -12) {
    gesture.directionalTravel = 0;
    setMobileCategoryAddPull(false);
  }

  if (gesture.captured) {
    event.preventDefault();
    clearTimeout(categoryLongPressTimer);
    categoryLongPressTimer = null;
  }
}, { passive: false });

["touchend", "touchcancel"].forEach((eventName) => {
  categoryStack.addEventListener(eventName, () => {
    mobileCategoryRailGesture = null;
  }, { passive: true });
});

["pointerup", "pointercancel", "pointerleave"].forEach((eventName) => {
  categoryList.addEventListener(eventName, () => {
    clearTimeout(categoryLongPressTimer);
    categoryLongPressTimer = null;
    categoryLongPressPointerId = null;
  });
});

function setMobileCategoryAddPull(shouldOpen) {
  const nextOpen = Boolean(shouldOpen && isMobileCategoryRail() && !mobileCategoryExpanded);
  if (mobileCategoryAddPullOpen === nextOpen) return;
  mobileCategoryAddPullOpen = nextOpen;
  document.body.classList.toggle("mobile-category-add-pull-open", nextOpen);
}

activeCategoryTitle.addEventListener("click", () => {
  if (isReservedCategoryActive()) return;
  startCategoryEdit(appState.activeCategoryId, activeCategoryTitle, { returnFocus: "lastTask" });
});

titleMenuToggle?.addEventListener("click", (event) => {
  event.stopPropagation();
  if (isReservedCategoryActive()) return;

  const isOpen = titleMenu.hidden;
  titleMenu.hidden = !isOpen;
  titleMenuToggle.setAttribute("aria-expanded", String(isOpen));
});

titleDeleteCategory?.addEventListener("click", () => {
  closeTitleMenu();
  deleteActiveCategory();
});

titleArchiveCompleted?.addEventListener("click", () => {
  closeTitleMenu();
  archiveCompletedTasks();
});

titleAutoArchiveCompleted?.addEventListener("change", () => {
  if (isReservedCategoryActive()) return;
  const enabled = titleAutoArchiveCompleted.checked;
  const category = getActiveCategory();
  category.autoArchiveCompleted = enabled;
  touchCategory(category);
  if (enabled && archiveCompletedTasks()) return;
  saveState();
});

showTaskControlMenuToggle?.addEventListener("change", () => {
  appState.showTaskControlMenu = showTaskControlMenuToggle.checked;
  saveViewAndRender();
});

showTaskDeleteToggle?.addEventListener("change", () => {
  appState.showTaskDeleteButtons = showTaskDeleteToggle.checked;
  saveViewAndRender();
});

showTaskReorderToggle?.addEventListener("change", () => {
  appState.showTaskReorderHandles = showTaskReorderToggle.checked;
  appState.taskControlMode = appState.showTaskReorderHandles ? "hamburger" : "checkbox";
  saveViewAndRender();
});

showTaskCheckboxToggle?.addEventListener("change", () => {
  appState.showTaskCheckboxes = showTaskCheckboxToggle.checked;
  appState.taskControlMode = appState.showTaskCheckboxes ? "checkbox" : "hamburger";
  saveViewAndRender();
});

timedCompletionToggle?.addEventListener("change", () => {
  appState.timedCompletionEnabled = timedCompletionToggle.checked;
  if (!appState.timedCompletionEnabled) {
    clearPendingCompletions(appState.categories);
  }
  saveViewAndRender();
});

timedCompletionSecondsInput?.addEventListener("change", () => {
  appState.timedCompletionSeconds = normalizeTimedCompletionSeconds(timedCompletionSecondsInput.value);
  timedCompletionSecondsInput.value = String(appState.timedCompletionSeconds);
  saveViewAndRender();
});

timedCompletionSecondsInput?.addEventListener("wheel", (event) => {
  if (timedCompletionSecondsInput.disabled) return;

  event.preventDefault();
  const direction = event.deltaY < 0 ? 1 : -1;
  appState.timedCompletionSeconds = normalizeTimedCompletionSeconds(
    getTimedCompletionSeconds() + direction
  );
  timedCompletionSecondsInput.value = String(appState.timedCompletionSeconds);
  saveViewAndRender();
}, { passive: false });

timeFormatToggle?.addEventListener("change", () => {
  appState.use24HourTime = timeFormatToggle.checked;
  saveViewAndRender();
});

textWrapToggle?.addEventListener("change", () => {
  appState.wrapTaskTitles = textWrapToggle.checked;
  saveViewAndRender();
});

nestingBoundaryToggle?.addEventListener("change", () => {
  appState.respectNestingBoundaries = nestingBoundaryToggle.checked;
  saveViewAndRender();
});

uiDebugToggle?.addEventListener("change", () => {
  appState.uiDebug = uiDebugToggle.checked;
  saveViewAndRender();
});

debugElementList?.addEventListener("change", (event) => {
  const input = event.target.closest("[data-debug-element]");
  if (!input) return;

  appState.debugElements = normalizeDebugElements(appState.debugElements);
  appState.debugElements[input.dataset.debugElement] = input.checked;
  saveViewAndRender();
});

collapseAllTasksButton?.addEventListener("click", () => {
  const category = getActiveCategory();
  if (!category || isReservedCategoryActive()) return;

  collapseTaskTree(category.tasks);
  saveViewAndRender();
});

uiScaleInput?.addEventListener("input", () => {
  appState.uiScale = normalizeUiScale(Number(uiScaleInput.value) / 100);
  applyUiScale();
  renderUiScaleControl();
  saveViewState();
});

uiScaleInput?.addEventListener("change", () => {
  appState.uiScale = normalizeUiScale(Number(uiScaleInput.value) / 100);
  saveViewAndRender();
});

exportSnapshotButton?.addEventListener("click", () => {
  exportLocalSnapshot();
});

importSnapshotButton?.addEventListener("click", () => {
  snapshotFileInput?.click();
});

snapshotFileInput?.addEventListener("change", () => {
  importLocalSnapshotFromInput(snapshotFileInput);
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
  addCategoryFromInput({ editPlaceholderTitle: true });
}, true);

addCategoryButton?.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  addCategoryFromInput({
    editPlaceholderTitle: true,
    forcePlaceholderTitle: document.body.classList.contains("sidebar-collapsed")
  });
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

  const enteredName = options.forcePlaceholderTitle ? "" : categoryInput.value.trim();
  const usesPlaceholderTitle = !options.genericName && !enteredName;
  const shouldEditPlaceholderTitle = usesPlaceholderTitle && options.editPlaceholderTitle;
  const name = options.genericName
    ? getNextGenericCategoryName()
    : enteredName || "new category";
  const category = {
    id: createId(),
    name,
    color: isReservedCategoryActive() ? "#42c8bd" : categoryColorInput?.value || "#42c8bd",
    icon: "letter",
    updatedAt: Date.now(),
    localTags: [],
    autoArchiveCompleted: false,
    newTaskPosition: "beginning",
    titlePullEnabled: true,
    sorting: normalizeCategorySorting(),
    tasks: []
  };

  appState.categories.push(category);
  saveCurrentTaskDraft();
  appState.activeCategoryId = category.id;
  resetTaskDeckCamera();
  appState.focusedElement = { type: "category", taskId: category.id };
  pendingCategoryEditId = options.genericName ? category.id : null;
  pendingActiveCategoryEditId = shouldEditPlaceholderTitle ? category.id : null;
  categoryInput.value = "";
  saveAndRender();
  if (!shouldEditPlaceholderTitle) {
    requestAnimationFrame(focusTaskInput);
  }
}

function getNextGenericCategoryName() {
  const names = new Set(appState.categories.map((category) => category.name.toLowerCase()));
  let index = 1;
  while (names.has(`new category ${index}`)) {
    index += 1;
  }
  return `New category ${index}`;
}

function toggleGlobalMenu() {
  const isOpen = globalMenu.hidden;
  closeGlobalMenu();
  closeSettingsMenu();
  globalMenu.hidden = !isOpen;
  [globalMenuToggle, mobileGlobalMenuToggle].forEach((toggle) => {
    toggle?.setAttribute("aria-expanded", String(isOpen));
  });
  if (isOpen) {
    activeGlobalContextMenu = {
      menu: globalMenu,
      trigger: isMobileCategoryRail() ? mobileGlobalMenuToggle : globalMenuToggle,
      submenus: []
    };
  }
}

[globalMenuToggle, mobileGlobalMenuToggle].forEach((toggle) => {
  toggle?.addEventListener("click", toggleGlobalMenu);
});

globalMenu?.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-global-context-submenu]");
  if (!trigger) return;
  event.preventDefault();
  event.stopPropagation();
  toggleGlobalSubContextMenu(trigger);
});

globalMenu?.addEventListener("pointerdown", (event) => {
  if (isMobileCategoryRail() && event.target.closest("button")) event.preventDefault();
});

sidebarCollapse.addEventListener("click", () => {
  if (isMobileCategoryRail()) {
    setMobileCategoryAddPull(false);
    mobileCategoryExpanded = !mobileCategoryExpanded;
    renderShell();
    closeSettingsMenu();
    return;
  }

  appState.sidebarCollapsed = !appState.sidebarCollapsed;
  saveViewState();
  renderShell();
  closeSettingsMenu();
});

[globalMenuToggle, sidebarCollapse, addCategoryButton].forEach((control) => {
  control?.addEventListener("focus", () => setFocusedCrControl(control.id));
});

[
  [categoryColorToggle, "tile"],
  [activeCategoryTitle, "title"],
  ...[...(categoryTitlePilltabs?.querySelectorAll("[data-category-pilltab]") || [])].map((tab) => [tab, `pilltab:${tab.dataset.categoryPilltab}`]),
  [titleMenuToggle, "context"]
].forEach(([control, controlId]) => {
  control?.addEventListener("focus", () => setFocusedCategoryTitleControl(controlId));
});

mobileSidebarCollapse?.addEventListener("click", () => {
  setMobileCategoryAddPull(false);
  mobileCategoryExpanded = !mobileCategoryExpanded;
  renderShell();
  closeSettingsMenu();
});

settingsClose.addEventListener("click", () => {
  closeSettingsMenu();
});

openLocalEmulatorButton?.addEventListener("click", async () => {
  const url = await getLocalEmulatorUrl();
  if (!url) return;
  window.open(url, "_blank", "noopener,noreferrer");
});

globalMenuFind?.addEventListener("click", () => {
  closeGlobalMenu();
  openFindWindow();
});

globalMenuSettings?.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  toggleGlobalSubContextMenu(globalMenuSettings);
});

globalMenu?.addEventListener("pointerover", (event) => {
  if (isMobileCategoryRail() || event.pointerType === "touch") return;
  const trigger = event.target.closest("[data-global-context-submenu]");
  if (trigger) openGlobalSubContextMenu(trigger);
  else if (event.target.closest("[data-global-context-action], #global-menu-find, #global-menu-hotkeys")) {
    closeGlobalSubContextMenus(globalMenu);
  }
});

globalMenu?.addEventListener("focusin", (event) => {
  const trigger = event.target.closest("[data-global-context-submenu]");
  if (trigger) openGlobalSubContextMenu(trigger);
});

globalMenuHotkeys?.addEventListener("click", () => {
  closeGlobalMenu();
  openHotkeysWindow();
});

hotkeysOpenButton?.addEventListener("click", () => {
  openHotkeysWindow();
});

hotkeysCloseButton?.addEventListener("click", () => {
  closeHotkeysWindow();
});

hotkeysSearchInput?.addEventListener("input", () => {
  renderHotkeysList();
});

findCloseButton?.addEventListener("click", () => {
  closeFindWindow();
});

bugReportCloseButton?.addEventListener("click", closeBugReportDialog);
bugReportCancelButton?.addEventListener("click", closeBugReportDialog);
bugReportSubmitButton?.addEventListener("click", submitBugReportDialog);
bugReportAffiliation?.addEventListener("change", () => {
  storeBugReportAffiliation(bugReportAffiliation.value);
});
bugReportSummary?.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    submitBugReportDialog();
  }
});

findInput?.addEventListener("input", () => {
  focusedFindResultIndex = -1;
  renderFindResults(findInput.value);
});

findTabs?.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-find-scope]");
  if (!tab) return;
  jumpToFindSection(tab.dataset.findScope);
});

categoryTitlePilltabs?.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-category-pilltab]");
  if (!tab) return;
  toggleCategoryTitlePilltab(tab.dataset.categoryPilltab);
});

categorySortingPanel?.addEventListener("change", (event) => {
  const input = event.target.closest("input[name='category-sort-mode']");
  if (!input) return;
  setCategorySortingMode(input.value);
});

categoryNewTaskPositionToggle?.addEventListener("change", () => {
  if (isReservedCategoryActive()) return;
  const category = getActiveCategory();
  if (!category) return;
  category.newTaskPosition = categoryNewTaskPositionToggle.checked ? "end" : "beginning";
  touchCategory(category);
  saveAndRender();
});

document.addEventListener("click", (event) => {
  if (!isGlobalContextMenuFamilyTarget(event.target)) {
    closeGlobalMenu();
  }
  if (!event.target.closest(".sidebar-header")) {
    closeSettingsMenu();
  }

  if (!event.target.closest("#category-color-picker")) {
    closeCategoryColorMenu();
  }

  if (!event.target.closest("#category-title-menu-wrap")) {
    closeTitleMenu();
  }

  if (!event.target.closest(".category-title-pilltabs")) {
    closeCategoryTitlePilltabs();
  }

  if (
    activeTagPicker &&
    !event.target.closest(".tag-picker-popover") &&
    !event.target.closest("[data-action='open-tag-picker']") &&
    !event.target.closest(".tag-color-icon-picker")
  ) {
    closeTagPicker();
  }
});

document.addEventListener("keydown", handleColorIconPickerKeydown, true);
document.addEventListener("pointerdown", handleColorIconPickerOutsidePointer, true);
window.addEventListener("resize", realignOpenTagCustomizationPopover);
window.visualViewport?.addEventListener("resize", realignOpenTagCustomizationPopover);
window.visualViewport?.addEventListener("scroll", realignOpenTagCustomizationPopover);
document.addEventListener("keydown", handleGlobalHotkey, true);
window.addEventListener("online", () => {
  if (hasPendingCloudSave) flushCloudSave();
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
  if (isReservedCategoryActive()) return;

  setActiveCategoryColor(categoryColorInput.value);
});

categoryColorInput?.addEventListener("change", () => {
  flushCloudSave();
  if (!categoryColorMenu?.hidden) {
    requestAnimationFrame(() => categoryColorMenu.querySelector('.cipw-color-tile[aria-pressed="true"]')?.focus());
  }
});
categoryColorInput?.addEventListener("blur", flushCloudSave);

categoryColorToggle?.addEventListener("click", (event) => {
  event.stopPropagation();
  if (isReservedCategoryActive()) return;

  const isOpen = categoryColorMenu.hidden;
  categoryColorMenu.hidden = !isOpen;
  categoryColorToggle.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) requestAnimationFrame(() => categoryColorMenu.querySelector('[aria-pressed="true"]')?.focus());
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
    if (isMobileCategoryRail() && getMobileDeckDeferredActivationTarget(event.target)) {
      event.preventDefault();
    }
    const mobileCameraControl = event.target.closest(
      ".mobile-task-nest-toggle, .mobile-task-card-toggle, .task-context-toggle"
    );
    if (mobileCameraControl?.matches(".task-context-toggle")) {
      const activeContentField = document.activeElement?.matches?.("[data-action='notes'], .task-title.title-editing")
        ? document.activeElement
        : null;
      if (activeContentField?.closest(".task-item") === mobileCameraControl.closest(".task-item")) {
        event.preventDefault();
      }
    }
    if (mobileCameraControl && isMobileCategoryRail()) {
      event.preventDefault();
      if (mobileCameraControl.matches(".task-context-toggle")) {
        suppressMobileEditorVisibility();
      }
    }

    if (event.target.closest(".ec-toggle")) {
      event.stopPropagation();
      return;
    }

    const dragHandle = event.target.closest(".task-handle");
    if (dragHandle) {
      if (event.pointerType === "touch" && isMobileCategoryRail()) return;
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

list.addEventListener(
  "click",
  (event) => {
    const ecToggle = event.target.closest(".ec-toggle");
    if (!ecToggle) return;

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    const taskItem = ecToggle.closest(".task-item");
    if (!taskItem) return;

    toggleTaskNotesField(getTaskCategoryFromElement(taskItem), taskItem.dataset.id);
  },
  true
);

list.addEventListener("click", (event) => {
  const archiveBar = event.target.closest(".archive-bar");
  if (archiveBar) {
    event.preventDefault();
    event.stopPropagation();
    toggleArchive(archiveBar.dataset.categoryId, archiveBar.dataset.parentId || "");
    return;
  }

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
  const wasTaskFocused = getFocusedTaskId() === taskId;
  const actionTarget = event.target.closest("[data-action]");
  const action = actionTarget?.dataset.action;
  const isStructuralTaskToggle = action === "toggle-task-children" || action === "toggle-notes" || action === "task-card-state";
  if (event.target.closest(".task-title")) {
    retractInlineTagRow(taskItem);
  }
  const clickedTaskContent = event.target.closest(
    "[data-action='notes'], [data-action='open-notes-field'], .task-content-render, .content-editor"
  );
  const selectsBeforeToggle =
    isMobileCategoryRail() && isStructuralTaskToggle && getFocusedTaskId() !== taskId;
  const previousCameraLeft = list.scrollLeft;
  setFocusedTask(category.id, taskId, { snapCamera: !clickedTaskContent && !isStructuralTaskToggle });

  if (selectsBeforeToggle) {
    event.preventDefault();
    event.stopPropagation();
    pendingMobileTaskCameraHandoff = { fromLeft: previousCameraLeft };
    if (action === "toggle-task-children") {
      toggleTaskChildren(category, taskId);
    } else {
      toggleTaskNotes(category, taskId, actionTarget);
    }
    return;
  }

  if (action === "open-task-context") {
    event.preventDefault();
    event.stopPropagation();
    openTaskContextMenu(category, taskId, actionTarget);
    return;
  }

  closeTaskContextMenu();

  if (action === "toggle-task-children") {
    event.preventDefault();
    event.stopPropagation();
    toggleTaskChildren(category, taskId);
    return;
  }

  if (action === "toggle-notes") {
    event.preventDefault();
    event.stopPropagation();
    toggleTaskNotes(category, taskId, actionTarget);
    return;
  }

  if (action === "task-card-state") {
    event.preventDefault();
    event.stopPropagation();
    return;
  }

  if (action === "toggle-notes-field") {
    toggleTaskNotesField(category, taskId);
    return;
  }

  if (action === "open-notes-field") {
    if (actionTarget.matches(".task-menu-tab-notes")) {
      event.preventDefault();
      event.stopPropagation();
      if (event.detail === 0) return;
      openTaskMenuHeaderStatic(actionTarget, taskItem);
      return;
    }
    openTaskNotesField(category, taskId, event);
    return;
  }

  if (action === "open-add-task-menu-member") {
    event.preventDefault();
    event.stopPropagation();
    openTaskMenuHeaderStatic(actionTarget, taskItem);
    return;
  }

  if (action === "add-task-menu-member") {
    event.preventDefault();
    event.stopPropagation();
    addTaskMenuMember(category, taskId, actionTarget.dataset.memberType || "notes");
    return;
  }

  if (action === "toggle-notes-field-row") {
    toggleTaskNotesField(category, taskId);
    return;
  }

  if (action === "open-tag-picker") {
    event.preventDefault();
    event.stopPropagation();
    if (actionTarget.closest(".collapsed-subject-pill-meta") &&
        expandTaskBeforeOpeningInlineWidget(category, taskId, actionTarget, "tag")) {
      return;
    }
    openTagPicker(category, taskId, actionTarget);
    return;
  }

  if (action === "toggle-pin") {
    event.preventDefault();
    event.stopPropagation();
    toggleTaskPin(category, taskId);
    return;
  }

  if (action === "toggle-favorite") {
    event.preventDefault();
    event.stopPropagation();
    toggleTaskFavorite(category, taskId);
    return;
  }

  if (action === "export-json") {
    event.preventDefault();
    event.stopPropagation();
    exportTaskJson(category, taskId, actionTarget);
    return;
  }

  const titleElement = event.target.closest(".task-title");
  if (titleElement) {
    if (textFocusClickTarget !== titleElement) return;
    if (isMobileCategoryRail() && !wasTaskFocused) {
      event.preventDefault();
      return;
    }

    startTaskEdit(taskId, titleElement, event);
    return;
  }

  if (action === "delete") {
    requestDeleteTask(category, taskId);
    return;
  }

  if (action === "clear-due-time") {
    updateTask(category, taskId, (task) => {
      task.dueTime = "";
      touchTask(task);
    });
    saveAndRender();
    return;
  }

  if (action === "clear-due-date") {
    updateTask(category, taskId, (task) => {
      task.dueDate = "";
      task.dueTime = "";
      task.endDate = "";
      task.endTime = "";
      touchTask(task);
    });
    saveAndRender();
    return;
  }

  if (action === "clear-notes") {
    updateTask(category, taskId, (task) => {
      const sectionId = actionTarget.closest("[data-note-section-id]")?.dataset.noteSectionId ||
        getNoteSectionIdFromMenuKind(getTaskActiveMenuKind(task));
      setTaskNotesContent(task, sectionId, "");
      task.notesFieldOpen = false;
      touchTask(task);
    });
    saveAndRender();
    return;
  }

  if (action === "open-due-date") {
    if (actionTarget.closest(".collapsed-subject-pill-meta") &&
        expandTaskBeforeOpeningInlineWidget(category, taskId, actionTarget, "date")) {
      return;
    }
    startDueDateEdit(taskItem);
    return;
  }

  if (action === "open-due-time") {
    if (actionTarget.closest(".collapsed-subject-pill-meta") &&
        expandTaskBeforeOpeningInlineWidget(category, taskId, actionTarget, "time")) {
      return;
    }
    const task = findTask(category.tasks, taskId);
    if (!task?.notesOpen && !actionTarget.closest(".detail-tools")) return;

    startDueTimeEdit(taskItem);
    return;
  }

  if (!isMobileCategoryRail() && isTaskBodyToggleTarget(event.target)) {
    toggleTaskNotes(category, taskId);
  }
});

document.addEventListener("click", (event) => {
  if (activeDateTimePicker &&
      !activeDateTimePicker.classList.contains("mobile-inline-date-time-picker") &&
      !event.target.closest(".date-time-picker") &&
      !event.target.closest(".indexed-wheel-selector") &&
      !event.target.closest("[data-action='open-due-date'], [data-action='open-due-time']")) {
    activeDateTimePicker.save?.();
  }
  if (!activeTaskContextMenu) return;
  if (event.target.closest(".task-context-menu, .task-subcontext-menu, [data-action='open-task-context']")) return;
  closeTaskContextMenu();
});

document.addEventListener("pointerdown", (event) => {
  closeContextMenusOutsideFocus(event.target);
}, true);

document.addEventListener("input", (event) => {
  const field = getInlineCommandEditingField(event.target);
  if (!field) return;
  if (activeInlineCommandPalette?.field === field) {
    refreshInlineCommandPalette();
    return;
  }
  const selection = getContentFieldSelection(field);
  const content = getContentFieldValue(field);
  if (selection.start === selection.end && selection.end > 0 && content[selection.end - 1] === "/") {
    openInlineCommandPalette(field, selection.end - 1);
  }
}, true);

document.addEventListener("selectionchange", () => {
  if (activeInlineCommandPalette) refreshInlineCommandPalette();
});

document.addEventListener("pointerdown", (event) => {
  if (!activeInlineCommandPalette) return;
  if (activeInlineCommandPalette.menu.contains(event.target) || activeInlineCommandPalette.field.contains(event.target)) return;
  closeInlineCommandPalette();
}, true);

document.addEventListener("click", (event) => {
  const spawn = event.target.closest?.("[data-location-shortcut-address]");
  if (!spawn) return;
  event.preventDefault();
  event.stopPropagation();
  spawnTaskLocationShortcut(
    spawn.dataset.locationShortcutName || "Task shortcut",
    spawn.dataset.locationShortcutAddress || ""
  );
}, true);

document.addEventListener("focusin", (event) => {
  closeContextMenusOutsideFocus(event.target);
  if (activeInlineCommandPalette && event.target !== activeInlineCommandPalette.field) {
    closeInlineCommandPalette({ restoreSelection: false });
  }
}, true);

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
  rememberContentCaretForNotes(event.target);
  const taskItem = event.target.closest(".task-item");
  const taskId = taskItem.dataset.id;
  const category = getTaskCategoryFromElement(taskItem);
  setFocusedTask(category.id, taskId, { snapCamera: false });
  const mutationAt = Date.now();
  const noteSectionId = event.target.dataset.noteSectionId || "notes";
  updateTask(category, taskId, (task) => {
    setTaskNotesContent(task, noteSectionId, getContentFieldValue(event.target));
    touchTask(task, mutationAt);
  });
  markTaskContentEdited(taskId, mutationAt);
  saveState();
});

list.addEventListener("beforeinput", (event) => {
  if (!event.target.matches("[data-action='notes']")) return;
  requestAnimationFrame(scheduleTaskWidgetFrameBounds);
  preserveDesktopTerminalNotesLine(event);
});

list.addEventListener("focusin", (event) => {
  if (
    isMobileCategoryRail() &&
    event.target.matches("[data-action='notes']") &&
    event.target.contentEditable === "false"
  ) {
    event.preventDefault();
    focusTaskInput();
    return;
  }

  const taskItem = event.target.closest(".task-item");
  if (!taskItem) return;

  const isSubtaskInput = event.target.closest(".subtask-form input");
  if (isSubtaskInput) {
    setFocusedSubtaskTextbox(taskItem.dataset.categoryId, taskItem.dataset.id);
  } else {
    setFocusedTask(taskItem.dataset.categoryId, taskItem.dataset.id, {
      snapCamera: !event.target.matches("[data-action='notes']")
    });
  }
});

list.addEventListener(
  "focusout",
  (event) => {
    if (!event.target.matches("[data-action='notes']")) return;

    trimTrailingNotesNewline(event.target);
    resizeNotesField(event.target);
    syncContentRenderForNotes(event.target);
    rememberContentCaretForNotes(event.target);
    const taskItem = event.target.closest(".task-item");
    const taskId = taskItem.dataset.id;
    const category = getTaskCategoryFromElement(taskItem);
    const mutationAt = Date.now();
    const noteSectionId = event.target.dataset.noteSectionId || "notes";
    updateTask(category, taskId, (task) => {
      setTaskNotesContent(task, noteSectionId, getContentFieldValue(event.target));
      touchTask(task, mutationAt);
    });
    markTaskContentEdited(taskId, mutationAt);
    saveState();
    flushCloudSave();
  },
  true
);

list.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.inlineCommandPaletteHandled) return;
  if (
    (event.ctrlKey || event.metaKey) &&
    !event.altKey &&
    event.key.toLowerCase() === "k" &&
    event.target.matches("[data-action='notes'], .task-title.title-editing")
  ) {
    event.preventDefault();
    event.stopPropagation();
    insertContentLink(event.target);
    return;
  }
  if (!event.target.matches("[data-action='notes']")) return;
  if (event.key !== "Escape") return;

  event.preventDefault();
  rememberContentCaretForNotes(event.target);
  event.target.blur();
});

list.addEventListener("selectionchange", (event) => {
  if (!event.target.matches("[data-action='notes']")) return;
  rememberContentCaretForNotes(event.target, { save: false });
});

list.addEventListener("keyup", (event) => {
  if (!event.target.matches("[data-action='notes']")) return;
  rememberContentCaretForNotes(event.target, { save: false });
  scheduleTaskWidgetFrameBounds();
});

list.addEventListener("mouseup", (event) => {
  if (!event.target.matches("[data-action='notes']")) return;
  rememberContentCaretForNotes(event.target, { save: false });
});

list.addEventListener("submit", (event) => {
  const subtaskForm = event.target.closest(".subtask-form");
  if (!subtaskForm) return;

  event.preventDefault();
  if (subtaskForm.dataset.enterTapHandled === "1") {
    delete subtaskForm.dataset.enterTapHandled;
    return;
  }
  addSubtaskFromForm(subtaskForm);
});

list.addEventListener("keydown", (event) => {
  if (!event.target.matches(".subtask-form input")) return;
  if (event.key !== "Enter") return;

  event.preventDefault();
  event.stopPropagation();
  addSubtaskFromForm(event.target.closest(".subtask-form"), {
    focusMode: getNewTaskEnterModeForEvent(event)
  });
}, true);

function addSubtaskFromForm(subtaskForm, options = {}) {
  const taskItem = subtaskForm.closest(".task-item");
  const taskId = taskItem.dataset.id;
  const category = getTaskCategoryFromElement(taskItem);
  const subtaskInput = subtaskForm.querySelector("input");
  const title = subtaskInput.value.trim();

  prepareNewTaskInputSubmission();
  let subtaskId = "";
  updateTask(category, taskId, (task) => {
    task.childrenOpen = true;
    task.subtasks = task.subtasks || [];
    const subtask = createTask(title);
    insertNewTask(task.subtasks, subtask, category);
    subtaskId = subtask.id;
    applyNewTaskFocusBehavior(category, subtask.id, subtaskForm, options);
    touchTask(task);
  });
  if (!subtaskId || !findTask(category.tasks, subtaskId)) {
    subtaskInput.value = title;
    subtaskInput.focus();
    return;
  }
  saveAndRender();
  if (resolveNewTaskFocusMode(options) === "stayInput") {
    focusSubtaskInput(taskId);
  } else {
    restoreNewTaskCreationFocus(subtaskId, subtaskForm, options);
  }
}

list.addEventListener("change", (event) => {
  const actionTarget = event.target.closest("[data-action]");
  const action = actionTarget?.dataset.action;

  if (action === "notes") {
    const taskItem = event.target.closest(".task-item");
    const taskId = taskItem.dataset.id;
    const category = getTaskCategoryFromElement(taskItem);
    const noteSectionId = event.target.dataset.noteSectionId || "notes";
    setFocusedTask(category.id, taskId);
    updateTask(category, taskId, (task) => {
      setTaskNotesContent(task, noteSectionId, event.target.value);
      touchTask(task);
    });
    saveState();
    renderCategories();
    return;
  }

  if (action === "due-date") {
    const taskItem = event.target.closest(".task-item");
    const taskId = taskItem.dataset.id;
    const category = getTaskCategoryFromElement(taskItem);
    setFocusedTask(category.id, taskId);
    updateTask(category, taskId, (task) => {
      task.dueDate = event.target.value;
      task.dueTime = event.target.value ? task.dueTime : "";
      touchTask(task);
    });
    saveAndRender();
    return;
  }

  if (action === "due-time") {
    const taskItem = event.target.closest(".task-item");
    const taskId = taskItem.dataset.id;
    const category = getTaskCategoryFromElement(taskItem);
    setFocusedTask(category.id, taskId);
    updateTask(category, taskId, (task) => {
      task.dueTime = event.target.value;
      touchTask(task);
    });
    saveAndRender();
    return;
  }

  if (action !== "toggle") return;

  const taskItem = event.target.closest(".task-item");
  const taskId = taskItem.dataset.id;
  const category = getTaskCategoryFromElement(taskItem);
  setFocusedTask(category.id, taskId);
  handleTaskCompletionToggle(category, taskId, event.target.checked);
  saveAndRender();
});

function render() {
  renderShell();
  renderTheme();
  renderCategorySortingPanel();
  renderCategoryPreferencesPanel();
  renderCategories();
  renderTasks();
  renderMobileTaskMoveControls();
  refreshNewTaskEnterControls();
  updateFocusedTaskVisuals();
  renderRecoveryNotice();
}

function renderShell() {
  const isMobile = isMobileCategoryRail();
  const isCollapsed = isMobile ? !mobileCategoryExpanded : Boolean(appState.sidebarCollapsed);
  applyUiScale();
  document.body.classList.toggle("sidebar-collapsed", isCollapsed);
  document.body.classList.toggle("mobile-category-expanded", isMobile && mobileCategoryExpanded);
  document.body.classList.toggle(
    "mobile-category-add-pull-open",
    isMobile && !mobileCategoryExpanded && mobileCategoryAddPullOpen
  );
  document.body.classList.toggle("task-title-truncate", !appState.wrapTaskTitles);
  document.body.classList.toggle("debug-title-layout", Boolean(appState.uiDebug));
  debugElementOptions.forEach((option) => {
    document.body.classList.toggle(option.shellClass, Boolean(appState.uiDebug && isDebugElementEnabled(option.id)));
  });
  renderDebugSettings();
  if (appState.uiDebug) {
    updateTitleLayoutDebugPanel(lastDebugSourceElement || document.activeElement, document.querySelector(".title-debug-panel"));
  }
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

function applyUiScale() {
  const scale = normalizeUiScale(appState.uiScale);
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty("--ui-scale", String(scale));
  rootStyle.setProperty("--ui-font-size", `${(16 * scale).toFixed(2)}px`);
  Object.entries(uiScaleVariables).forEach(([property, baseValue]) => {
    rootStyle.setProperty(property, `${(baseValue * scale).toFixed(2)}px`);
  });
  renderUiScaleControl(scale);
}

function renderUiScaleControl(scale = normalizeUiScale(appState.uiScale)) {
  const percent = Math.round(scale * 100);
  if (uiScaleInput && document.activeElement !== uiScaleInput) {
    uiScaleInput.value = String(percent);
  }
  if (uiScaleOutput) {
    uiScaleOutput.value = `${percent}%`;
    uiScaleOutput.textContent = `${percent}%`;
  }
}

function renderDebugSettings() {
  const debugEnabled = Boolean(appState.uiDebug);
  const debugCard = debugElementList?.closest(".debug-settings-card");
  debugCard?.classList.toggle("debug-enabled", debugEnabled);
  if (uiDebugToggle) {
    uiDebugToggle.checked = debugEnabled;
  }
  if (!debugElementList) return;

  const targets = normalizeDebugElements(appState.debugElements);
  appState.debugElements = targets;
  debugElementList.replaceChildren(
    ...debugElementOptions.map((option) => {
      const item = document.createElement("label");
      item.className = "checkable-item debug-element-item";
      item.style.setProperty("--debug-color", option.color);

      const swatch = document.createElement("span");
      swatch.className = "checkable-item-swatch";
      swatch.setAttribute("aria-hidden", "true");

      const name = document.createElement("span");
      name.className = "checkable-item-label";
      name.textContent = option.label;

      const switchWrap = document.createElement("span");
      switchWrap.className = "toggle title-menu-switch settings-icon-switch debug-element-switch";

      const input = document.createElement("input");
      input.type = "checkbox";
      input.role = "switch";
      input.dataset.debugElement = option.id;
      input.checked = targets[option.id] !== false;
      input.setAttribute("aria-label", `${option.label} debug`);

      const switchTrack = document.createElement("span");
      switchTrack.setAttribute("aria-hidden", "true");
      switchTrack.innerHTML = iconSvg("check");

      switchWrap.append(input, switchTrack);
      item.append(swatch, name, switchWrap);
      return item;
    })
  );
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
    firestoreDb = createPersistentFirestore(firebaseApp, firestoreModule);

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
        if (hasPendingCloudSave) await saveCloudState();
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

function getCurrentLocalEmulatorHost() {
  const host = window.location.hostname;
  if (isUsableLocalEmulatorHost(host)) return host;
  return "";
}

function isUsableLocalEmulatorHost(host) {
  if (!host) return false;
  const normalized = host.trim().toLowerCase();
  if (normalized === "localhost") return true;
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(normalized)) {
    const parts = normalized.split(".").map(Number);
    if (parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return false;
    return parts[0] === 10 ||
      parts[0] === 127 ||
      (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
      (parts[0] === 192 && parts[1] === 168);
  }
  return false;
}

function isLocalFeatureManifestSeedHost() {
  if (window.location.protocol === "file:") return true;
  return isUsableLocalEmulatorHost(window.location.hostname);
}

function getCachedLocalEmulatorHost() {
  const cached = localStorage.getItem(localEmulatorHostKey) || "";
  return isUsableLocalEmulatorHost(cached) ? cached : "";
}

function setCachedLocalEmulatorHost(host) {
  if (!isUsableLocalEmulatorHost(host)) return "";
  localStorage.setItem(localEmulatorHostKey, host);
  return host;
}

function refreshLocalEmulatorHostCache() {
  const currentHost = getCurrentLocalEmulatorHost();
  if (currentHost) {
    setCachedLocalEmulatorHost(currentHost);
    updateLocalEmulatorButton(currentHost);
    return;
  }

  updateLocalEmulatorButton(getCachedLocalEmulatorHost());
  detectLocalEmulatorHost()
    .then((detectedHost) => {
      if (!detectedHost) return;
      setCachedLocalEmulatorHost(detectedHost);
      updateLocalEmulatorButton(detectedHost);
    })
    .catch(() => {
      updateLocalEmulatorButton(getCachedLocalEmulatorHost());
    });
}

async function detectLocalEmulatorHost() {
  if (getCurrentLocalEmulatorHost()) return getCurrentLocalEmulatorHost();
  if (typeof RTCPeerConnection !== "function") return "";

  return new Promise((resolve) => {
    const peer = new RTCPeerConnection({ iceServers: [] });
    const candidates = new Set();
    let settled = false;
    const settle = (host = "") => {
      if (settled) return;
      settled = true;
      try {
        peer.close();
      } catch {
        // Nothing to clean up.
      }
      resolve(isUsableLocalEmulatorHost(host) ? host : "");
    };
    const collect = (candidateText = "") => {
      const matches = candidateText.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g) || [];
      matches.forEach((candidate) => {
        if (isUsableLocalEmulatorHost(candidate)) candidates.add(candidate);
      });
      const bestCandidate = [...candidates].find((candidate) => !candidate.startsWith("127.")) || [...candidates][0];
      if (bestCandidate) settle(bestCandidate);
    };

    peer.onicecandidate = (event) => {
      if (event.candidate?.candidate) collect(event.candidate.candidate);
    };
    try {
      peer.createDataChannel("local-emulator-host");
      peer.createOffer()
        .then((offer) => peer.setLocalDescription(offer))
        .then(() => {
          window.setTimeout(() => {
            collect(peer.localDescription?.sdp || "");
            settle("");
          }, 650);
        })
        .catch(() => settle(""));
    } catch {
      settle("");
    }
  });
}

async function getLocalEmulatorUrl() {
  const host = getCurrentLocalEmulatorHost() ||
    getCachedLocalEmulatorHost() ||
    await detectLocalEmulatorHost();
  if (!host) {
    updateLocalEmulatorButton("");
    return "";
  }
  setCachedLocalEmulatorHost(host);
  updateLocalEmulatorButton(host);
  return `http://${host}:${localEmulatorPort}`;
}

function updateLocalEmulatorButton(host = getCachedLocalEmulatorHost()) {
  if (!openLocalEmulatorButton) return;
  const url = host ? `http://${host}:${localEmulatorPort}` : "";
  openLocalEmulatorButton.disabled = !url;
  openLocalEmulatorButton.title = url || "Open this app through the local emulator once to cache this PC's LAN address.";
}

function createPersistentFirestore(app, firestoreModule) {
  try {
    if (
      typeof firestoreModule.initializeFirestore === "function" &&
      typeof firestoreModule.persistentLocalCache === "function"
    ) {
      const localCache =
        typeof firestoreModule.persistentMultipleTabManager === "function"
          ? firestoreModule.persistentLocalCache({
              tabManager: firestoreModule.persistentMultipleTabManager()
            })
          : firestoreModule.persistentLocalCache();
      const db = firestoreModule.initializeFirestore(app, { localCache });
      firestorePersistenceEnabled = true;
      return db;
    }
  } catch (error) {
    console.warn("Firestore persistent cache unavailable; using memory cache.", error);
  }

  firestorePersistenceEnabled = false;
  return firestoreModule.getFirestore(app);
}

async function loadCloudState(user) {
  if (!firestoreDb || !firestoreApi || !user) return;

  try {
    lastCloudSyncError = null;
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

    const mergedState = mergeSavedStates(cloudDocument.state, appState);
    const localChanged = JSON.stringify(mergedState) !== JSON.stringify(appState);
    const cloudChanged = JSON.stringify(createCloudSyncState(mergedState)) !== JSON.stringify(cloudDocument.state);

    if (localChanged || cloudChanged || cloudDocument.revision > lastSyncedRevision) {
      if (deferCloudUiMutation(() => {
        appState = restoreLocalViewState(prepareStoredState(mergedState), captureLocalViewState(appState));
        persistLocalState(appState);
        render();
        if (cloudChanged) saveCloudState();
      })) return;
      appState = restoreLocalViewState(prepareStoredState(mergedState), captureLocalViewState(appState));
      persistLocalState(appState);
      render();
      if (cloudChanged) {
        await saveCloudState();
        return;
      }
    }

    lastSyncedRevision = cloudDocument.revision;
    storeSyncRevision(lastSyncedRevision);
  } catch (error) {
    lastCloudSyncError = formatCloudSyncError(error);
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
        if (!hasPendingCloudSave) acknowledgeLocalDataMutations();
        lastSyncedRevision = cloudDocument.revision;
        storeSyncRevision(lastSyncedRevision);
        return;
      }

      if (shouldMergeIncomingCloudState()) {
        if (deferCloudUiMutation(() => {
          appState = restoreLocalViewState(
            mergeSavedStates(cloudDocument.state, appState),
            captureLocalViewState(appState)
          );
          persistLocalState(appState);
          render();
          saveCloudState();
        })) return;
        appState = restoreLocalViewState(
          mergeSavedStates(cloudDocument.state, appState),
          captureLocalViewState(appState)
        );
        persistLocalState(appState);
        render();
        saveCloudState();
        return;
      }

      applyCloudState(cloudDocument);
    },
    (error) => {
      lastCloudSyncError = formatCloudSyncError(error);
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
  if (isApplyingCloudState) return;
  hasPendingCloudSave = true;
  if (!currentUser || !firestoreDb || !firestoreApi) return;
  window.clearTimeout(cloudSaveTimer);
  cloudSaveTimer = window.setTimeout(() => {
    saveCloudState();
  }, 400);
}

function flushCloudSave() {
  if (isApplyingCloudState) return;
  hasPendingCloudSave = true;
  if (!currentUser || !firestoreDb || !firestoreApi) return;
  window.clearTimeout(cloudSaveTimer);
  saveCloudState();
}

async function saveCloudState() {
  if (isApplyingCloudState || !currentUser || !firestoreDb || !firestoreApi) return;

  try {
    lastCloudSyncError = null;
    const saveMutationWatermark = lastLocalDataMutationAt;
    const stateToSave = createCloudSyncState(appState);
    const savedDocument = await firestoreApi.runTransaction(firestoreDb, async (transaction) => {
      const stateRef = getUserStateDoc(currentUser.uid);
      const snapshot = await transaction.get(stateRef);
      const cloudDocument = snapshot.exists() ? readCloudStateDocument(snapshot) : null;
      const baseRevision = cloudDocument?.revision || 0;
      const nextState = removeCloudExcludedState(
        cloudDocument
          ? mergeSavedStates(cloudDocument.state, stateToSave)
          : stateToSave
      );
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

    acknowledgeLocalDataMutations(saveMutationWatermark);
    hasPendingCloudSave = lastLocalDataMutationAt > saveMutationWatermark;
    cloudRevision = savedDocument.revision;
    lastSyncedRevision = savedDocument.revision;
    storeSyncRevision(lastSyncedRevision);

    if (JSON.stringify(stateToSave) !== JSON.stringify(savedDocument.state)) {
      if (deferCloudUiMutation(() => {
        isApplyingCloudState = true;
        appState = restoreLocalViewState(
          mergeSavedStates(savedDocument.state, appState),
          captureLocalViewState(appState)
        );
        persistLocalState(appState);
        render();
        isApplyingCloudState = false;
        scheduleFollowUpCloudSaveIfNeeded();
      })) {
        scheduleFollowUpCloudSaveIfNeeded();
        return;
      }
      isApplyingCloudState = true;
      appState = restoreLocalViewState(
        mergeSavedStates(savedDocument.state, appState),
        captureLocalViewState(appState)
      );
      persistLocalState(appState);
      render();
      isApplyingCloudState = false;
    }
    scheduleFollowUpCloudSaveIfNeeded();
  } catch (error) {
    lastCloudSyncError = formatCloudSyncError(error);
    console.error("Firestore state save failed:", error);
  }
}

function scheduleFollowUpCloudSaveIfNeeded() {
  if (!hasPendingCloudSave) return;
  window.clearTimeout(cloudSaveTimer);
  cloudSaveTimer = window.setTimeout(() => saveCloudState(), 80);
}

function getUserStateDoc(uid) {
  return firestoreApi.doc(firestoreDb, "users", uid, "app", "state");
}

function readCloudStateDocument(snapshot) {
  const data = snapshot.data();
  const state = data?.state;
  if (!isValidState(state)) {
    lastCloudSyncError = {
      code: "invalid-cloud-state",
      message: "Cloud state did not match the local state schema."
    };
    return null;
  }

  return {
    state: prepareStoredState(cloneState(state)),
    revision: Number.isFinite(data.revision) ? data.revision : 0,
    updatedBy: typeof data.updatedBy === "string" ? data.updatedBy : ""
  };
}

function applyCloudState(cloudDocument) {
  if (shouldMergeIncomingCloudState()) {
    if (deferCloudUiMutation(() => applyCloudState(cloudDocument))) return;
    appState = restoreLocalViewState(
      mergeSavedStates(cloudDocument.state, appState),
      captureLocalViewState(appState)
    );
    persistLocalState(appState);
    render();
    saveCloudState();
    return;
  }
  if (deferCloudUiMutation(() => applyCloudState(cloudDocument))) return;
  isApplyingCloudState = true;
  appState = restoreLocalViewState(prepareStoredState(cloudDocument.state), captureLocalViewState(appState));
  persistLocalState(appState);
  render();
  lastSyncedRevision = cloudDocument.revision;
  cloudRevision = cloudDocument.revision;
  storeSyncRevision(lastSyncedRevision);
  isApplyingCloudState = false;
}

function markLocalDataMutation() {
  if (isApplyingCloudState) return;
  lastLocalDataMutationAt = Date.now();
}

function acknowledgeLocalDataMutations(upTo = lastLocalDataMutationAt) {
  lastCloudAcknowledgedLocalMutationAt = Math.max(
    lastCloudAcknowledgedLocalMutationAt,
    upTo
  );
}

function hasUnacknowledgedLocalDataMutation() {
  return lastLocalDataMutationAt > lastCloudAcknowledgedLocalMutationAt;
}

function shouldMergeIncomingCloudState() {
  return hasPendingCloudSave || hasUnacknowledgedLocalDataMutation();
}

function deferCloudUiMutation(callback) {
  if (!isEditingModeActive()) return false;
  pendingCloudUiMutation = callback;
  return true;
}

function schedulePendingCloudUiMutation() {
  if (!pendingCloudUiMutation) return;
  window.setTimeout(flushPendingCloudUiMutation, 80);
}

function flushPendingCloudUiMutation() {
  if (!pendingCloudUiMutation || isEditingModeActive()) return;
  const mutation = pendingCloudUiMutation;
  pendingCloudUiMutation = null;
  mutation();
}

function mergeSavedStates(cloudState, localState) {
  const cloud = prepareStoredState(cloneState(cloudState));
  const local = prepareStoredState(cloneState(localState));
  const cloudSyncMeta = normalizeSyncMeta(cloud.syncMeta);
  const localSyncMeta = normalizeSyncMeta(local.syncMeta);
  const syncMeta = mergeSyncMeta(cloudSyncMeta, localSyncMeta);
  const syncContext = {
    merged: syncMeta,
    cloud: cloudSyncMeta,
    local: localSyncMeta
  };
  const mergedCategories = mergeCategories(cloud.categories, local.categories, syncContext);
  const activeCategoryExists = mergedCategories.some(
    (category) => category.id === local.activeCategoryId
  );

  return prepareStoredState({
    ...cloud,
    ...local,
    syncMeta,
    activeCategoryId: activeCategoryExists ? local.activeCategoryId : cloud.activeCategoryId,
    categories: mergedCategories
  });
}

function createCloudSyncState(state) {
  const cloudState = prepareStoredState(cloneState(state));
  cloudState.categories = cloudState.categories.filter((category) => !category.localOnlyFeatureManifest);
  const fallbackCategoryId = cloudState.categories[0]?.id || "";

  cloudState.sidebarCollapsed = false;
  cloudState.showTaskControlMenu = true;
  cloudState.showTaskDeleteButtons = false;
  cloudState.taskControlMode = "checkbox";
  cloudState.showTaskReorderHandles = false;
  cloudState.showTaskCheckboxes = true;
  cloudState.timedCompletionEnabled = false;
  cloudState.timedCompletionSeconds = defaultTimedCompletionSeconds;
  cloudState.autoCollapseOnReorder = true;
  cloudState.use24HourTime = false;
  cloudState.wrapTaskTitles = false;
  cloudState.respectNestingBoundaries = true;
  cloudState.uiDebug = false;
  cloudState.debugElements = createDefaultDebugElements();
  cloudState.uiScale = defaultUiScale;
  cloudState.calendarDate = getTodayDateValue();
  cloudState.activeCategoryId = fallbackCategoryId;
  cloudState.categories.forEach((category) => {
    stripTaskViewState(category.tasks);
  });

  return removeCloudExcludedState(cloudState);
}

function stripTaskViewState(tasks) {
  tasks.forEach((task) => {
    task.notesOpen = false;
    task.notesFieldOpen = true;
    task.childrenOpen = false;
    resetTaskActiveMenuOnCollapse(task);
    task.lastFocusedChildTaskId = "";
    stripTaskViewState(task.subtasks || []);
  });
}

function removeCloudExcludedState(state) {
  delete state.taskDrafts;
  delete state.debugElements;
  delete state.uiDebug;
  delete state.uiScale;
  delete state.hotkeys;
  delete state.focusedElement;
  delete state.categoryFocusedTaskIds;
  delete state.activeTaskId;
  delete state.respectNestingBoundaries;
  delete state.calendarDate;
  delete state.newTaskEnterMode;
  delete state.nestDateTimeMemory;
  delete state.localBugReports;
  delete state.dsmTimelinePositions;
  delete state.localFeatureManifestSeedVersion;
  return state;
}

function formatCloudSyncError(error) {
  return {
    code: typeof error?.code === "string" ? error.code : "",
    name: typeof error?.name === "string" ? error.name : "",
    message: error?.message || String(error)
  };
}

window.choreganizerSyncDebug = () => ({
  online: navigator.onLine,
  signedIn: Boolean(currentUser),
  uid: currentUser?.uid || "",
  hasFirestore: Boolean(firestoreDb && firestoreApi),
  firestorePersistenceEnabled,
  listenerActive: Boolean(cloudUnsubscribe),
  hasPendingCloudSave,
  hasUnacknowledgedLocalDataMutation: hasUnacknowledgedLocalDataMutation(),
  lastLocalDataMutationAt,
  lastCloudAcknowledgedLocalMutationAt,
  lastSyncedRevision,
  cloudRevision,
  syncDeviceId,
  lastCloudSyncError,
  localTaskCount: countStoredTasks(appState),
  categoryCount: appState.categories?.length || 0
});

function captureLocalViewState(state) {
  const taskDrafts = captureLiveTaskDrafts(state);
  const viewState = {
    sidebarCollapsed: Boolean(state.sidebarCollapsed),
    showTaskControlMenu: state.showTaskControlMenu !== false,
    showTaskDeleteButtons: Boolean(state.showTaskDeleteButtons),
    taskControlMode: state.taskControlMode === "hamburger" ? "hamburger" : "checkbox",
    showTaskReorderHandles: Boolean(state.showTaskReorderHandles),
    showTaskCheckboxes: state.showTaskCheckboxes !== false,
    timedCompletionEnabled: Boolean(state.timedCompletionEnabled),
    timedCompletionSeconds: normalizeTimedCompletionSeconds(state.timedCompletionSeconds),
    autoCollapseOnReorder: state.autoCollapseOnReorder !== false,
    use24HourTime: Boolean(state.use24HourTime),
    wrapTaskTitles: Boolean(state.wrapTaskTitles),
    respectNestingBoundaries: state.respectNestingBoundaries !== false,
    uiDebug: Boolean(state.uiDebug),
    debugElements: normalizeDebugElements(state.debugElements),
    uiScale: normalizeUiScale(state.uiScale),
    hotkeys: normalizeHotkeys(state.hotkeys),
    focusedElement: normalizeFocusedElement(state.focusedElement, state.activeTaskId),
    categoryFocusedTaskIds: normalizeCategoryFocusedTaskIds(state.categoryFocusedTaskIds, state.categories),
    calendarDate: normalizeDateValue(state.calendarDate),
    taskDrafts,
    newTaskEnterMode: newTaskEnterModes.includes(state.newTaskEnterMode) ? state.newTaskEnterMode : "focusTask",
    nestDateTimeMemory: normalizeNestDateTimeMemory(state.nestDateTimeMemory, state.categories),
    localBugReports: normalizeLocalBugReports(state.localBugReports),
    dsmTimelinePositions: normalizeDsmTimelinePositions(state.dsmTimelinePositions, state.categories),
    activeCategoryId: state.activeCategoryId,
    taskViews: new Map()
  };

  state.categories?.forEach((category) => {
    captureTaskViewState(category.tasks || [], viewState.taskViews);
  });

  return viewState;
}

function captureLiveTaskDrafts(state = appState) {
  const categories = state.categories || [];
  const drafts = normalizeTaskDrafts(state.taskDrafts, categories);
  const activeCategoryId = state.activeCategoryId;
  if (!activeCategoryId || activeCategoryId === dueCategoryId || activeCategoryId === calendarCategoryId) {
    return drafts;
  }

  const liveInput = taskInputs.find((inputElement) => document.activeElement === inputElement) ||
    taskInputs.find((inputElement) => inputElement.value);
  if (liveInput) {
    drafts[activeCategoryId] = liveInput.value;
  }
  return normalizeTaskDrafts(drafts, categories);
}

function captureTaskViewState(tasks, taskViews) {
  tasks.forEach((task) => {
    taskViews.set(task.id, {
      notesOpen: Boolean(task.notesOpen),
      notesFieldOpen: task.notesFieldOpen !== false,
      childrenOpen: Boolean(task.childrenOpen),
      lastFocusedChildTaskId: typeof task.lastFocusedChildTaskId === "string" ? task.lastFocusedChildTaskId : ""
    });
    captureTaskViewState(task.subtasks || [], taskViews);
  });
}

function restoreLocalViewState(state, viewState) {
  state.sidebarCollapsed = viewState.sidebarCollapsed;
  state.showTaskControlMenu = viewState.showTaskControlMenu;
  state.showTaskDeleteButtons = viewState.showTaskDeleteButtons;
  state.taskControlMode = viewState.taskControlMode;
  state.showTaskReorderHandles = viewState.showTaskReorderHandles;
  state.showTaskCheckboxes = viewState.showTaskCheckboxes;
  state.timedCompletionEnabled = viewState.timedCompletionEnabled;
  state.timedCompletionSeconds = viewState.timedCompletionSeconds;
  state.autoCollapseOnReorder = viewState.autoCollapseOnReorder;
  state.use24HourTime = viewState.use24HourTime;
  state.wrapTaskTitles = viewState.wrapTaskTitles;
  state.respectNestingBoundaries = viewState.respectNestingBoundaries !== false;
  state.uiDebug = viewState.uiDebug;
  state.debugElements = normalizeDebugElements(viewState.debugElements);
  state.uiScale = normalizeUiScale(viewState.uiScale);
  state.hotkeys = normalizeHotkeys(viewState.hotkeys);
  state.focusedElement = normalizeFocusedElement(viewState.focusedElement, viewState.activeTaskId);
  state.categoryFocusedTaskIds = normalizeCategoryFocusedTaskIds(viewState.categoryFocusedTaskIds, state.categories);
  state.calendarDate = normalizeDateValue(viewState.calendarDate);
  state.taskDrafts = normalizeTaskDrafts(viewState.taskDrafts, state.categories);
  state.newTaskEnterMode = newTaskEnterModes.includes(viewState.newTaskEnterMode)
    ? viewState.newTaskEnterMode
    : "focusTask";
  state.nestDateTimeMemory = normalizeNestDateTimeMemory(viewState.nestDateTimeMemory, state.categories);
  state.localBugReports = normalizeLocalBugReports(viewState.localBugReports);
  state.dsmTimelinePositions = normalizeDsmTimelinePositions(viewState.dsmTimelinePositions, state.categories);

  const activeCategoryExists =
    viewState.activeCategoryId === dueCategoryId ||
    viewState.activeCategoryId === calendarCategoryId ||
    state.categories.some((category) => category.id === viewState.activeCategoryId);
  state.activeCategoryId = activeCategoryExists ? viewState.activeCategoryId : state.categories[0].id;
  state.categories.forEach((category) => {
    restoreTaskViewState(category.tasks, viewState.taskViews);
  });

  return prepareStoredState(state);
}

function restoreTaskViewState(tasks, taskViews) {
  tasks.forEach((task) => {
    const view = taskViews.get(task.id);
    if (view) {
      task.notesOpen = view.notesOpen;
      task.notesFieldOpen = view.notesFieldOpen;
      task.childrenOpen = Boolean(view.childrenOpen);
      task.lastFocusedChildTaskId = view.lastFocusedChildTaskId || "";
    }
    restoreTaskViewState(task.subtasks || [], taskViews);
  });
}

function mergeCategories(cloudCategories, localCategories, syncContext) {
  const syncMeta = syncContext.merged || syncContext;
  const cloudById = new Map(cloudCategories.map((category) => [category.id, category]));
  const localById = new Map(localCategories.map((category) => [category.id, category]));
  const deletedCategories = syncMeta.deletedCategories || {};
  const orderWinner = getCategoryOrderMutationTime(syncContext.cloud?.categoryOrder) >
    getCategoryOrderMutationTime(syncContext.local?.categoryOrder)
    ? cloudCategories
    : localCategories;
  const orderFallback = orderWinner === cloudCategories ? localCategories : cloudCategories;
  const orderedIds = [
    ...orderWinner.map((category) => category.id),
    ...orderFallback
      .map((category) => category.id)
      .filter((id) => !orderWinner.some((category) => category.id === id))
  ];

  return orderedIds
    .map((id) => {
      if (deletedCategories[id]) return null;

      const cloudCategory = cloudById.get(id);
      const localCategory = localById.get(id);
      if (!cloudCategory) return cloneState(localCategory);
      if (!localCategory) return cloneState(cloudCategory);
      const winningCategory =
        getCategoryMutationTime(cloudCategory) > getCategoryMutationTime(localCategory) ? cloudCategory : localCategory;

      return {
        ...winningCategory,
        archiveOpen: Boolean(localCategory.archiveOpen),
        tasks: mergeTaskLists(cloudCategory.tasks || [], localCategory.tasks || [], syncContext)
      };
    })
    .filter(Boolean);
}

function getCategoryMutationTime(category) {
  return Number.isFinite(category?.updatedAt) ? category.updatedAt : 0;
}

function getCategoryOrderMutationTime(orderRecord) {
  return Number.isFinite(orderRecord?.at) ? orderRecord.at : 0;
}

function mergeTaskLists(cloudTasks, localTasks, syncContext) {
  const syncMeta = syncContext.merged || syncContext;
  const cloudById = new Map(cloudTasks.map((task) => [task.id, task]));
  const localById = new Map(localTasks.map((task) => [task.id, task]));
  const deletedTasks = syncMeta.deletedTasks || {};
  const orderedIds = [
    ...localTasks.map((task) => task.id),
    ...cloudTasks
      .map((task) => task.id)
      .filter((id) => !localById.has(id))
  ];

  return orderedIds
    .map((id) => {
      if (deletedTasks[id]) return null;

      const cloudTask = cloudById.get(id);
      const localTask = localById.get(id);
      if (!cloudTask) return cloneState(localTask);
      if (!localTask) return cloneState(cloudTask);

      const winningTask =
        getTaskMutationTime(cloudTask) > getTaskMutationTime(localTask) ? cloudTask : localTask;
      const contentWinningTask = getTaskContentMutationTime(cloudTask, syncContext.cloud?.contentEdits?.[id]) >
        getTaskContentMutationTime(localTask, syncContext.local?.contentEdits?.[id])
        ? cloudTask
        : localTask;

      return {
        ...winningTask,
        notes: contentWinningTask.notes || "",
        tabMenuMembers: normalizeTaskTabMenuMembers(contentWinningTask),
        notesOpen: Boolean(localTask.notesOpen),
        notesFieldOpen: localTask.notesFieldOpen !== false,
        childrenOpen: Boolean(localTask.childrenOpen),
        subtasks: mergeTaskLists(cloudTask.subtasks || [], localTask.subtasks || [], syncContext)
      };
    })
    .filter(Boolean);
}

function getTaskMutationTime(task) {
  if (Number.isFinite(task?.updatedAt)) return task.updatedAt;
  if (Number.isFinite(task?.createdAt)) return task.createdAt;
  return 0;
}

function getTaskContentMutationTime(task, contentEditRecord = null) {
  if (Number.isFinite(contentEditRecord?.at)) return contentEditRecord.at;
  return getTaskMutationTime(task);
}

function mergeSyncMeta(cloudMeta, localMeta) {
  const cloud = normalizeSyncMeta(cloudMeta);
  const local = normalizeSyncMeta(localMeta);
  const categoryOrder =
    getCategoryOrderMutationTime(cloud.categoryOrder) > getCategoryOrderMutationTime(local.categoryOrder)
      ? cloud.categoryOrder
      : local.categoryOrder;

  return pruneSyncMeta({
    deletedTasks: mergeTombstoneMap(cloud.deletedTasks, local.deletedTasks),
    deletedCategories: mergeTombstoneMap(cloud.deletedCategories, local.deletedCategories),
    contentEdits: mergeTombstoneMap(cloud.contentEdits, local.contentEdits),
    categoryOrder
  });
}

function mergeTombstoneMap(firstMap, secondMap) {
  const merged = {};
  Object.entries(firstMap || {}).forEach(([id, record]) => {
    merged[id] = record;
  });
  Object.entries(secondMap || {}).forEach(([id, record]) => {
    if (!merged[id] || record.at > merged[id].at) {
      merged[id] = record;
    }
  });
  return merged;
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
  if (pullRefreshing || !isMobileTaskDeckAtTop() || canScrollUpFrom(event.target)) return;
  const targetElement = getElementTarget(event.target);
  if (targetElement?.closest("input, textarea, select, button, [contenteditable], .due-picker-editor, .indexed-wheel-selector, .date-time-calendar-section")) return;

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

  if (!isMobileTaskDeckAtTop() || canScrollUpFrom(event.target)) {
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
  pullRefresh.classList.remove("ready", "retreating");
  pullRefresh.style.setProperty("--pull-refresh-height", "46px");
  sessionStorage.setItem(pullRefreshAnimationKey, String(Date.now()));

  window.setTimeout(() => {
    window.location.reload();
  }, pullRefreshReloadDelayMs);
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

  pullRefresh.classList.remove("visible", "ready", "refreshing", "retreating");
  pullRefresh.style.setProperty("--pull-refresh-height", "0px");
}

function continuePullRefreshAnimation() {
  if (!pullRefresh) return;

  const startedAt = Number(sessionStorage.getItem(pullRefreshAnimationKey));
  sessionStorage.removeItem(pullRefreshAnimationKey);
  if (!Number.isFinite(startedAt)) return;

  const elapsed = Math.max(0, Date.now() - startedAt);
  if (elapsed > 8000) return;

  pullRefreshing = true;
  pullRefresh.classList.add("visible", "refreshing");
  pullRefresh.classList.remove("ready", "retreating");
  pullRefresh.style.setProperty("--pull-refresh-height", "46px");

  const retreatDelay = Math.max(0, pullRefreshMinimumAnimationMs - pullRefreshRetreatMs - elapsed);
  const finishDelay = retreatDelay + pullRefreshRetreatMs;

  window.setTimeout(() => {
    pullRefresh.classList.add("retreating");
    pullRefresh.style.setProperty("--pull-refresh-height", "0px");
  }, retreatDelay);

  window.setTimeout(() => {
    pullRefreshing = false;
    resetPullRefresh();
  }, finishDelay);
}

function isMobilePullRefreshEnabled() {
  return window.matchMedia("(pointer: coarse) and (max-width: 720px)").matches;
}

function getElementTarget(target) {
  if (target instanceof Element) return target;
  return target?.parentElement || null;
}

function isMobileTaskDeckAtTop() {
  return Boolean(list) && list.scrollTop <= 1 && mobileCategoryTitlePull <= 1;
}

function canScrollUpFrom(target) {
  if (mobileCategoryTitlePull > 1) return true;
  if (window.scrollY > 0 || document.documentElement.scrollTop > 0 || document.body.scrollTop > 0) {
    return true;
  }

  for (let element = target; element && element !== document.body; element = element.parentElement) {
    if (!(element instanceof HTMLElement)) continue;

    const styles = window.getComputedStyle(element);
    const canScroll = /(auto|scroll|overlay)/.test(styles.overflowY) &&
      element.scrollHeight > element.clientHeight + 1;
    if (canScroll && element.scrollTop > 0) return true;
  }

  return false;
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
  if (isMobileCategoryRail()) return;

  const titleWidth = activeCategoryTitle.scrollWidth;
  const controlsWidth = categoryTitlePilltabs?.offsetWidth || 0;
  const clusterStyle = window.getComputedStyle(categoryTitleCluster);
  const gap = Number.parseFloat(clusterStyle.columnGap) || 0;
  const titleAndControlsFit = titleWidth + controlsWidth + gap <= categoryTitleCluster.clientWidth;
  categoryTitleCluster.classList.toggle("title-controls-stacked", !titleAndControlsFit);
}

function renderCategories() {
  categoryList.replaceChildren();

  const dueButton = document.createElement("button");
  dueButton.className = `category-tab category-mode-tab frozen${isDueCategoryActive() ? " active" : ""}${isFocusedCategory(dueCategoryId) ? " category-focused" : ""}`;
  dueButton.type = "button";
  dueButton.dataset.id = dueCategoryId;
  dueButton.setAttribute("aria-label", "Due");
  dueButton.title = "Due";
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

  const calendarButton = document.createElement("button");
  calendarButton.className = `category-tab category-mode-tab frozen${isCalendarCategoryActive() ? " active" : ""}${isFocusedCategory(calendarCategoryId) ? " category-focused" : ""}`;
  calendarButton.type = "button";
  calendarButton.dataset.id = calendarCategoryId;
  calendarButton.setAttribute("aria-label", "Calendar");
  calendarButton.title = "Calendar";
  calendarButton.style.setProperty("--category-color", "#ffffff");
  calendarButton.style.setProperty("--category-color-soft", "rgba(255, 255, 255, 0.12)");

  const calendarSwatch = document.createElement("span");
  calendarSwatch.className = "category-swatch frozen";
  calendarSwatch.setAttribute("aria-hidden", "true");
  calendarSwatch.innerHTML = iconSvg("calendar");
  const calendarName = document.createElement("span");
  calendarName.className = "category-name";
  calendarName.textContent = "Calendar";
  calendarButton.append(calendarSwatch, calendarName);

  [dueButton, calendarButton].forEach((button) => {
    const row = document.createElement("div");
    row.className = "category-row category-reserved-row";
    row.dataset.id = button.dataset.id;
    row.style.setProperty("--category-color", "#ffffff");
    row.style.setProperty("--category-color-soft", "rgba(255, 255, 255, 0.12)");
    row.append(button);
    categoryList.append(row);
  });

  appState.categories.forEach((category) => {
    const row = document.createElement("div");
    row.className = `category-row${categoryMoveState?.categoryId === category.id ? " category-moving" : ""}${isCategoryMoveAtOriginalSlot(category.id) ? " category-moving-original" : ""}${categoryMoveFadeId === category.id ? " category-move-fade" : ""}`;
    row.dataset.id = category.id;
    row.style.setProperty("--category-color", category.color);
    row.style.setProperty("--category-color-soft", hexToRgb(category.color, 0.16));

    const button = document.createElement("button");
    button.className = `category-tab${category.id === appState.activeCategoryId ? " active" : ""}${shouldShowCategoryFocus(category.id) ? " category-focused" : ""}`;
    button.type = "button";
    button.dataset.id = category.id;

    const swatch = document.createElement("span");
    swatch.className = "category-swatch";
    swatch.setAttribute("aria-hidden", "true");
    renderCategoryBadge(swatch, category);
    if (categoryMoveState?.categoryId === category.id) {
      swatch.append(createMoveMarqueeElement());
    }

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
        touchCategory(category);
        saveState();
      }, {
        maxLength: 80,
        onInput: (value) => refreshCategoryLetterBadges(category, value)
      });
    }
  });
  renderCategoryMoveCaret();
  renderCategoryMoveControls();
}

function renderTasks() {
  clearCompletionTimers();
  scheduleAllPendingCompletions();
  const category = getActiveCategory();
  const dueActive = isDueCategoryActive();
  const calendarActive = isCalendarCategoryActive();
  const reservedActive = isReservedCategoryActive();
  const tasks = dueActive ? getDueTasks() : calendarActive ? [] : category.tasks;
  saveVisibleTaskWidgetFrameScrollPositions();
  list.replaceChildren();
  const taskDeckFrame = createTaskListFrame();
  list.append(taskDeckFrame.shell);
  list.classList.toggle("due-list", dueActive);
  list.classList.toggle("calendar-list", calendarActive);

  activeCategoryTitle.textContent = reservedActive ? getReservedCategoryTitle() : category.name;
  activeCategoryTitle.disabled = reservedActive;
  if (pendingActiveCategoryEditId === category.id && !reservedActive) {
    pendingActiveCategoryEditId = null;
    requestAnimationFrame(() => startCategoryEdit(category.id, activeCategoryTitle, { returnFocus: "taskInput" }));
  }
  if (titleMenuWrap && titleMenuToggle) {
    titleMenuWrap.hidden = reservedActive;
    titleMenuToggle.disabled = reservedActive;
    if (reservedActive) closeTitleMenu();
  }
  if (titleAutoArchiveCompleted) {
    titleAutoArchiveCompleted.checked = Boolean(category.autoArchiveCompleted);
    titleAutoArchiveCompleted.disabled = reservedActive;
  }
  if (titleArchiveCompleted) {
    titleArchiveCompleted.disabled = reservedActive || !flattenTasks(category.tasks || []).some((task) => task.completed && !task.archived);
  }
  if (taskControlStrip) {
    taskControlStrip.hidden = reservedActive;
    taskControlStrip.classList.toggle("controls-hidden", appState.showTaskControlMenu === false);
  }
  requestAnimationFrame(updateCategoryTitleControlLayout);
  if (showTaskControlMenuToggle) {
    showTaskControlMenuToggle.checked = appState.showTaskControlMenu !== false;
  }
  if (showTaskDeleteToggle) {
    showTaskDeleteToggle.checked = Boolean(appState.showTaskDeleteButtons);
  }
  if (timeFormatToggle) {
    timeFormatToggle.checked = Boolean(appState.use24HourTime);
  }
  if (textWrapToggle) {
    textWrapToggle.checked = Boolean(appState.wrapTaskTitles);
  }
  if (nestingBoundaryToggle) {
    nestingBoundaryToggle.checked = shouldRespectNestingBoundaries();
  }
  if (uiDebugToggle) {
    uiDebugToggle.checked = Boolean(appState.uiDebug);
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
  if (collapseAllTasksButton) {
    collapseAllTasksButton.hidden = reservedActive;
    collapseAllTasksButton.disabled = reservedActive || !hasExpandedTask(category.tasks);
  }
  if (showTaskCheckboxToggle) {
    showTaskCheckboxToggle.checked = shouldShowTaskCheckboxes();
  }
  if (timedCompletionToggle) {
    timedCompletionToggle.checked = Boolean(appState.timedCompletionEnabled);
    timedCompletionToggle.disabled = reservedActive;
  }
  if (timedCompletionSecondsInput) {
    timedCompletionSecondsInput.value = String(getTimedCompletionSeconds());
    timedCompletionSecondsInput.disabled =
      !appState.timedCompletionEnabled || reservedActive;
  }
  categoryColorInput.value = reservedActive ? "#ffffff" : category.color;
  categoryColorInput.disabled = reservedActive;
  renderColorPicker();
  taskForms.forEach((taskForm) => {
    taskForm.hidden = reservedActive;
    taskForm.classList.toggle("disabled", reservedActive);
    taskForm.querySelector("input").disabled = reservedActive;
    taskForm.querySelector(".enter-submit").disabled = reservedActive;
  });
  restoreTaskDraftInputs();

  if (calendarActive) {
    renderCalendarMonth(taskDeckFrame.items);
  } else if (tasks.length === 0) {
    taskDeckFrame.items.append(emptyStateTemplate.content.cloneNode(true));
  } else if (dueActive) {
    renderDueGroups(tasks, category, taskDeckFrame.items);
  } else {
    renderTaskStack(taskDeckFrame.items, tasks, category);
  }
  normalizeArchivedOnlyCategoryFocus(category);
  renderKeyboardMoveCaret();

  const calendarTaskCount = calendarActive ? getCalendarDayTasks().length : 0;
  const totalCount = dueActive ? tasks.length : calendarActive ? calendarTaskCount : countTasks(tasks);
  const activeCount = dueActive
    ? tasks.filter((task) => !task.completed).length
    : calendarActive
      ? calendarTaskCount
    : countTasks(tasks, (task) => !task.completed);

  if (taskCount) {
    taskCount.textContent = calendarActive
      ? `${calendarTaskCount} due ${calendarTaskCount === 1 ? "task" : "tasks"}`
      : totalCount === 0
        ? "No tasks yet"
        : `${activeCount} active ${activeCount === 1 ? "task" : "tasks"}`;
  }

  centerInitialTaskDeckFocus();
  restorePendingArchiveFocusHandoff();
  hydrateActiveTaskMenuWidgets();
  const cameraHandoff = pendingMobileTaskCameraHandoff;
  pendingMobileTaskCameraHandoff = null;
  const cameraBehavior = pendingMobileTaskCameraBehavior || "smooth";
  pendingMobileTaskCameraBehavior = "";
  if (cameraHandoff && isMobileCategoryRail()) {
    cancelScheduledMobileTaskCamera();
    const targetLeft = alignMobileTaskCamera(getFocusedTaskId(), "auto");
    animateMobileTaskCameraHandoff(cameraHandoff.fromLeft, targetLeft);
  } else if (cameraBehavior === "auto" && isMobileCategoryRail()) {
    cancelScheduledMobileTaskCamera();
    alignMobileTaskCamera(getFocusedTaskId(), "auto");
  } else {
    scheduleMobileTaskCamera(getFocusedTaskId(), cameraBehavior);
  }
  applyMaximizedTaskDomState();
  scheduleTaskWidgetFrameBounds();
}

function scheduleTaskWidgetFrameBounds() {
  if (taskWidgetFrameBoundsFrame !== null) return;
  taskWidgetFrameBoundsFrame = window.requestAnimationFrame(() => {
    taskWidgetFrameBoundsFrame = null;
    updateTaskWidgetFrameBounds();
  });
}

function updateTaskWidgetFrameBounds() {
  if (!list || isReservedCategoryActive()) return;
  if (isTaskMaximized()) {
    applyMaximizedTaskDomState();
    return;
  }
  const listRect = list.getBoundingClientRect();
  const deckTop = isMobileCategoryRail() ? getDsmMobileRootThreshold(listRect) : getTaskDeckRevealTop(listRect);
  const deckBottom = Math.min(listRect.bottom, getVisualViewportBottom());
  const deckHeight = Math.max(0, deckBottom - deckTop);
  if (deckHeight <= 0) return;
  buildDsmPhaseOneProjection(deckTop, deckBottom);
  const rebasedPosition = resolvePendingDsmModelRebase();
  const retainCaretLayoutFrame = Boolean(activeDsmCaretNavigation);
  projectDsmPhaseOne(
    rebasedPosition ?? getStoredDsmTimelinePosition(),
    {
      source: rebasedPosition === null
        ? (retainCaretLayoutFrame ? "caret-navigation-layout" : "layout")
        : "model-rebase",
      record: retainCaretLayoutFrame,
      persist: false
    }
  );
  updateTaskWidgetThresholdDebugSignals(deckTop, deckBottom);
}

function getDsmMobileRootThreshold(listRect = list?.getBoundingClientRect()) {
  if (!listRect || !isMobileCategoryRail() || !mobilePullHeader) return listRect?.top || 0;
  return listRect.top + (mobilePullHeader.offsetHeight || 0);
}

function updateTaskWidgetThresholdDebugSignals(deckTop, deckBottom) {
  if (!list) return;
  const listTop = list.getBoundingClientRect().top;
  list.style.setProperty("--dsm-top-threshold", `${Math.max(0, deckTop - listTop)}px`);
  list.style.setProperty("--dsm-bottom-threshold", `${Math.max(0, deckBottom - listTop)}px`);
}

function getDsmTaskItems() {
  return [...getRootTaskListElement().querySelectorAll(".task-item:not(.archived)")]
    .filter((element) => element.getClientRects().length > 0);
}

function getStoredDsmTimelinePosition(categoryId = appState.activeCategoryId) {
  return Math.max(0, Number(appState.dsmTimelinePositions?.[categoryId]) || 0);
}

function rebaseTopRootedTaskForStructuralChange(taskId) {
  if (!taskId || isReservedCategoryActive()) {
    recordDsmStructuralEvent("rebase-rejected", taskId, { reason: !taskId ? "missing-task-id" : "reserved-category" });
    return false;
  }
  if (!dsmProjection || dsmProjection.categoryId !== appState.activeCategoryId) {
    updateTaskWidgetFrameBounds();
  }
  const model = dsmProjection;
  const task = model?.tasks.find((candidate) => candidate.id === taskId);
  if (!task) {
    recordDsmStructuralEvent("rebase-rejected", taskId, { reason: "task-not-in-projection" });
    return false;
  }

  const position = getStoredDsmTimelinePosition(model.categoryId);
  const rootedStart = task.timelineStart;
  const rootedEnd = task.travelStart;
  if (position < rootedStart - 0.5 || position > rootedEnd + 0.5) {
    recordDsmStructuralEvent("rebase-rejected", taskId, {
      reason: "task-not-top-rooted",
      position,
      rootedStart,
      rootedEnd
    });
    return false;
  }

  cancelDsmNavigationAnimation();
  cancelMobileDsmGlide();
  const slot = task.slot;
  if (slot) saveTaskWidgetFrameScrollPosition(slot);
  pendingDsmModelRebase = {
    categoryId: model.categoryId,
    taskId
  };
  appState.dsmTimelinePositions ||= {};
  appState.dsmTimelinePositions[model.categoryId] = rootedStart;
  recordDsmStructuralEvent("rebase-accepted", taskId, {
    previousPosition: position,
    rebasedPosition: rootedStart,
    rootedEnd,
    savedWidgetScrollTop: slot?.scrollTop || 0,
    savedWidgetKind: slot ? getTaskWidgetFrameKind(slot) : ""
  });
  return true;
}

function resolvePendingDsmModelRebase() {
  const pending = pendingDsmModelRebase;
  if (!pending) return null;
  pendingDsmModelRebase = null;
  if (!dsmProjection || pending.categoryId !== dsmProjection.categoryId) return null;

  const task = dsmProjection.tasks.find((candidate) => candidate.id === pending.taskId);
  if (!task) return null;
  if (!task.slot || task.widgetScrollDistance <= 0) return task.timelineStart;

  const kind = getTaskWidgetFrameKind(task.slot);
  const key = getTaskWidgetFrameScrollKey(task.id, kind);
  const contextScrollTop = Math.max(0, Number(taskWidgetFrameScrollPositions.get(key)) || 0);
  return task.timelineStart + Math.min(task.widgetScrollDistance, contextScrollTop);
}

function buildDsmPhaseOneProjection(deckTop, deckBottom) {
  const deckHeight = Math.max(0, deckBottom - deckTop);
  const tasks = [];
  let timelineStart = 0;
  const items = getDsmTaskItems();
  const measurements = [];

  items.forEach((item) => {
    const surface = item.querySelector(":scope > .task-card-surface");
    const slot = item.classList.contains("task-open")
      ? surface?.querySelector(":scope .task-tab-menu-member.task-menu-member-front .task-menu-widget-slot")
      : null;
    let min = 0;
    let max = 0;
    let contentHeight = 0;
    let widgetScrollDistance = 0;
    if (slot instanceof HTMLElement) {
      const stack = slot.closest(".task-menu-folder-stack");
      if (stack instanceof HTMLElement) stack.style.setProperty("--task-menu-widget-rule-top", `${slot.offsetTop}px`);
      const currentHeight = slot.getBoundingClientRect().height;
      const itemHeight = item.getBoundingClientRect().height;
      const surfaceHeight = surface?.getBoundingClientRect().height || itemHeight;
      const itemStyles = getComputedStyle(item);
      const mobileOwnedHalfGaps = isMobileCategoryRail()
        ? (Number.parseFloat(itemStyles.paddingTop) || 0) + (Number.parseFloat(itemStyles.paddingBottom) || 0)
        : 0;
      const measuredShellHeight = isMobileCategoryRail()
        ? surfaceHeight + mobileOwnedHalfGaps
        : itemHeight;
      const nonWidgetHeight = Math.max(0, measuredShellHeight - currentHeight);
      min = getTaskWidgetFrameMinHeight(slot);
      contentHeight = Math.max(min, Math.ceil(slot.scrollHeight || currentHeight));
      max = Math.max(min, Math.min(contentHeight, Math.floor(deckHeight - nonWidgetHeight)));
      widgetScrollDistance = Math.max(0, contentHeight - max);
      setDsmWidgetFrameHeight(slot, max, min, max);
    }

    measurements.push({
      id: item.dataset.id || "",
      item,
      surface,
      slot: slot instanceof HTMLElement ? slot : null,
      min,
      max,
      contentHeight,
      widgetScrollDistance
    });
  });

  const itemTops = measurements.map(({ item }) => item.getBoundingClientRect().top);
  measurements.forEach((measurement, index) => {
    const { id, item, surface, slot, min, max, contentHeight, widgetScrollDistance } = measurement;
    const styles = getComputedStyle(item);
    const ownHalfGaps = (Number.parseFloat(styles.paddingTop) || 0) + (Number.parseFloat(styles.paddingBottom) || 0);
    const ownSurfaceHeight = surface?.getBoundingClientRect().height || 0;
    const nextTop = itemTops[index + 1];
    const maxOwnedHeight = Math.max(
      1,
      Number.isFinite(nextTop)
        ? nextTop - itemTops[index]
        : ownSurfaceHeight + ownHalfGaps
    );
    const collapseDistance = Math.max(0, max - min);
    const minOwnedHeight = Math.max(1, maxOwnedHeight - collapseDistance);
    tasks.push({
      id,
      item,
      surface,
      slot,
      min,
      max,
      contentHeight,
      widgetScrollDistance,
      minOwnedHeight,
      maxOwnedHeight,
      collapseDistance,
      timelineStart,
      collapseStart: timelineStart + widgetScrollDistance,
      travelStart: timelineStart + widgetScrollDistance + collapseDistance
    });
    timelineStart += widgetScrollDistance + collapseDistance + minOwnedHeight;
  });

  const frameItems = getRootTaskListElement();
  frameItems.style.setProperty("--dsm-bottom-runway", `${Math.ceil(deckHeight)}px`);
  dsmProjection = {
    phase: dsmPhase,
    categoryId: appState.activeCategoryId,
    deckTop,
    deckBottom,
    deckHeight,
    maxPosition: tasks.length ? tasks.at(-1).travelStart : 0,
    tasks
  };
}

function setDsmWidgetFrameHeight(slot, height, min, max) {
  if (!(slot instanceof HTMLElement)) return;
  const roundedHeight = Math.max(min, Math.min(max, height));
  suppressTaskWidgetFrameScrollSave = true;
  slot.style.setProperty("--task-menu-widget-frame-max-height", `${roundedHeight}px`);
  slot.dataset.widgetFrameHeight = String(roundedHeight);
  slot.dataset.widgetFrameMinHeight = String(min);
  slot.dataset.widgetFrameMaxHeight = String(max);
  slot.dataset.widgetFrameHeightKey = getTaskWidgetFrameHeightKey(slot);
  const maxTop = Math.max(0, slot.scrollHeight - roundedHeight);
  slot.scrollTop = Math.max(0, Math.min(maxTop, slot.scrollTop));
  suppressTaskWidgetFrameScrollSave = false;
}

function projectDsmPhaseOne(position, options = {}) {
  if (isTaskMaximized()) return null;
  const model = dsmProjection;
  if (!model || model.categoryId !== appState.activeCategoryId) return null;
  const nextPosition = Math.max(0, Math.min(model.maxPosition, Number(position) || 0));
  let physicalScrollTop = 0;
  let rootedTaskId = "";

  model.tasks.forEach((task) => {
    const widgetScrollProgress = Math.max(0, Math.min(task.widgetScrollDistance, nextPosition - task.timelineStart));
    const collapseProgress = Math.max(0, Math.min(task.collapseDistance, nextPosition - task.collapseStart));
    const travelProgress = Math.max(0, Math.min(task.minOwnedHeight, nextPosition - task.travelStart));
    const height = task.max - collapseProgress;
    const widgetScrollTop = collapseProgress > 0
      ? Math.max(0, task.contentHeight - height)
      : widgetScrollProgress;
    if (task.slot) {
      setDsmWidgetFrameHeight(task.slot, height, task.min, task.max);
      suppressTaskWidgetFrameScrollSave = true;
      task.slot.scrollTop = widgetScrollTop;
      suppressTaskWidgetFrameScrollSave = false;
    }
    physicalScrollTop += travelProgress;
    if (task.collapseDistance > 0 && collapseProgress > 0 && collapseProgress < task.collapseDistance) {
      rootedTaskId = task.id;
    }
  });

  const physicalTopInset = getDsmPhysicalTopInset();
  const renderedScrollTop = physicalTopInset + physicalScrollTop;
  suppressDsmPhysicalScroll = true;
  list.scrollTop = renderedScrollTop;
  mobileTaskDeckLastScrollTop = renderedScrollTop;
  suppressDsmPhysicalScroll = false;
  appState.dsmTimelinePositions ||= {};
  appState.dsmTimelinePositions[model.categoryId] = nextPosition;
  if (options.persist !== false) scheduleDsmPositionSave();
  const indentAlignmentTaskId = resolveMobileIndentAlignmentTaskId(nextPosition);
  updateMobileIndentHorizontalAlignment(nextPosition);

  const frame = captureDsmFrame(options.source || "projection", {
    requestedPosition: Number(position) || 0,
    position: nextPosition,
    physicalScrollTop: renderedScrollTop,
    rootedTaskId,
    indentAlignmentTaskId,
    indentAlignmentSource: mobileIndentFocusPriorityTaskId ? "focused-in-stage" : "top-root",
    indentFocusPriorityTaskId: mobileIndentFocusPriorityTaskId,
    delta: Number(options.delta) || 0
  });
  if (options.record !== false) {
    dsmFrameHistory.push(frame);
    if (dsmFrameHistory.length > dsmFrameHistoryLimit) dsmFrameHistory.splice(0, dsmFrameHistory.length - dsmFrameHistoryLimit);
  }
  return frame;
}

function getDsmPhysicalTopInset() {
  return 0;
}

function applyDsmTimelineDelta(delta, options = {}) {
  if (!Number.isFinite(delta) || Math.abs(delta) < 0.01 || isReservedCategoryActive()) return false;
  if (isTaskMaximized()) return applyMaximizedTaskScrollDelta(delta);
  cancelDsmNavigationAnimation();
  if (!dsmProjection) updateTaskWidgetFrameBounds();
  const previousPosition = getStoredDsmTimelinePosition();
  const frame = projectDsmPhaseOne(previousPosition + delta, {
    source: options.source || "scroll",
    delta
  });
  return Boolean(frame && frame.position !== previousPosition);
}

function cancelDsmNavigationAnimation() {
  dsmNavigationAnimationToken += 1;
  if (dsmNavigationAnimationFrame !== null) {
    window.cancelAnimationFrame(dsmNavigationAnimationFrame);
    dsmNavigationAnimationFrame = null;
  }
}

function animateDsmTimelineTo(targetPosition, options = {}) {
  if (isTaskMaximized()) return false;
  if (!dsmProjection) return false;
  cancelDsmNavigationAnimation();
  const token = dsmNavigationAnimationToken;
  const startPosition = getStoredDsmTimelinePosition();
  const endPosition = Math.max(0, Math.min(dsmProjection.maxPosition, targetPosition));
  const distance = endPosition - startPosition;
  if (Math.abs(distance) < 0.5) {
    projectDsmPhaseOne(endPosition, { source: options.source || "navigation" });
    return true;
  }
  const duration = Math.max(130, Math.min(230, 130 + Math.abs(distance) * 0.08));
  const startedAt = performance.now();
  const step = (now) => {
    if (token !== dsmNavigationAnimationToken) return;
    const progress = Math.max(0, Math.min(1, (now - startedAt) / duration));
    const eased = 1 - Math.pow(1 - progress, 3);
    projectDsmPhaseOne(startPosition + distance * eased, {
      source: options.source || "navigation-animation",
      delta: distance,
      persist: progress >= 1
    });
    if (progress < 1) {
      dsmNavigationAnimationFrame = window.requestAnimationFrame(step);
    } else {
      dsmNavigationAnimationFrame = null;
    }
  };
  dsmNavigationAnimationFrame = window.requestAnimationFrame(step);
  return true;
}

function scheduleDsmPositionSave() {
  if (dsmPositionSaveTimer !== null) window.clearTimeout(dsmPositionSaveTimer);
  dsmPositionSaveTimer = window.setTimeout(() => {
    dsmPositionSaveTimer = null;
    saveViewState();
  }, 120);
}

function captureDsmFrame(source, transaction) {
  const model = dsmProjection;
  return {
    kind: "dsm-frame",
    phase: dsmPhase,
    index: ++dsmTickIndex,
    at: new Date().toISOString(),
    source,
    transaction,
    notesCaret: createNotesCaretDebugSnapshot(),
    deck: {
      timelinePosition: transaction.position,
      maxTimelinePosition: model?.maxPosition || 0,
      scrollTop: list?.scrollTop || 0,
      top: model?.deckTop || 0,
      bottom: model?.deckBottom || 0
    },
    tasks: (model?.tasks || []).map((task) => {
      const itemRect = task.item.getBoundingClientRect();
      const slotRect = task.slot?.getBoundingClientRect();
      return {
        id: task.id,
        open: task.item.classList.contains("task-open"),
        ownedTop: Math.round(itemRect.top),
        ownedBottom: Math.round(itemRect.bottom),
        topDelta: Math.round(itemRect.top - model.deckTop),
        bottomDelta: Math.round(itemRect.bottom - model.deckBottom),
        widgetHeight: slotRect ? Math.round(slotRect.height) : 0,
        min: task.min,
        max: task.max,
        contentHeight: task.contentHeight,
        widgetScrollDistance: task.widgetScrollDistance,
        timelineStart: task.timelineStart,
        collapseStart: task.collapseStart,
        travelStart: task.travelStart,
        widgetScrollTop: task.slot?.scrollTop || 0
      };
    })
  };
}

function recordDsmCaretNavigationFrame(source, navigation) {
  if (!dsmProjection || dsmProjection.categoryId !== appState.activeCategoryId) {
    updateTaskWidgetFrameBounds();
  }
  const position = getStoredDsmTimelinePosition();
  const frame = captureDsmFrame(source, {
    requestedPosition: position,
    position,
    physicalScrollTop: list?.scrollTop || 0,
    rootedTaskId: "",
    delta: 0,
    navigation
  });
  dsmFrameHistory.push(frame);
  if (dsmFrameHistory.length > dsmFrameHistoryLimit) {
    dsmFrameHistory.splice(0, dsmFrameHistory.length - dsmFrameHistoryLimit);
  }
}

function getDsmProjectedWidgetScrollTop(task, position = getStoredDsmTimelinePosition()) {
  if (!task?.slot) return 0;
  const widgetScrollProgress = Math.max(0, Math.min(task.widgetScrollDistance, position - task.timelineStart));
  const collapseProgress = Math.max(0, Math.min(task.collapseDistance, position - task.collapseStart));
  const height = task.max - collapseProgress;
  return collapseProgress > 0
    ? Math.max(0, task.contentHeight - height)
    : widgetScrollProgress;
}

function reconcileDsmCaretWidgetScroll(slot) {
  if (!activeDsmCaretNavigation || suppressTaskWidgetFrameScrollSave) return false;
  if (!(slot instanceof HTMLElement) || !dsmProjection) return false;
  const taskId = slot.closest(".task-item")?.dataset.id || "";
  if (!taskId || taskId !== activeDsmCaretNavigation.taskId) return false;
  const task = dsmProjection.tasks.find((candidate) => candidate.id === taskId);
  if (!task?.slot || task.slot !== slot || task.widgetScrollDistance <= 0) return false;

  const currentPosition = getStoredDsmTimelinePosition(dsmProjection.categoryId);
  const expectedScrollTop = getDsmProjectedWidgetScrollTop(task, currentPosition);
  const actualScrollTop = Math.max(0, Number(slot.scrollTop) || 0);
  if (Math.abs(actualScrollTop - expectedScrollTop) < 0.5) return false;

  const reconciledWidgetScrollTop = Math.min(task.widgetScrollDistance, actualScrollTop);
  const targetPosition = task.timelineStart + reconciledWidgetScrollTop;
  projectDsmPhaseOne(targetPosition, {
    source: "caret-navigation-scroll-reconcile",
    delta: targetPosition - currentPosition,
    persist: true
  });
  saveTaskWidgetFrameScrollPosition(slot);
  return true;
}

function handleDsmCaretNavigationKeyDown(event) {
  if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
  const notes = getDsmNotesNavigationSurface(event.target);
  if (!notes) return;
  activeDsmCaretNavigation = {
    key: event.key,
    taskId: notes.closest(".task-item")?.dataset.id || "",
    startedAt: performance.now()
  };
  recordDsmCaretNavigationFrame("caret-navigation-keypress", createDsmCaretNavigationKeySummary(event));
}

function handleDsmCaretNavigationKeyUp(event) {
  if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
  const notes = getDsmNotesNavigationSurface(event.target);
  if (!notes && activeDsmCaretNavigation?.key !== event.key) return;
  recordDsmCaretNavigationFrame("caret-navigation-keyrelease", createDsmCaretNavigationKeySummary(event));
  const completedNavigation = activeDsmCaretNavigation;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (activeDsmCaretNavigation === completedNavigation) activeDsmCaretNavigation = null;
    });
  });
}

function createDsmCaretNavigationKeySummary(event) {
  return {
    key: event.key,
    repeat: event.repeat,
    altKey: event.altKey,
    ctrlKey: event.ctrlKey,
    metaKey: event.metaKey,
    shiftKey: event.shiftKey
  };
}

function getDsmNotesNavigationSurface(target) {
  const targetElement = target instanceof Element ? target : target?.parentElement;
  const direct = targetElement?.closest?.("[data-action='notes'], .task-content-render, .content-editor");
  if (direct) {
    return direct.matches(".content-editor")
      ? direct.querySelector("[data-action='notes'], .task-content-render") || direct
      : direct;
  }
  const selection = window.getSelection();
  const selectionElement = selection?.anchorNode instanceof Element
    ? selection.anchorNode
    : selection?.anchorNode?.parentElement;
  return selectionElement?.closest?.("[data-action='notes'], .task-content-render, .content-editor") || null;
}

function recordDsmStructuralEvent(stage, taskId = "", details = {}) {
  const item = taskId
    ? list?.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`)
    : null;
  const subjectRow = item?.querySelector(":scope > .task-card-surface .task-subject-row");
  const slot = item?.querySelector(":scope > .task-card-surface .task-tab-menu-member.task-menu-member-front .task-menu-widget-slot");
  const projectedTask = dsmProjection?.tasks.find((task) => task.id === taskId);
  const itemRect = item?.getBoundingClientRect();
  const rowRect = subjectRow?.getBoundingClientRect();
  const slotRect = slot?.getBoundingClientRect();
  dsmStructuralHistory.push({
    kind: "dsm-structural-event",
    index: ++dsmTickIndex,
    at: new Date().toISOString(),
    stage,
    taskId,
    focusedTaskId: getFocusedTaskId(),
    timelinePosition: getStoredDsmTimelinePosition(),
    physicalScrollTop: list?.scrollTop || 0,
    deckTop: dsmProjection?.deckTop || list?.getBoundingClientRect().top || 0,
    task: {
      open: item?.classList.contains("task-open") || false,
      ownedTop: itemRect?.top ?? null,
      subjectTop: rowRect?.top ?? null,
      widgetHeight: slotRect?.height ?? 0,
      widgetScrollTop: slot?.scrollTop || 0,
      widgetScrollHeight: slot?.scrollHeight || 0,
      widgetClientHeight: slot?.clientHeight || 0,
      timelineStart: projectedTask?.timelineStart ?? null,
      collapseStart: projectedTask?.collapseStart ?? null,
      travelStart: projectedTask?.travelStart ?? null,
      widgetScrollDistance: projectedTask?.widgetScrollDistance ?? null
    },
    pendingModelRebase: pendingDsmModelRebase ? { ...pendingDsmModelRebase } : null,
    details
  });
  if (dsmStructuralHistory.length > dsmStructuralHistoryLimit) {
    dsmStructuralHistory.splice(0, dsmStructuralHistory.length - dsmStructuralHistoryLimit);
  }
}

window.choreganizerDsmDebug = () => ({
  phase: dsmPhase,
  current: captureDsmFrame("debug", {
    position: getStoredDsmTimelinePosition(),
    physicalScrollTop: list?.scrollTop || 0,
    rootedTaskId: "",
    delta: 0
  }),
  history: dsmFrameHistory.slice(),
  structuralTransitions: dsmStructuralHistory.slice(),
  pendingModelRebase: pendingDsmModelRebase ? { ...pendingDsmModelRebase } : null
});

function rootFocusedOpenTaskMenuDuringLayoutSettle() {
  return false;
}

function setTaskWidgetFrameMaxHeight(slot, maxWidgetHeight) {
  const previousTop = slot.scrollTop;
  const state = syncTaskWidgetFrameHeightState(slot, maxWidgetHeight);
  suppressTaskWidgetFrameScrollSave = true;
  slot.style.setProperty("--task-menu-widget-frame-max-height", `${state.height}px`);
  const maxTop = Math.max(0, slot.scrollHeight - slot.clientHeight);
  slot.scrollTop = Math.max(0, Math.min(maxTop, previousTop));
  suppressTaskWidgetFrameScrollSave = false;
}

function syncTaskWidgetFrameHeightState(slot, maxWidgetHeight) {
  const key = getTaskWidgetFrameHeightKey(slot);
  const contentHeight = Math.max(0, slot.scrollHeight || slot.getBoundingClientRect().height || 0);
  let max = Math.max(0, Math.min(Math.floor(maxWidgetHeight), Math.ceil(contentHeight || maxWidgetHeight)));
  const min = Math.min(max, getTaskWidgetFrameMinHeight(slot));
  const height = max;
  const state = { height, min, max };
  slot.dataset.widgetFrameHeightKey = key;
  slot.dataset.widgetFrameHeight = String(height);
  slot.dataset.widgetFrameMaxHeight = String(max);
  slot.dataset.widgetFrameMinHeight = String(min);
  return state;
}

function getTaskWidgetFrameMinHeight(slot) {
  if (!(slot instanceof HTMLElement)) return 34;
  const kind = normalizeTaskWidgetFrameKind(getTaskWidgetFrameKind(slot));
  if (kind === "notes") return getNotesWidgetFrameMinHeight(slot);
  const minByKind = {
    datetime: 260,
    tag: 112,
    add: 62
  };
  return minByKind[kind] ?? 62;
}

function getNotesWidgetFrameMinHeight(slot) {
  const notesWidget = slot.querySelector(".task-notes-panel");
  if (!(notesWidget instanceof HTMLElement)) return 29;
  const styles = window.getComputedStyle(notesWidget);
  const lineHeight = Number.parseFloat(styles.getPropertyValue("--note-line-height")) ||
    Number.parseFloat(styles.lineHeight) ||
    17;
  const outerPad = Number.parseFloat(styles.getPropertyValue("--task-notes-outer-pad")) ||
    Number.parseFloat(styles.paddingTop) ||
    6;
  return Math.ceil(lineHeight + (outerPad * 2));
}

function normalizeTaskWidgetFrameKind(kind) {
  if (!kind) return "";
  if (kind === "tag" || kind === "datetime" || kind === "add") return kind;
  if (kind === "notes" || kind.startsWith("notes:")) return "notes";
  return kind;
}

function getTaskWidgetFrameHeightKey(slot) {
  const taskId = slot?.closest?.(".task-item")?.dataset.id || "";
  return getTaskWidgetFrameScrollKey(taskId, getTaskWidgetFrameKind(slot));
}

function getTaskWidgetFrameScrollKey(taskId, kind) {
  if (!taskId || !kind) return "";
  return `${taskId}::${kind}`;
}

function getTaskWidgetFrameKind(slot) {
  const member = slot?.closest?.(".task-tab-menu-member");
  if (member?.dataset.taskMenuKind) return member.dataset.taskMenuKind;
  const taskItem = slot?.closest?.(".task-item");
  const category = taskItem ? getTaskCategoryFromElement(taskItem) : null;
  const task = category && taskItem?.dataset.id ? findTask(category.tasks || [], taskItem.dataset.id) : null;
  return task ? getTaskActiveMenuKind(task) : "";
}

function saveTaskWidgetFrameScrollPosition(slot) {
  if (suppressTaskWidgetFrameScrollSave) return;
  if (!(slot instanceof HTMLElement)) return;
  const taskId = slot.closest(".task-item")?.dataset.id;
  const kind = getTaskWidgetFrameKind(slot);
  const key = getTaskWidgetFrameScrollKey(taskId, kind);
  if (!key) return;
  taskWidgetFrameScrollPositions.set(key, slot.scrollTop);
}

function saveVisibleTaskWidgetFrameScrollPositions() {
  list?.querySelectorAll(".task-item.task-open .task-tab-menu-member.task-menu-member-front .task-menu-widget-slot")
    .forEach(saveTaskWidgetFrameScrollPosition);
}

function restoreTaskWidgetFrameScrollPosition(slot, taskId, kind) {
  if (!(slot instanceof HTMLElement)) return;
  const key = getTaskWidgetFrameScrollKey(taskId, kind || getTaskWidgetFrameKind(slot));
  if (!key || !taskWidgetFrameScrollPositions.has(key)) return;
  scheduleTaskWidgetFrameBounds();
}

function createTaskListFrame() {
  const shell = document.createElement("li");
  shell.className = "task-list-frame";
  shell.setAttribute("role", "presentation");

  const spacer = document.createElement("div");
  spacer.className = "task-list-frame-spacer";
  spacer.setAttribute("aria-hidden", "true");

  const items = document.createElement("ul");
  items.className = "task-list-frame-items";
  items.setAttribute("role", "list");

  shell.append(spacer, items);
  return { shell, items };
}

function getRootTaskListElement() {
  return list.querySelector(":scope > .task-list-frame > .task-list-frame-items") || list;
}

function cancelScheduledMobileTaskCamera() {
  if (!mobileTaskCameraFrame) return;
  window.cancelAnimationFrame(mobileTaskCameraFrame);
  mobileTaskCameraFrame = null;
}

function resolveMobileIndentAlignmentTaskId(position = getStoredDsmTimelinePosition()) {
  if (isTaskMaximized()) return maximizedTaskView.taskId;
  const focusedTaskId = getFocusedTaskId();
  if (mobileIndentFocusPriorityTaskId && mobileIndentFocusPriorityTaskId !== focusedTaskId) {
    mobileIndentFocusPriorityTaskId = "";
  }
  if (focusedTaskId && isMobileTaskOnStage(focusedTaskId)) {
    mobileIndentFocusPriorityTaskId = focusedTaskId;
    return focusedTaskId;
  }
  if (mobileIndentFocusPriorityTaskId === focusedTaskId) {
    mobileIndentFocusPriorityTaskId = "";
  }
  if (dsmProjection?.categoryId === appState.activeCategoryId && dsmProjection.tasks.length) {
    return dsmProjection.tasks.find((task) => position <= task.travelStart + 0.01)?.id ||
      dsmProjection.tasks.at(-1)?.id || "";
  }
  if (mobileIndentAlignmentTaskId && list?.querySelector(`.task-item[data-id="${CSS.escape(mobileIndentAlignmentTaskId)}"]`)) {
    return mobileIndentAlignmentTaskId;
  }
  return list?.querySelector(".task-item:not(.archived)")?.dataset.id || "";
}

function isMobileTaskOnStage(taskId) {
  if (!isMobileCategoryRail() || !taskId || !list) return false;
  const item = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  const surface = item?.querySelector(":scope > .task-card-surface");
  if (!(surface instanceof HTMLElement)) return false;
  const stage = list.getBoundingClientRect();
  const rect = surface.getBoundingClientRect();
  return rect.bottom > stage.top + 0.5 && rect.top < stage.bottom - 0.5;
}

function updateMobileIndentHorizontalAlignment(position, behavior = "smooth") {
  if (!isMobileCategoryRail()) return false;
  const taskId = resolveMobileIndentAlignmentTaskId(position);
  if (!taskId || taskId === mobileIndentAlignmentTaskId) return false;
  mobileIndentAlignmentTaskId = taskId;
  alignMobileTaskCamera(taskId, behavior);
  return true;
}

function scheduleMobileTaskCamera(taskId = getFocusedTaskId(), behavior = "smooth", forceDesktopCleanup = false) {
  if (!isMobileCategoryRail() && !forceDesktopCleanup) return;
  cancelScheduledMobileTaskCamera();
  mobileTaskCameraFrame = window.requestAnimationFrame(() => {
    mobileTaskCameraFrame = null;
    alignMobileTaskCamera(resolveMobileIndentAlignmentTaskId() || taskId, behavior);
  });
}

function animateMobileTaskCameraHandoff(fromLeft, targetLeft) {
  cancelMobileTaskCameraHandoffAnimation();
  const delta = targetLeft - fromLeft;
  if (Math.abs(delta) < 0.75) return;

  const elements = getMobileTaskCameraGeometryElements();
  mobileTaskCameraHandoffAnimations = elements.map((element) => {
    const finalWidth = element.getBoundingClientRect().width;
    return animateMobileTaskCameraElement(
      element,
      delta,
      Math.max(0, finalWidth - delta),
      finalWidth
    );
  }).filter(Boolean);
}

function cancelMobileTaskCameraHandoffAnimation() {
  mobileTaskCameraHandoffAnimations.forEach((animation) => animation.cancel());
  mobileTaskCameraHandoffAnimations = [];
}

function alignMobileTaskCamera(taskId = getFocusedTaskId(), behavior = "smooth") {
  if (!list) return 0;

  if (isMobileCategoryRail()) {
    taskId = resolveMobileIndentAlignmentTaskId() || taskId;
    mobileIndentAlignmentTaskId = taskId;
  }

  cancelMobileTaskCameraHandoffAnimation();
  const cameraStartLeft = list.scrollLeft;
  const targetItem = taskId
    ? list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`)
    : null;
  const targetSurface = targetItem?.querySelector(":scope > .task-card-surface");
  const listRect = list.getBoundingClientRect();
  const targetLeft = targetSurface
    ? targetSurface.getBoundingClientRect().left - listRect.left + list.scrollLeft
    : 0;
  const geometryElements = getMobileTaskCameraGeometryElements();
  const previousRects = behavior === "smooth"
    ? geometryElements.map((element) => ({ element, rect: element.getBoundingClientRect() }))
    : [];
  geometryElements.forEach((element) => element.style.removeProperty("width"));
  if (!isMobileCategoryRail()) {
    mobileIndentAlignmentTaskId = "";
    mobileIndentFocusPriorityTaskId = "";
    list.scrollLeft = 0;
    setMobileCategoryTitlePull(0);
    return 0;
  }

  const sharedRight = targetLeft + list.clientWidth;

  geometryElements.forEach((element) => {
    const left = element.getBoundingClientRect().left - listRect.left + list.scrollLeft;
    element.style.width = `${Math.max(0, sharedRight - left)}px`;
  });
  list.scrollLeft = targetLeft;
  if (behavior === "smooth") {
    animateMobileTaskCameraGeometry(previousRects);
  }
  updateMobileCategoryTitlePullEligibility();
  return targetLeft;
}

function getMobileTaskCameraGeometryElements() {
  return [
    ...list.querySelectorAll(".task-item > .task-card-surface"),
    ...list.querySelectorAll(".subtask-form")
  ];
}

function animateMobileTaskCameraGeometry(previousRects) {
  mobileTaskCameraHandoffAnimations = previousRects.map(({ element, rect }) => {
    if (!element.isConnected) return null;
    const finalRect = element.getBoundingClientRect();
    return animateMobileTaskCameraElement(
      element,
      rect.left - finalRect.left,
      rect.width,
      finalRect.width
    );
  }).filter(Boolean);
}

function animateMobileTaskCameraElement(element, translateX, fromWidth, toWidth) {
  if (Math.abs(translateX) < 0.5 && Math.abs(fromWidth - toWidth) < 0.5) return null;
  return element.animate(
    [
      { transform: `translateX(${translateX}px)`, width: `${fromWidth}px` },
      { transform: "translateX(0)", width: `${toWidth}px` }
    ],
    {
      duration: 260,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)"
    }
  );
}

function handleMobileTaskPaneScroll() {
  if (suppressDsmPhysicalScroll) return;
  const scrollTop = list?.scrollTop || 0;
  mobileTaskDeckLastScrollTop = scrollTop;
}

function markMobileTaskDeckManualScroll() {
  if (!isMobileCategoryRail()) return;
  mobileTaskDeckManualScrollUntil = performance.now() + 240;
}

function handleMobileTaskDeckTouchStart(event) {
  if (!isMobileCategoryRail() || !list) return;
  cancelMobileDsmGlide();
  setMobileCategoryTitlePull(0);
  if (canIndexedWheelOwnGesture(event.target)) {
    mobileTaskDeckPullGesture = null;
    mobileDeckDeferredActivation = null;
    return;
  }
  const touch = event.touches?.[0];
  if (!touch) return;
  const widgetOrigin = event.target instanceof Element && Boolean(event.target.closest(".task-menu-widget-slot"));
  const widgetTaskItem = widgetOrigin ? event.target.closest(".task-item") : null;
  const widgetTask = widgetTaskItem
    ? dsmProjection?.tasks.find((entry) => entry.id === widgetTaskItem.dataset.id)
    : null;
  const widgetTaskId = widgetTask?.id || "";
  const deferredTarget = getMobileDeckDeferredActivationTarget(event.target);
  mobileDeckDeferredActivation = deferredTarget
    ? { target: deferredTarget, touchId: touch.identifier, scrolled: false, maxDistance: 0 }
    : null;
  if (mobileDeckDeferredActivation) event.preventDefault();
  mobileTaskDeckPullGesture = {
    id: touch.identifier,
    startX: touch.clientX,
    startY: touch.clientY,
    lastY: touch.clientY,
    lastAt: performance.now(),
    velocity: 0,
    widgetOrigin,
    dsmGesture: {
      id: ++mobileDsmGestureSequence,
      widgetTaskId,
      widgetTimelinePositionAtStart: getStoredDsmTimelinePosition()
    },
    horizontal: false,
    decided: false,
    tabSnapped: false,
    elasticEdge: "",
    elasticStartY: touch.clientY
  };
}

function handleMobileTaskDeckTouchMove(event) {
  const gesture = mobileTaskDeckPullGesture;
  if (!gesture || !isMobileCategoryRail() || !list) {
    setMobileCategoryTitlePull(0);
    return;
  }
  const touch = [...event.touches].find((item) => item.identifier === gesture.id);
  if (!touch) return;

  const totalY = touch.clientY - gesture.startY;
  const totalX = touch.clientX - gesture.startX;
  const gestureDistance = Math.hypot(totalX, totalY);
  if (mobileDeckDeferredActivation) {
    mobileDeckDeferredActivation.maxDistance = Math.max(
      mobileDeckDeferredActivation.maxDistance || 0,
      gestureDistance
    );
    if (mobileDeckDeferredActivation.maxDistance >= mobileTapGestureThreshold) {
      mobileDeckDeferredActivation.scrolled = true;
    }
  }
  const stepY = touch.clientY - gesture.lastY;
  const now = performance.now();
  const elapsed = Math.max(1, now - gesture.lastAt);
  const tickVelocity = -stepY / elapsed;
  gesture.velocity += (tickVelocity - gesture.velocity) * dsmMobileGlide.velocitySmoothing;
  gesture.lastY = touch.clientY;
  gesture.lastAt = now;
  if (!gesture.decided) {
    const absoluteTotalX = Math.abs(totalX);
    if (Math.max(absoluteTotalX, Math.abs(totalY)) < mobileTapGestureThreshold) return;
    gesture.horizontal = absoluteTotalX > Math.abs(totalY);
    gesture.decided = true;
  }
  if (mobileDeckDeferredActivation && gesture.decided) mobileDeckDeferredActivation.scrolled = true;
  if (gesture.horizontal || Math.abs(stepY) < 0.5) return;

  markMobileTaskDeckManualScroll();
  if (applyDsmTimelineDelta(-stepY, { source: "touch", gesture: gesture.dsmGesture })) {
    event.preventDefault();
    return;
  }

  const maxScrollTop = Math.max(0, list.scrollHeight - list.clientHeight);
  const blockedAtTop = list.scrollTop <= 1 && stepY > 0;
  const blockedAtBottom = list.scrollTop >= maxScrollTop - 1 && stepY < 0;
  const shortDeck = maxScrollTop <= 1;
  if (blockedAtTop || blockedAtBottom || shortDeck) {
    const edge = shortDeck ? "short" : blockedAtTop ? "top" : "bottom";
    if (gesture.elasticEdge !== edge) {
      gesture.elasticEdge = edge;
      gesture.elasticStartY = touch.clientY;
    }
    const edgeDistance = touch.clientY - gesture.elasticStartY;
    const elastic = Math.max(-18, Math.min(18, edgeDistance * 0.18));
    setMobileTaskDeckEdgeElastic(elastic);
    event.preventDefault();
  } else {
    gesture.elasticEdge = "";
    gesture.elasticStartY = touch.clientY;
    setMobileTaskDeckEdgeElastic(0);
  }
}

function handleMobileTaskDeckTouchEnd(event) {
  const gesture = mobileTaskDeckPullGesture;
  const deferred = mobileDeckDeferredActivation;
  const endedTouch = gesture
    ? [...(event?.changedTouches || [])].find((item) => item.identifier === gesture.id)
    : null;
  const releaseDistance = gesture && endedTouch
    ? Math.hypot(endedTouch.clientX - gesture.startX, endedTouch.clientY - gesture.startY)
    : 0;
  const wasTap = Boolean(
    deferred &&
    !deferred.scrolled &&
    Math.max(deferred.maxDistance || 0, releaseDistance) < mobileTapGestureThreshold
  );
  mobileTaskDeckPullGesture = null;
  mobileDeckDeferredActivation = null;
  setMobileTaskDeckEdgeElastic(0);
  if (event?.type === "touchend" && wasTap && deferred.target?.isConnected) {
    activateDeferredMobileDeckTarget(deferred.target, endedTouch);
  }
  if (event?.type === "touchend" && gesture?.decided && !gesture.horizontal) {
    startMobileDsmGlide(gesture.velocity, gesture.dsmGesture);
  }
}

function cancelMobileDsmGlide() {
  mobileDsmGlideToken += 1;
  if (mobileDsmGlideFrame !== null) {
    window.cancelAnimationFrame(mobileDsmGlideFrame);
    mobileDsmGlideFrame = null;
  }
}

function startMobileDsmGlide(rawVelocity, gesture) {
  const direction = Math.sign(rawVelocity);
  const speed = Math.min(dsmMobileGlide.maximumLaunchVelocity, Math.abs(rawVelocity));
  if (!direction || speed < dsmMobileGlide.minimumLaunchVelocity) return;
  cancelMobileDsmGlide();
  const token = mobileDsmGlideToken;
  const startedAt = performance.now();
  let lastAt = startedAt;
  let velocity = direction * speed;
  const step = (now) => {
    if (token !== mobileDsmGlideToken) return;
    const elapsed = Math.min(32, Math.max(1, now - lastAt));
    lastAt = now;
    const requestedDelta = velocity * elapsed * dsmMobileGlide.distanceMultiplier;
    const boundedDelta = boundMobileWidgetGlideDelta(requestedDelta, gesture);
    if (Math.abs(boundedDelta.delta) < 0.01) {
      mobileDsmGlideFrame = null;
      return;
    }
    const moved = applyDsmTimelineDelta(
      boundedDelta.delta,
      { source: "touch-glide", gesture }
    );
    velocity *= Math.pow(dsmMobileGlide.frictionPerFrame, elapsed / (1000 / 60));
    if (
      moved && !boundedDelta.stopAfter &&
      Math.abs(velocity) >= dsmMobileGlide.stopVelocity &&
      now - startedAt < dsmMobileGlide.maximumDurationMs
    ) {
      mobileDsmGlideFrame = window.requestAnimationFrame(step);
    } else {
      mobileDsmGlideFrame = null;
    }
  };
  mobileDsmGlideFrame = window.requestAnimationFrame(step);
}

function boundMobileWidgetGlideDelta(delta, gesture) {
  if (!isMobileCategoryRail() || !gesture?.widgetTaskId || !dsmProjection) {
    return { delta, stopAfter: false };
  }
  const task = dsmProjection.tasks.find((entry) => entry.id === gesture.widgetTaskId);
  if (!task) return { delta, stopAfter: false };
  const startPosition = Number(gesture.widgetTimelinePositionAtStart);
  const glideOwnsWidgetBoundary = delta > 0
    ? startPosition < task.collapseStart - 0.01
    : startPosition > task.timelineStart + 0.01;
  if (!glideOwnsWidgetBoundary || task.widgetScrollDistance <= 0) {
    return { delta, stopAfter: false };
  }
  const position = getStoredDsmTimelinePosition();
  const crossedOwnedBoundary = delta > 0
    ? position > task.collapseStart + 0.01
    : position < task.timelineStart - 0.01;
  if (crossedOwnedBoundary) {
    return { delta: 0, stopAfter: true };
  }
  const remaining = delta > 0
    ? Math.max(0, task.collapseStart - position)
    : Math.max(0, position - task.timelineStart);
  if (remaining <= 0.01) return { delta: 0, stopAfter: true };
  const magnitude = Math.min(Math.abs(delta), remaining);
  return {
    delta: Math.sign(delta) * magnitude,
    stopAfter: magnitude >= remaining - 0.01
  };
}

function getMobileDeckDeferredActivationTarget(target) {
  if (!isMobileCategoryRail() || !(target instanceof Element)) return null;
  const contentLink = target.closest("a.content-inline-link");
  if (contentLink) return contentLink;
  const staticDateTimePicker = target.closest(".date-time-picker.task-menu-widget-static");
  if (staticDateTimePicker) return target;
  if (target.closest(".indexed-wheel-selector, .indexed-wheel-trigger, .task-menu-widget-slot, .app-context-menu")) return null;
  if (target.closest(".task-title.title-editing")) return null;
  return target.closest(
    ".subtask-form input, .subtask-form button, .task-subject-row button, .task-subject-row input, .task-subject-row .task-title, .task-subject-row"
  );
}

function activateDeferredMobileDeckTarget(target, point = null) {
  const clickOptions = Number.isFinite(point?.clientX) && Number.isFinite(point?.clientY)
    ? { bubbles: true, cancelable: true, clientX: point.clientX, clientY: point.clientY }
    : null;
  const staticDateTimePicker = target.closest?.(".date-time-picker.task-menu-widget-static");
  if (staticDateTimePicker && activateMobileStaticDateTimePickerTarget(staticDateTimePicker, target, clickOptions)) {
    return;
  }
  if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
    focusWithoutScrolling(target);
    if (clickOptions) target.dispatchEvent(new MouseEvent("click", clickOptions));
    else target.click();
    return;
  }
  if (clickOptions) target.dispatchEvent(new MouseEvent("click", clickOptions));
  else target.click?.();
}

function activateMobileStaticDateTimePickerTarget(picker, target, clickOptions = null) {
  if (!isMobileCategoryRail() || !(picker instanceof Element) || !(target instanceof Element)) return false;
  const taskItem = picker.closest(".task-item");
  const header = taskItem?.querySelector(":scope > .task-card-surface .task-menu-tabs .due-date-pill[data-pill-kind='datetime']");
  if (!taskItem || !header || !activateTaskMenuHeader(header, taskItem)) return false;

  const indexedWheel = target.closest(".indexed-wheel-trigger");
  if (indexedWheel) {
    focusWithoutScrolling(indexedWheel);
    return true;
  }

  const directControl = target.closest("input[type='checkbox'], .date-time-calendar-tap-toggle");
  if (directControl && picker.contains(directControl)) {
    if (clickOptions) directControl.dispatchEvent(new MouseEvent("click", clickOptions));
    else directControl.click();
  }
  return true;
}

function canIndexedWheelOwnGesture(target) {
  if (!(target instanceof Element)) return false;
  const trigger = target.closest(".indexed-wheel-trigger");
  const overlay = target.closest(".indexed-wheel-selector");
  const selector = trigger?.indexedWheelSelector ||
    (overlay && IndexedWheelSelector.activeInstance?.overlay === overlay ? IndexedWheelSelector.activeInstance : null);
  return Boolean(selector?.isManipulationEnabled());
}

function setMobileTaskDeckEdgeElastic(value) {
  if (!list) return;
  const nextValue = Math.abs(value) < 0.5 ? 0 : value;
  list.style.setProperty("--mobile-deck-edge-elastic", `${nextValue}px`);
}

function setMobileCategoryTitlePull(value, maximum = mobilePullHeader?.offsetHeight || 0) {
  if (!isMobileCategoryRail()) {
    mobileCategoryTitlePull = 0;
    workspaceMain?.style.setProperty("--mobile-pull-header-height", "0px");
    workspaceMain?.style.setProperty("--mobile-category-title-pull", "0px");
    return;
  }

  workspaceMain?.style.setProperty("--mobile-pull-header-height", `${maximum}px`);
  mobileCategoryTitlePull = 0;
  workspaceMain?.style.setProperty("--mobile-category-title-pull", "0px");
  scheduleTaskWidgetFrameBounds();
}

function updateMobileCategoryTitlePullEligibility() {
  if (!list || !mobilePullHeader || !isMobileCategoryRail()) {
    setMobileCategoryTitlePull(0);
    return;
  }
  const titleHeight = mobilePullHeader.offsetHeight;
  workspaceMain.style.setProperty("--mobile-pull-header-height", `${titleHeight}px`);
  mobileTaskDeckLastScrollTop = list.scrollTop;
}

function normalizeArchivedOnlyCategoryFocus(category) {
  if (isReservedCategoryActive()) return;
  const categoryTasks = category?.tasks || [];
  if (!categoryTasks.length || categoryTasks.some((task) => !task.archived)) return;

  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  if (!["task", "subtaskInput"].includes(focusedElement.type)) return;

  appState.focusedElement = { type: "taskInput", taskId: category.id };
  saveViewState();
}

function centerInitialTaskDeckFocus() {
  if (!shouldCenterInitialTaskDeckFocus || isReservedCategoryActive()) return;

  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  if (!["task", "subtaskInput"].includes(focusedElement.type) || !focusedElement.taskId) {
    shouldCenterInitialTaskDeckFocus = false;
    return;
  }

  shouldCenterInitialTaskDeckFocus = false;
}

function deleteActiveCategory() {
  if (isReservedCategoryActive()) return;

  const category = getActiveCategory();
  if (!category) return;

  const taskTotal = countTasks(category.tasks);
  if (taskTotal > 0) {
    const confirmed = window.confirm(
      `Delete "${category.name}" and all ${taskTotal} ${taskTotal === 1 ? "task" : "tasks"} in it?`
    );
    if (!confirmed) return;
  }

  markCategoryDeleted(category);
  delete appState.taskDrafts?.[category.id];
  appState.categories = appState.categories.filter((item) => item.id !== category.id);
  if (appState.categories.length === 0) {
    const fallback = {
      id: createId(),
      name: "Today",
      color: "#42c8bd",
      icon: "letter",
      updatedAt: Date.now(),
      localTags: [],
      autoArchiveCompleted: false,
      newTaskPosition: "beginning",
      titlePullEnabled: true,
      sorting: normalizeCategorySorting(),
      tasks: []
    };
    appState.categories.push(fallback);
  }
  appState.activeCategoryId = appState.categories[0].id;
  resetTaskDeckCamera();
  saveAndRender();
}

function renderCalendarMonth(container = list) {
  const selectedDateValue = normalizeDateValue(appState.calendarDate);
  appState.calendarDate = selectedDateValue;
  const selectedDate = parseLocalDate(selectedDateValue);
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const firstOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leadingDays = firstOfMonth.getDay();
  const neededCells = leadingDays + daysInMonth;
  const totalCells = Math.max(35, Math.ceil(neededCells / 7) * 7);
  const startDate = new Date(year, month, 1 - leadingDays);
  const todayValue = getTodayDateValue();
  const selectedTasks = getCalendarDayTasks(selectedDateValue);

  const item = document.createElement("li");
  item.className = "calendar-month";

  const heading = createCalendarDateHeading(selectedDateValue);

  const weekHeader = document.createElement("div");
  weekHeader.className = "calendar-week-header";
  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((dayName) => {
    const label = document.createElement("span");
    label.textContent = dayName;
    weekHeader.append(label);
  });

  const grid = document.createElement("div");
  grid.className = "calendar-grid";
  grid.style.setProperty("--calendar-row-count", String(totalCells / 7));

  for (let index = 0; index < totalCells; index += 1) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + index);
    const dateValue = formatDateValueFromDate(date);
    const isCurrentMonth = date.getMonth() === month;
    const day = document.createElement("button");
    day.className = `calendar-day${isCurrentMonth ? " current-month" : " rollover-month"}${dateValue === todayValue ? " today" : ""}${dateValue === selectedDateValue ? " selected" : ""}`;
    day.type = "button";
    day.dataset.date = dateValue;
    day.setAttribute(
      "aria-label",
      new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(date)
    );
    day.textContent = String(date.getDate());
    day.addEventListener("click", () => {
      appState.calendarDate = dateValue;
      saveViewAndRender();
    });
    grid.append(day);
  }

  const dayPanel = document.createElement("section");
  dayPanel.className = "calendar-day-panel";
  const dayPanelTitle = document.createElement("h3");
  dayPanelTitle.textContent = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric"
  }).format(selectedDate);
  const dayTaskList = document.createElement("ul");
  dayTaskList.className = "calendar-day-task-list";
  if (selectedTasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "calendar-day-empty";
    empty.textContent = "No due tasks";
    dayTaskList.append(empty);
  } else {
    selectedTasks.forEach((task) => {
      dayTaskList.append(createTaskElement(task, task.sourceCategory));
    });
  }
  dayPanel.append(dayPanelTitle, dayTaskList);

  item.append(heading, weekHeader, grid, dayPanel);
  container.append(item);
}

function createCalendarDateHeading(dateValue) {
  const parsedDate = parseDateValue(dateValue);
  const heading = document.createElement("div");
  heading.className = "calendar-date-heading date-time-display-row";

  const monthInput = createDateSegmentInput("month", monthNames[parsedDate.month - 1], 12);
  const dayInput = createDateSegmentInput("day", parsedDate.day, 31);
  const yearInput = createDateSegmentInput("year", parsedDate.year, 99, 2);
  yearInput.value = toTwoDigits(parsedDate.year % 100);
  const dateTimeDivider = document.createElement("span");
  dateTimeDivider.className = "date-time-divider";
  dateTimeDivider.textContent = "--";
  const time = document.createElement("span");
  time.className = "calendar-heading-time";
  time.textContent = dateValue === getTodayDateValue()
    ? formatDueTime(formatTimeValueFromDate(new Date()))
    : "--:--";

  heading.append(monthInput, dayInput, yearInput, dateTimeDivider, time);

  const updateCalendarDate = (options = {}) => {
    const year = normalizeYear(yearInput.value);
    const month = parseMonthName(monthInput.value);
    const day = clampDay(year, month, Number(dayInput.value) || 1);
    appState.calendarDate = `${year}-${toTwoDigits(month)}-${toTwoDigits(day)}`;
    saveViewState();
    if (options.render !== false) saveViewAndRender();
  };

  [dayInput, monthInput, yearInput].forEach((input) => {
    input.addEventListener("input", () => updateCalendarDate({ render: false }));

    input.addEventListener("change", () => updateCalendarDate());

    input.addEventListener("wheel", (event) => {
      event.preventDefault();
      const direction = event.deltaY < 0 ? 1 : -1;
      stepDateSegment(input, direction);
      updateCalendarDate();
    }, { passive: false });

    attachPickerSpinner(input, (direction) => {
      stepDateSegment(input, direction);
      updateCalendarDate();
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        updateCalendarDate();
      }
    });
  });

  return heading;
}

function getCalendarDayTasks(dateValue = normalizeDateValue(appState.calendarDate)) {
  return getDueTasks().filter((task) => task.dueDate === dateValue);
}

function renderDueGroups(tasks, fallbackCategory, container = list) {
  getDueTaskGroups(tasks).forEach((group) => {
    if (group.tasks.length === 0) return;

    const heading = document.createElement("li");
    heading.className = "due-group-heading";
    heading.textContent = group.label;
    container.append(heading);
    group.tasks.forEach((task) => {
      container.append(createTaskElement(task, task.sourceCategory || fallbackCategory));
    });
  });
}

function renderTaskStack(container, tasks, category, depth = 0, parentTaskId = "") {
  const orderedTasks = getOrderedTasks(tasks, category);
  orderedTasks.filter((task) => !task.archived).forEach((task) => {
    container.append(createTaskElement(task, category, depth, parentTaskId));
  });
  const archivedTasks = orderedTasks.filter((task) => task.archived);
  if (!archivedTasks.length) return;

  container.append(createArchiveBar(category, parentTaskId, archivedTasks.length));
  if (!isArchiveOpen(category, parentTaskId)) return;
  archivedTasks.forEach((task) => {
    container.append(createTaskElement(task, category, depth, parentTaskId));
  });
}

function createArchiveBar(category, parentTaskId, count) {
  const bar = document.createElement("li");
  bar.className = "archive-bar";
  bar.dataset.categoryId = category.id;
  bar.dataset.parentId = parentTaskId;
  bar.dataset.archiveId = createArchiveFocusId(category.id, parentTaskId);
  bar.dataset.open = String(isArchiveOpen(category, parentTaskId));
  bar.tabIndex = -1;
  bar.setAttribute("role", "button");
  bar.setAttribute("aria-expanded", bar.dataset.open);
  bar.setAttribute("aria-label", `${bar.dataset.open === "true" ? "Hide" : "Show"} ${count} archived ${count === 1 ? "task" : "tasks"}`);
  return bar;
}

function createArchiveFocusId(categoryId, parentTaskId = "") {
  return `${categoryId}:${parentTaskId || "root"}`;
}

function getArchiveOwner(category, parentTaskId = "") {
  return parentTaskId ? findTask(category?.tasks || [], parentTaskId) : category;
}

function isArchiveOpen(category, parentTaskId = "") {
  return Boolean(getArchiveOwner(category, parentTaskId)?.archiveOpen);
}

function toggleArchive(categoryId, parentTaskId = "") {
  const category = appState.categories.find((item) => item.id === categoryId);
  const owner = getArchiveOwner(category, parentTaskId);
  if (!category || !owner) return false;

  owner.archiveOpen = !owner.archiveOpen;
  saveViewAndRender();
  requestAnimationFrame(() => {
    const bar = list.querySelector(`.archive-bar[data-archive-id="${CSS.escape(createArchiveFocusId(categoryId, parentTaskId))}"]`);
    if (bar) createArchiveArrowNavigableElement(bar).focus();
  });
  return true;
}

function archiveCompletedTasks() {
  if (isReservedCategoryActive()) return false;
  const category = getActiveCategory();
  const taskIdsToArchive = new Set(
    flattenTasks(category?.tasks || [])
      .filter((task) => task.completed && !task.archived)
      .map((task) => task.id)
  );
  const focusHandoff = prepareArchiveBucketFocusHandoff(taskIdsToArchive, false);
  let archivedCount = 0;
  flattenTasks(category?.tasks || []).forEach((task) => {
    if (!task.completed || task.archived) return;
    task.archived = true;
    task.archiveOpen = false;
    touchTask(task);
    archivedCount += 1;
  });
  if (!archivedCount) return false;

  queueArchiveFocusHandoff(focusHandoff);
  saveAndRender();
  return true;
}

function prepareArchiveBucketFocusHandoff(taskIdsLeavingBucket, sourceArchived) {
  const focusedTaskId = getFocusedTaskId();
  if (!focusedTaskId || !taskIdsLeavingBucket.has(focusedTaskId)) return null;

  const focusedItem = list.querySelector(`.task-item[data-id="${CSS.escape(focusedTaskId)}"]`);
  if (!focusedItem || focusedItem.classList.contains("archived") !== sourceArchived) return null;

  const bucketItems = [...focusedItem.parentElement.children].filter(
    (item) =>
      item.matches?.(".task-item") &&
      item.classList.contains("archived") === sourceArchived
  );
  const focusedIndex = bucketItems.indexOf(focusedItem);
  if (focusedIndex < 0) return null;

  const toTarget = (item) => ({
    taskId: item.dataset.id,
    categoryId: item.dataset.categoryId
  });
  return {
    sourceArchived,
    archiveId: sourceArchived
      ? createArchiveFocusId(focusedItem.dataset.categoryId, focusedItem.dataset.parentId || "")
      : "",
    after: bucketItems
      .slice(focusedIndex + 1)
      .filter((item) => !taskIdsLeavingBucket.has(item.dataset.id))
      .map(toTarget),
    before: bucketItems
      .slice(0, focusedIndex)
      .reverse()
      .filter((item) => !taskIdsLeavingBucket.has(item.dataset.id))
      .map(toTarget)
  };
}

function queueArchiveFocusHandoff(focusHandoff) {
  if (focusHandoff) pendingArchiveFocusHandoff = focusHandoff;
}

function restorePendingArchiveFocusHandoff() {
  if (!pendingArchiveFocusHandoff) return;
  const focusHandoff = pendingArchiveFocusHandoff;
  pendingArchiveFocusHandoff = null;
  const bucketSelector = focusHandoff.sourceArchived
    ? ".task-item.archived"
    : ".task-item:not(.archived)";
  const targetItem = [...focusHandoff.after, ...focusHandoff.before]
    .map(({ taskId, categoryId }) =>
      list.querySelector(
        `${bucketSelector}[data-id="${CSS.escape(taskId)}"][data-category-id="${CSS.escape(categoryId)}"]`
      )
    )
    .find((item) => item?.offsetParent !== null);
  const archiveBar = !targetItem && focusHandoff.sourceArchived
    ? list.querySelector(`.archive-bar[data-archive-id="${CSS.escape(focusHandoff.archiveId)}"]`)
    : null;

  if (targetItem) {
    appState.focusedElement = { type: "task", taskId: targetItem.dataset.id };
    rememberFocusedTaskForCategory(targetItem.dataset.categoryId, targetItem.dataset.id);
  } else if (archiveBar) {
    appState.focusedElement = { type: "archive", taskId: archiveBar.dataset.archiveId };
  } else {
    appState.focusedElement = { type: "taskInput", taskId: appState.activeCategoryId || "" };
  }
  saveViewState();
  updateFocusedTaskVisuals();

  requestAnimationFrame(() => {
    if (targetItem) {
      createTaskArrowNavigableElement(targetItem).focus();
      return;
    }
    if (archiveBar) {
      createArchiveArrowNavigableElement(archiveBar).focus();
      return;
    }
    focusTaskInput();
  });
}

function getOrderedTasks(tasks, category = getActiveCategory()) {
  const sorting = normalizeCategorySorting(category?.sorting);
  return tasks
    .map((task, index) => ({ task, index }))
    .sort((firstEntry, secondEntry) => {
      const pinnedOrder = compareTaskDisplayOrder(firstEntry.task, secondEntry.task);
      if (pinnedOrder !== 0) return pinnedOrder;
      const sortedOrder = compareTasksForCategorySort(firstEntry.task, secondEntry.task, sorting);
      return sortedOrder !== 0 ? sortedOrder : firstEntry.index - secondEntry.index;
    })
    .map((entry) => entry.task);
}

function compareTaskDisplayOrder(first, second) {
  if (Boolean(first.pinned) !== Boolean(second.pinned)) {
    return first.pinned ? -1 : 1;
  }

  return 0;
}

function compareTasksForCategorySort(first, second, sorting) {
  if (sorting.mode === "alphabetical") {
    const comparison = String(first.title || "").localeCompare(String(second.title || ""), undefined, {
      sensitivity: "base",
      numeric: true
    });
    return sorting.alphabeticalDirection === "descending" ? -comparison : comparison;
  }

  if (sorting.mode === "datetime") {
    const firstValue = getTaskSortDateTimeValue(first);
    const secondValue = getTaskSortDateTimeValue(second);
    if (firstValue === null && secondValue === null) return 0;
    if (firstValue === null) return 1;
    if (secondValue === null) return -1;
    const comparison = firstValue - secondValue;
    return sorting.datetimeDirection === "descending" ? -comparison : comparison;
  }

  return 0;
}

function getTaskSortDateTimeValue(task) {
  if (!isDateValue(task?.dueDate)) return null;
  const time = /^\d{2}:\d{2}$/u.test(task.dueTime || "") ? task.dueTime : "00:00";
  const value = new Date(`${task.dueDate}T${time}:00`).getTime();
  return Number.isFinite(value) ? value : null;
}

function closeGlobalMenu() {
  if (!globalMenu || !globalMenuToggle) return;
  closeGlobalSubContextMenus();
  globalMenu.hidden = true;
  [globalMenuToggle, mobileGlobalMenuToggle].forEach((toggle) => {
    toggle?.setAttribute("aria-expanded", "false");
  });
  activeGlobalContextMenu = null;
}

function toggleGlobalSubContextMenu(parentButton) {
  const isOpen = activeGlobalContextMenu?.submenus?.some((submenu) => submenu.parentButton === parentButton);
  if (isOpen) closeGlobalSubContextMenuBranch(parentButton);
  else openGlobalSubContextMenu(parentButton);
}

function openGlobalSubContextMenu(parentButton) {
  if (!globalMenu || globalMenu.hidden || !isGlobalContextMenuFamilyTarget(parentButton)) return;
  const submenuId = parentButton.dataset.globalContextSubmenu;
  if (!submenuId) return;
  const existing = activeGlobalContextMenu?.submenus?.find((submenu) => submenu.parentButton === parentButton);
  if (existing) return;

  closeGlobalSubContextMenus(parentButton);
  const submenu = document.createElement("div");
  submenu.className = "app-context-menu task-context-menu global-subcontext-menu";
  submenu.setAttribute("role", "menu");
  submenu.dataset.globalSubcontext = submenuId;
  submenu.innerHTML = createGlobalSubContextMenuHtml(submenuId);
  submenu.addEventListener("click", handleGlobalSubContextMenuClick);
  submenu.addEventListener("pointerdown", (event) => {
    if (isMobileCategoryRail() && event.target.closest("button")) event.preventDefault();
  });
  submenu.addEventListener("pointerover", (event) => {
    if (isMobileCategoryRail() || event.pointerType === "touch") return;
    const trigger = event.target.closest("[data-global-context-submenu]");
    if (trigger) openGlobalSubContextMenu(trigger);
    else if (event.target.closest("[data-global-context-action]")) closeGlobalSubContextMenus(submenu);
  });
  submenu.addEventListener("focusin", (event) => {
    const trigger = event.target.closest("[data-global-context-submenu]");
    if (trigger) openGlobalSubContextMenu(trigger);
  });
  document.body.append(submenu);
  parentButton.setAttribute("aria-expanded", "true");
  if (!activeGlobalContextMenu) {
    activeGlobalContextMenu = {
      menu: globalMenu,
      trigger: isMobileCategoryRail() ? mobileGlobalMenuToggle : globalMenuToggle,
      submenus: []
    };
  }
  activeGlobalContextMenu.submenus = [
    ...(activeGlobalContextMenu.submenus || []).filter((entry) => entry.menu?.isConnected),
    { menu: submenu, parentButton }
  ];
  positionGlobalSubContextMenu(submenu, parentButton);
}

function createGlobalSubContextMenuHtml(submenuId) {
  if (submenuId === "settings") {
    const time24 = Boolean(appState.use24HourTime);
    const wrap = Boolean(appState.wrapTaskTitles);
    const respectNesting = appState.respectNestingBoundaries !== false;
    return `
      <button type="button" role="menuitem" data-global-context-action="report-bug">
        ${iconSvg("bug")}<span>Report bug</span>
      </button>
      ${createContextMenuWidgetItemHtml({
        action: "toggle-time-format",
        icon: iconSvg("clock"),
        label: "Time format",
        role: "menuitemcheckbox",
        widget: createContextMenuSegmentToggleHtml({
          name: "time-format",
          value: time24 ? "24" : "12",
          options: [{ value: "12", label: "12" }, { value: "24", label: "24" }]
        })
      })}
      ${createContextMenuWidgetItemHtml({
        action: "toggle-text-wrap",
        icon: iconSvg("open-book"),
        label: "Text",
        role: "menuitemcheckbox",
        widget: createContextMenuSegmentToggleHtml({
          name: "text-wrap",
          value: wrap ? "wrap" : "clip",
          options: [{ value: "clip", label: "clip" }, { value: "wrap", label: "wrap" }]
        })
      })}
      ${createContextMenuWidgetItemHtml({
        action: "toggle-nesting-boundary",
        icon: iconSvg("chevron-right"),
        label: "Navigation",
        role: "menuitemcheckbox",
        widget: createContextMenuSegmentToggleHtml({
          name: "nesting",
          value: respectNesting ? "tier" : "all",
          options: [{ value: "all", label: "all" }, { value: "tier", label: "tier" }]
        })
      })}
      <button type="button" role="menuitem" data-global-context-action="open-hotkeys">
        ${iconSvg("flame")}<span>Hotkeys</span>
      </button>
      <button type="button" role="menuitem" class="has-subcontext" aria-haspopup="menu" aria-expanded="false" data-global-context-submenu="debug-elements">
        ${iconSvg("bug")}<span>Debug elements</span><span class="subcontext-arrow" aria-hidden="true">â€º</span>
      </button>
      <button type="button" role="menuitem" data-global-context-action="save-snapshot">
        ${iconSvg("copy")}<span>Save snapshot</span>
      </button>
      <button type="button" role="menuitem" data-global-context-action="restore-snapshot">
        ${iconSvg("reset")}<span>Restore snapshot</span>
      </button>
    `;
  }
  if (submenuId === "debug-elements") {
    appState.debugElements = normalizeDebugElements(appState.debugElements);
    return debugElementOptions.map((option) => {
      const checked = isDebugElementEnabled(option.id);
      return `
        <button type="button" role="menuitemcheckbox" aria-checked="${checked}" data-global-context-action="toggle-debug-element" data-debug-element-id="${option.id}">
          <span class="task-context-text-icon" aria-hidden="true">${checked ? "✓" : ""}</span><span>${option.label}</span>
        </button>
      `;
    }).join("");
  }
  return "";
}

function createContextMenuWidgetItemHtml({ action, icon, label, widget, role = "menuitem" }) {
  return `
    <button type="button" role="${role}" class="context-menu-widget-item" data-global-context-action="${action}">
      ${icon || '<span class="task-context-text-icon" aria-hidden="true"></span>'}
      <span class="context-menu-item-label">${label}</span>
      <span class="context-menu-widget-slot">${widget || ""}</span>
    </button>
  `;
}

function createContextMenuSegmentToggleHtml({ name, value, options }) {
  const segments = (options || []).map((option) => `
    <span class="context-menu-segment-option${String(option.value) === String(value) ? " active" : ""}" data-context-menu-widget-option="${option.value}">
      ${option.label}
    </span>
  `).join("");
  return `
    <span class="context-menu-segment-toggle" data-context-menu-widget="segment-toggle" data-context-menu-widget-name="${name}" data-context-menu-widget-value="${value}">
      ${segments}
    </span>
  `;
}

function handleGlobalSubContextMenuClick(event) {
  const submenuTrigger = event.target.closest("[data-global-context-submenu]");
  if (submenuTrigger) {
    event.preventDefault();
    event.stopPropagation();
    toggleGlobalSubContextMenu(submenuTrigger);
    return;
  }

  const button = event.target.closest("[data-global-context-action]");
  if (!button || button.disabled) return;
  event.preventDefault();
  event.stopPropagation();
  const action = button.dataset.globalContextAction;
  if (action === "open-local-emulator") {
    getLocalEmulatorUrl().then((url) => {
      if (url) window.open(url, "_blank", "noopener,noreferrer");
    });
  } else if (action === "sign-in") {
    signInButton?.click();
    closeGlobalMenu();
  } else if (action === "sign-out") {
    signOutButton?.click();
    closeGlobalMenu();
  } else if (action === "toggle-time-format") {
    appState.use24HourTime = !appState.use24HourTime;
    saveViewAndRender();
    refreshGlobalSubContextMenuContaining(button);
  } else if (action === "toggle-text-wrap") {
    appState.wrapTaskTitles = !appState.wrapTaskTitles;
    saveViewAndRender();
    refreshGlobalSubContextMenuContaining(button);
  } else if (action === "toggle-nesting-boundary") {
    appState.respectNestingBoundaries = appState.respectNestingBoundaries === false;
    saveViewAndRender();
    refreshGlobalSubContextMenuContaining(button);
  } else if (action === "ui-scale-down" || action === "ui-scale-up" || action === "ui-scale-reset") {
    const currentPercent = Math.round(normalizeUiScale(appState.uiScale) * 100);
    const nextPercent = action === "ui-scale-reset"
      ? 100
      : currentPercent + (action === "ui-scale-up" ? 5 : -5);
    appState.uiScale = normalizeUiScale(nextPercent / 100);
    saveViewAndRender();
    refreshGlobalSubContextMenuContaining(button);
  } else if (action === "save-snapshot") {
    exportLocalSnapshot();
    closeGlobalMenu();
  } else if (action === "restore-snapshot") {
    snapshotFileInput?.click();
    closeGlobalMenu();
  } else if (action === "open-hotkeys") {
    closeGlobalMenu();
    openHotkeysWindow();
  } else if (action === "toggle-debug-mode") {
    appState.uiDebug = !appState.uiDebug;
    saveViewAndRender();
    refreshGlobalSubContextMenuContaining(button);
  } else if (action === "report-bug") {
    closeGlobalMenu();
    openBugReportDialog();
  } else if (action === "toggle-debug-element") {
    const id = button.dataset.debugElementId;
    if (id) {
      appState.debugElements = normalizeDebugElements(appState.debugElements);
      appState.debugElements[id] = !isDebugElementEnabled(id);
      saveViewAndRender();
      refreshGlobalSubContextMenuContaining(button);
    }
  }
}

function refreshGlobalSubContextMenuContaining(element) {
  const entry = activeGlobalContextMenu?.submenus?.find((candidate) => candidate.menu?.contains(element));
  if (!entry?.parentButton) return;
  closeGlobalSubContextMenuBranch(entry.parentButton);
  openGlobalSubContextMenu(entry.parentButton);
}

function closeGlobalSubContextMenus(anchorToKeep = null) {
  if (!activeGlobalContextMenu?.submenus?.length) return;
  const keepThroughIndex = anchorToKeep
    ? activeGlobalContextMenu.submenus.findIndex(({ menu, parentButton }) =>
        menu === anchorToKeep ||
        parentButton === anchorToKeep ||
        menu?.contains(anchorToKeep) ||
        parentButton?.contains(anchorToKeep)
      )
    : -1;
  const nextSubmenus = [];
  activeGlobalContextMenu.submenus.forEach((entry, index) => {
    const keep = keepThroughIndex >= 0 && index <= keepThroughIndex;
    if (keep) {
      nextSubmenus.push(entry);
    } else {
      entry.parentButton?.setAttribute("aria-expanded", "false");
      entry.menu?.remove();
    }
  });
  activeGlobalContextMenu.submenus = nextSubmenus;
}

function closeGlobalSubContextMenuBranch(parentButton) {
  if (!activeGlobalContextMenu?.submenus?.length) return;
  const startIndex = activeGlobalContextMenu.submenus.findIndex((entry) => entry.parentButton === parentButton);
  if (startIndex < 0) return;
  const removed = activeGlobalContextMenu.submenus.splice(startIndex);
  removed.forEach(({ menu, parentButton: submenuParentButton }) => {
    submenuParentButton?.setAttribute("aria-expanded", "false");
    menu?.remove();
  });
}

function isGlobalContextMenuFamilyTarget(target) {
  if (!globalMenu || globalMenu.hidden) return false;
  return Boolean(
    globalMenu.contains(target) ||
    globalMenuToggle?.contains(target) ||
    mobileGlobalMenuToggle?.contains(target) ||
    activeGlobalContextMenu?.submenus?.some(({ menu, parentButton }) => menu?.contains(target) || parentButton?.contains(target))
  );
}

function positionGlobalSubContextMenu(menu, parentButton) {
  if (!menu?.isConnected || !parentButton?.isConnected) {
    closeGlobalSubContextMenus();
    return;
  }
  positionCascadingSubContextMenu(menu, parentButton);
}

function positionCascadingSubContextMenu(menu, parentButton) {
  const buttonRect = parentButton.getBoundingClientRect();
  const menuRect = menu.getBoundingClientRect();
  const viewportBottom = getVisualViewportBottom();
  const parentMenu = parentButton.closest(".app-context-menu");
  const parentRect = parentMenu?.getBoundingClientRect();
  const preferredDirection = parentMenu?.dataset.cascadeDirection ||
    ((parentRect?.left || buttonRect.left) + (parentRect?.width || buttonRect.width) / 2 <= window.innerWidth / 2
      ? "right"
      : "left");
  const fitsRight = buttonRect.right + menuRect.width + 6 <= window.innerWidth - 8;
  const fitsLeft = buttonRect.left - menuRect.width - 6 >= 8;
  const opensRight = preferredDirection === "right"
    ? fitsRight || !fitsLeft
    : !fitsLeft && fitsRight;
  const left = opensRight
    ? buttonRect.right + 6
    : Math.max(8, buttonRect.left - menuRect.width - 6);
  const top = Math.max(8, Math.min(viewportBottom - menuRect.height - 8, buttonRect.top));
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
  menu.dataset.cascadeDirection = opensRight ? "right" : "left";
  parentButton.classList.toggle("subcontext-opens-left", !opensRight);
}

function closeSettingsMenu() {
  settingsMenu.hidden = true;
}

function handleContextMenuNavigationKey(event) {
  const activeMenu = event.target?.closest?.(".app-context-menu");
  if (!activeMenu || !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Enter", " ", "Escape"].includes(event.key)) {
    return false;
  }
  const activeStack = getActiveContextMenuStackForElement(event.target);
  if (!activeStack) return false;

  event.preventDefault();
  event.stopPropagation();
  if (event.key === "Escape") {
    closeContextMenuStack(activeStack.kind);
    return true;
  }
  if (event.key === "Enter" || event.key === " ") {
    event.target.closest("button")?.click();
    return true;
  }
  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    focusSiblingContextMenuItem(activeMenu, event.target, event.key === "ArrowDown" ? 1 : -1);
    return true;
  }
  if (event.key === "ArrowRight") {
    const trigger = getContextSubmenuTrigger(event.target);
    if (trigger) {
      openContextSubmenuForTrigger(trigger);
      focusFirstContextMenuItem(getContextSubmenuForTrigger(trigger));
    }
    return true;
  }
  if (event.key === "ArrowLeft") {
    closeCurrentContextSubmenuBranch(activeStack, activeMenu);
    return true;
  }
  return false;
}

function getActiveContextMenuStackForElement(element) {
  if (activeGlobalContextMenu && isGlobalContextMenuFamilyTarget(element)) {
    return { kind: "global", state: activeGlobalContextMenu };
  }
  if (activeTaskContextMenu && isTaskContextMenuFamilyTarget(element)) {
    return { kind: "task", state: activeTaskContextMenu };
  }
  return null;
}

function getContextSubmenuTrigger(element) {
  return element?.closest?.("[data-global-context-submenu], [data-task-context-submenu]") || null;
}

function openContextSubmenuForTrigger(trigger) {
  if (trigger.matches("[data-global-context-submenu]")) openGlobalSubContextMenu(trigger);
  else if (trigger.matches("[data-task-context-submenu]")) openTaskSubContextMenu(trigger);
}

function getContextSubmenuForTrigger(trigger) {
  const stack = trigger.matches("[data-global-context-submenu]")
    ? activeGlobalContextMenu
    : activeTaskContextMenu;
  return stack?.submenus?.find((entry) => entry.parentButton === trigger)?.menu || null;
}

function closeCurrentContextSubmenuBranch(activeStack, menu) {
  if (activeStack.kind === "global") {
    const entry = activeGlobalContextMenu?.submenus?.find((candidate) => candidate.menu === menu);
    if (entry?.parentButton) {
      closeGlobalSubContextMenuBranch(entry.parentButton);
      entry.parentButton.focus({ preventScroll: true });
    }
  } else if (activeStack.kind === "task") {
    const entry = activeTaskContextMenu?.submenus?.find((candidate) => candidate.menu === menu);
    if (entry?.parentButton) {
      closeTaskSubContextMenus();
      entry.parentButton.focus({ preventScroll: true });
    }
  }
}

function closeContextMenuStack(kind) {
  if (kind === "global") closeGlobalMenu();
  else if (kind === "task") closeTaskContextMenu();
}

function getContextMenuButtons(menu) {
  return [...menu.querySelectorAll(":scope > button:not(:disabled)")];
}

function focusSiblingContextMenuItem(menu, currentTarget, direction) {
  const buttons = getContextMenuButtons(menu);
  if (!buttons.length) return false;
  const currentButton = currentTarget.closest?.("button");
  const currentIndex = Math.max(0, buttons.indexOf(currentButton));
  const nextIndex = (currentIndex + direction + buttons.length) % buttons.length;
  buttons[nextIndex]?.focus({ preventScroll: true });
  return true;
}

function focusFirstContextMenuItem(menu) {
  const firstButton = menu ? getContextMenuButtons(menu)[0] : null;
  firstButton?.focus({ preventScroll: true });
}

function closeCategoryColorMenu() {
  if (!categoryColorMenu || !categoryColorToggle) return;

  closeCustomColorWheel(categoryColorMenu.querySelector(".color-icon-picker"), { confirm: true });
  categoryColorMenu.hidden = true;
  categoryColorToggle.setAttribute("aria-expanded", "false");
}

function closeTitleMenu() {
  if (!titleMenu || !titleMenuToggle) return;

  titleMenu.hidden = true;
  titleMenuToggle.setAttribute("aria-expanded", "false");
}

function handleGlobalHotkey(event) {
  if (activeInlineCommandPalette?.field === event.target && handleInlineCommandPaletteKeydown(event)) {
    event.inlineCommandPaletteHandled = true;
    return;
  }
  if (handleNewTaskTextboxEnter(event)) return;
  if (handleNewTaskEnterWheelNavigationKey(event)) return;

  if (handleTaskEditModeKey(event)) return;

  if (handleContextMenuNavigationKey(event)) return;

  if (event.key === "Escape" && activeDateTimePicker) {
    if (activeDateTimePicker.classList.contains("mobile-inline-date-time-picker")) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    activeDateTimePicker.cancel?.();
    return;
  }

  if (activeDateTimePicker?.contains(event.target) &&
      ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Tab", "Enter", " "].includes(event.key)) {
    return;
  }

  if (event.key === "Escape" && activeTagPicker) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }

  if (!hotkeysWindow?.hidden && shortcutFromKeyboardEvent(event) === "Ctrl+F") {
    event.preventDefault();
    event.stopPropagation();
    focusHotkeysSearch();
    return;
  }

  if (bugReportDialog && !bugReportDialog.hidden) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeBugReportDialog();
    }
    return;
  }

  if (handleFindNavigationKey(event)) return;

  if (handleHotkeysNavigationKey(event)) return;

  if (recordingHotkeyActionId) {
    captureHotkeyRecording(event);
    return;
  }

  if (handleFocusedElementCopyHotkey(event)) return;

  if (handleCategoryMoveKey(event)) return;

  if (isEditingModeActive(event.target)) {
    if (handleTaskNavigationKey(event)) return;

    if (event.key === "Escape") {
      closeActivePopupWidgets();
    }
    return;
  }

  if (handleKeyboardMoveKey(event)) return;

  if (handleCollectionEdgeJumpKey(event)) return;

  if (handleTaskNavigationKey(event)) return;

  if (event.key === "Escape") {
    closeActivePopupWidgets();
    return;
  }

  const action = getHotkeyActionForEvent(event);
  if (!action || action.id === "copyFocusedElement") return;

  event.preventDefault();
  event.stopPropagation();
  runHotkeyAction(action.id);
}

function handleNewTaskTextboxEnter(event) {
  if (event.key !== "Enter") return false;
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return false;
  const rootForm = target.closest("[data-task-form]");
  const subtaskForm = target.closest(".subtask-form");
  if (!rootForm && !subtaskForm) return false;

  event.preventDefault();
  event.stopPropagation();
  if (rootForm) {
    addTaskFromForm(rootForm, {
      focusMode: getNewTaskEnterModeForEvent(event)
    });
  } else {
    addSubtaskFromForm(subtaskForm, {
      focusMode: getNewTaskEnterModeForEvent(event)
    });
  }
  return true;
}

function handleCategoryMoveKey(event) {
  if (!categoryMoveState) return false;
  const movementKeys = categoryMoveState.mode === "mobile" || isMobileCategoryRail()
    ? ["ArrowLeft", "ArrowRight"]
    : ["ArrowUp", "ArrowDown"];
  if (![...movementKeys, "Enter", " ", "Escape"].includes(event.key)) return false;
  if (event.altKey || event.metaKey || event.shiftKey) return false;

  event.preventDefault();
  event.stopPropagation();
  if (event.key === "Escape") {
    cancelCategoryMove();
    return true;
  }
  if (event.key === "Enter" || event.key === " ") {
    commitCategoryMove();
    return true;
  }
  if (event.ctrlKey) {
    jumpCategoryMoveCaretToEdge(["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1);
    return true;
  }
  moveCategoryCaret(["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1);
  return true;
}

function handleCollectionEdgeJumpKey(event) {
  if (!event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return false;
  if (!["ArrowUp", "ArrowDown"].includes(event.key)) return false;

  const direction = event.key === "ArrowDown" ? 1 : -1;
  if (focusCollectionEdge(event.target, direction)) {
    event.preventDefault();
    event.stopPropagation();
    return true;
  }
  return false;
}

function focusCollectionEdge(target, direction) {
  if (target instanceof Element && target.matches("[data-action='notes']")) {
    return focusContentCaretEdge(target, direction);
  }

  if (taskEditModeState && (getTaskEditModeFeatureFromTarget(target) || taskEditModeState.feature) === "pills") {
    return focusTaskEditPillEdge(direction);
  }

  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  if (["crControl", "category"].includes(focusedElement.type)) {
    return focusArrowNavigableCollectionEdge(getCategoryArrowNavigableElements(), direction);
  }

  if (["task", "subtaskInput", "taskInput"].includes(focusedElement.type)) {
    const visibleTasks = getVisibleTaskItems();
    const elements = visibleTasks.map(createTaskArrowNavigableElement);
    return focusArrowNavigableCollectionEdge(elements, direction);
  }

  return false;
}

function focusContentCaretEdge(notes, direction) {
  const caret = direction > 0 ? getContentFieldValue(notes).length : 0;
  setContentFieldCaret(notes, caret);
  rememberContentCaretForNotes(notes);
  return true;
}

function focusTaskEditPillEdge(direction) {
  const row = getTaskEditModePillRow();
  const controls = getTaskEditModePillControls(row);
  if (controls.length === 0) {
    row?.focus();
    return Boolean(row);
  }

  focusWithoutScrolling(direction > 0 ? controls[controls.length - 1] : controls[0]);
  return true;
}

function focusArrowNavigableCollectionEdge(elements, direction) {
  const focusable = elements.filter(Boolean);
  if (!focusable.length) return false;

  const nextElement = direction > 0 ? focusable[focusable.length - 1] : focusable[0];
  nextElement.focus();
  return true;
}

function runHotkeyAction(actionId) {
  if (actionId === "find") {
    openFindWindow();
    return;
  }

  if (actionId === "openHotkeys") {
    openHotkeysWindow();
    return;
  }

  if (actionId === "copyFocusedElement") {
    copyFocusedElement();
    return;
  }

  if (actionId === "moveTask") {
    toggleFocusedItemMoveMode();
    return;
  }

  if (actionId === "toggleFocusedTaskPin") {
    toggleFocusedTaskPin();
    return;
  }

  if (actionId === "toggleFocusedTaskFavorite") {
    toggleFocusedTaskFavorite();
    return;
  }

  if (actionId === "toggleFocusedTaskNotesField") {
    toggleFocusedTaskNotesField();
    return;
  }

  if (actionId === "archiveCompletedTasks") {
    archiveCompletedTasks();
    return;
  }

  if (actionId === "openDateTimePicker") {
    openFocusedTaskDateTimePicker();
    return;
  }

  if (actionId === "openTagPicker") {
    openFocusedTaskTagPicker();
    return;
  }

  if (actionId === "reportBugSnapshot") {
    openBugReportDialog();
    return;
  }

  if (actionId === "focusCategoryInput") {
    focusCrControl("add-category");
    return;
  }

  if (actionId === "focusCategoryRail") {
    toggleCategoryRailFocusReturn();
    return;
  }

  if (actionId === "focusTaskInput") {
    focusTaskInput();
    return;
  }

  if (actionId === "focusSubtaskInput") {
    focusCurrentTaskSubtaskInput();
    return;
  }

  if (actionId === "focusCategoryTitle") {
    focusCurrentCategoryTitle();
    return;
  }

  if (actionId === "focusSubject") {
    focusTaskEditModeForFocusedTask("subject");
    return;
  }

  if (actionId === "focusPill") {
    focusTaskEditModeForFocusedTask("pills");
    return;
  }

  if (actionId === "focusContentEditor") {
    focusTaskEditModeForFocusedTask("content");
  }
}

function focusFocusedTaskDateTimePill() {
  const taskId = getFocusedTaskId();
  if (!taskId) return false;

  if (!taskEditModeState || taskEditModeState.taskId !== taskId) {
    enterTaskEditMode(taskId, "pills");
  }
  requestAnimationFrame(() => {
    focusWithoutScrolling(list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"] [data-pill-kind='datetime']`));
  });
  return true;
}

function openFocusedTaskDateTimePicker() {
  const taskId = getFocusedTaskId();
  if (!taskId) return false;

  if (!taskEditModeState || taskEditModeState.taskId !== taskId) {
    enterTaskEditMode(taskId, "pills");
  }
  requestAnimationFrame(() => {
    const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
    if (!taskItem) return;
    openDateTimePicker(taskItem, "date");
  });
  return true;
}

function openFocusedTaskTagPicker() {
  const taskId = getFocusedTaskId();
  if (!taskId) return false;

  if (!taskEditModeState || taskEditModeState.taskId !== taskId) {
    enterTaskEditMode(taskId, "pills");
  }
  requestAnimationFrame(() => {
    const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
    const category = taskItem ? getTaskCategoryFromElement(taskItem) : null;
    const anchor = taskItem?.querySelector("[data-action='open-tag-picker']");
    if (!taskItem || !category || !anchor) return;
    openTagPicker(category, taskId, anchor);
  });
  return true;
}

function openHotkeysWindow() {
  if (!hotkeysWindow || !hotkeysSearchInput) return;

  if (hotkeysWindow.hidden) hotkeysSearchInput.value = "";
  focusedHotkeyActionId = "";
  renderHotkeysList();
  hotkeysWindow.hidden = false;
  closeSettingsMenu();
  focusHotkeysSearch();
}

function focusHotkeysSearch() {
  if (!hotkeysSearchInput) return;

  focusedHotkeyActionId = "";
  updateFocusedHotkeyVisuals();
  focusWithoutScrolling(hotkeysSearchInput);
  hotkeysSearchInput.select();
}

function renderCategorySortingPanel() {
  if (!categorySortingPanel) return;
  const category = getActiveCategory();
  const disabled = isReservedCategoryActive() || !category;
  const sorting = normalizeCategorySorting(category?.sorting);

  categorySortingPanel.querySelectorAll("input[name='category-sort-mode']").forEach((input) => {
    input.checked = input.value === sorting.mode;
    input.disabled = disabled;
    input.closest(".category-sort-specifier")?.classList.toggle("active", input.checked);
  });

  categorySortingPanel.querySelectorAll("[data-category-sort-direction]").forEach((button) => {
    const mode = button.dataset.categorySortDirection;
    const direction = mode === "alphabetical" ? sorting.alphabeticalDirection : sorting.datetimeDirection;
    button.textContent = getCategorySortDirectionLabel(mode, direction);
    button.disabled = disabled;
    button.setAttribute("aria-pressed", String(sorting.mode === mode));
    if (categorySortingWheelReady) attachCategorySortingWheel(button, mode);
  });

  if (!categorySortingPanel.hidden) alignCategoryPilltabPanel(categorySortingPanel);
}

function renderCategoryPreferencesPanel() {
  if (!categoryPreferencesPanel || !categoryNewTaskPositionToggle) return;
  const category = getActiveCategory();
  const disabled = isReservedCategoryActive() || !category;
  const position = getCategoryNewTaskPosition(category);
  categoryNewTaskPositionToggle.checked = position === "end";
  categoryNewTaskPositionToggle.disabled = disabled;
  categoryPreferencesPanel.dataset.newTaskPosition = position;
  if (!categoryPreferencesPanel.hidden) alignCategoryPilltabPanel(categoryPreferencesPanel);
}

function getCategoryNewTaskPosition(category) {
  return categoryNewTaskPositions.includes(category?.newTaskPosition)
    ? category.newTaskPosition
    : "beginning";
}

function insertNewTask(tasks, task, category) {
  if (getCategoryNewTaskPosition(category) === "end") tasks.push(task);
  else tasks.unshift(task);
}

function getCategorySortDirectionLabel(mode, direction) {
  if (mode === "alphabetical") return direction === "descending" ? "z → a" : "a → z";
  return direction === "descending" ? "new → old" : "old → new";
}

function attachCategorySortingWheel(button, mode) {
  if (button.indexedWheelSelector) return;
  const values = mode === "alphabetical" ? ["a → z", "z → a"] : ["old → new", "new → old"];
  button.indexedWheelSelector = new IndexedWheelSelector(button, {
    values,
    loop: false,
    boundedDisplay: true,
    openOnDrag: true,
    openThreshold: 6,
    syncItemHeightToElement: true,
    slideWholeSelector: true,
    dismissAfterPointerSettle: true,
    mobileTapPins: false,
    autoDismissDelay: 0,
    getIndex: () => getCategorySortDirectionIndex(mode),
    setIndex: (index) => setCategorySortDirection(mode, index),
    onDragEnd: () => suppressIndexedWheelButtonClick(button),
    onTap: () => setCategorySortDirection(mode, getCategorySortDirectionIndex(mode) === 0 ? 1 : 0)
  });
  button.addEventListener("keydown", (event) => {
    if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    button.indexedWheelSelector.stepBy(event.key === "ArrowUp" ? -1 : 1, {
      autoDismissAfterSettle: true,
      autoDismissDelay: 0
    });
  });
}

function getCategorySortDirectionIndex(mode) {
  const sorting = normalizeCategorySorting(getActiveCategory()?.sorting);
  const direction = mode === "alphabetical" ? sorting.alphabeticalDirection : sorting.datetimeDirection;
  return direction === "descending" ? 1 : 0;
}

function setCategorySortingMode(mode) {
  if (isReservedCategoryActive() || !categorySortModes.includes(mode)) return;
  const category = getActiveCategory();
  category.sorting = { ...normalizeCategorySorting(category.sorting), mode };
  touchCategory(category);
  saveAndRender();
}

function setCategorySortDirection(mode, index) {
  if (isReservedCategoryActive() || !categorySortDirections[mode]) return;
  const category = getActiveCategory();
  const direction = categorySortDirections[mode][index === 1 ? 1 : 0];
  const sorting = normalizeCategorySorting(category.sorting);
  category.sorting = {
    ...sorting,
    mode,
    [mode === "alphabetical" ? "alphabeticalDirection" : "datetimeDirection"]: direction
  };
  touchCategory(category);
  saveAndRender();
}

function alignCategoryPilltabPanel(panel) {
  const panelId = panel?.dataset.categoryPilltabPanel;
  const activeButton = categoryTitlePilltabs?.querySelector(`[data-category-pilltab="${CSS.escape(panelId || "")}"]`);
  if (!panel || !activeButton || panel.hidden) return;
  window.requestAnimationFrame(() => {
    if (panel.hidden) return;
    const hostRect = categoryTitlePilltabs.getBoundingClientRect();
    const tabRect = activeButton.getBoundingClientRect();
    const workspaceRect = document.querySelector(".workspace")?.getBoundingClientRect() || { left: 0, right: window.innerWidth };
    const panelWidth = panel.getBoundingClientRect().width;
    let left = tabRect.right - hostRect.left - panelWidth;
    const globalLeft = hostRect.left + left;
    if (globalLeft < workspaceRect.left + 4) left += (workspaceRect.left + 4) - globalLeft;
    panel.style.left = `${Math.round(left)}px`;
    categoryTitlePilltabs.style.paddingBottom = `${Math.ceil(panel.getBoundingClientRect().height + 6)}px`;
  });
}

function closeHotkeysWindow() {
  if (!hotkeysWindow) return;

  recordingHotkeyActionId = null;
  focusedHotkeyActionId = "";
  hotkeysWindow.hidden = true;
  renderHotkeysList();
}

function toggleCategoryTitlePilltab(panelId) {
  const activeButton = categoryTitlePilltabs?.querySelector(`[data-category-pilltab="${CSS.escape(panelId)}"]`);
  if (!activeButton) return;
  const shouldOpen = activeButton.getAttribute("aria-expanded") !== "true";
  closeCategoryTitlePilltabs();
  if (!shouldOpen) return;

  activeButton.setAttribute("aria-expanded", "true");
  activeButton.classList.add("category-pilltab-active");
  categoryTitlePilltabs.dataset.activePilltab = panelId;
  const panel = categoryTitlePilltabs.querySelector(`[data-category-pilltab-panel="${CSS.escape(panelId)}"]`);
  if (panel) {
    panel.hidden = false;
    renderCategorySortingPanel();
    renderCategoryPreferencesPanel();
    alignCategoryPilltabPanel(panel);
  }
}

function closeCategoryTitlePilltabs() {
  if (categoryTitlePilltabs) delete categoryTitlePilltabs.dataset.activePilltab;
  if (categoryTitlePilltabs) categoryTitlePilltabs.style.paddingBottom = "";
  categoryTitlePilltabs?.querySelectorAll("[data-category-pilltab]").forEach((tab) => {
    tab.setAttribute("aria-expanded", "false");
    tab.classList.remove("category-pilltab-active");
  });
  categoryTitlePilltabs?.querySelectorAll("[data-category-pilltab-panel]").forEach((panel) => {
    panel.hidden = true;
    panel.style.left = "";
  });
}

function renderHotkeysList() {
  if (!hotkeysList) return;

  const query = hotkeysSearchInput?.value.trim().toLowerCase() || "";
  const visibleActions = hotkeyActions.filter((action) => {
    const shortcut = appState.hotkeys?.[action.id] || action.defaultShortcut;
    return !query || `${action.label} ${shortcut}`.toLowerCase().includes(query);
  });

  hotkeysList.replaceChildren();
  visibleActions.forEach((action) => {
    const row = document.createElement("div");
    row.className = "hotkey-row";
    row.dataset.actionId = action.id;
    row.tabIndex = -1;

    const label = document.createElement("span");
    label.className = "hotkey-label";
    label.textContent = action.label;

    const bindButton = document.createElement("button");
    bindButton.className = "hotkey-bind";
    bindButton.type = "button";
    bindButton.dataset.actionId = action.id;
    bindButton.textContent =
      recordingHotkeyActionId === action.id ? "Press keys..." : appState.hotkeys?.[action.id] || action.defaultShortcut;
    bindButton.setAttribute("aria-label", `Change ${action.label} hotkey`);
    if (recordingHotkeyActionId === action.id) bindButton.classList.add("recording");
    bindButton.addEventListener("click", () => {
      focusedHotkeyActionId = action.id;
      recordingHotkeyActionId = action.id;
      renderHotkeysList();
      focusWithoutScrolling(hotkeysList.querySelector(`[data-action-id="${CSS.escape(action.id)}"]`));
    });

    row.addEventListener("focus", () => {
      focusedHotkeyActionId = action.id;
      updateFocusedHotkeyVisuals();
    });
    row.addEventListener("click", (event) => {
      if (event.target.closest(".hotkey-bind")) return;
      createHotkeyArrowNavigableElement(row).focus();
    });

    row.append(label, bindButton);
    hotkeysList.append(row);
  });

  if (visibleActions.length === 0) {
    const message = document.createElement("p");
    message.className = "hotkeys-empty";
    message.textContent = "No matching hotkeys.";
    hotkeysList.append(message);
  }

  if (focusedHotkeyActionId && !visibleActions.some((action) => action.id === focusedHotkeyActionId)) {
    focusedHotkeyActionId = "";
  }
  updateFocusedHotkeyVisuals();
}

function handleHotkeysNavigationKey(event) {
  if (hotkeysWindow?.hidden || recordingHotkeyActionId) return false;
  if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Enter"].includes(event.key)) return false;
  if (event.altKey || event.metaKey || event.shiftKey) return false;

  const elements = getHotkeyArrowNavigableElements();
  const targetRow = event.target.closest?.(".hotkey-row");
  const fromSearch = event.target === hotkeysSearchInput;
  if (!targetRow && !fromSearch) return false;

  if (event.ctrlKey) {
    event.preventDefault();
    event.stopPropagation();
    if (event.key === "ArrowUp") {
      focusHotkeysSearch();
    } else if (event.key === "ArrowDown" && elements.length) {
      elements[elements.length - 1].focus();
    }
    return true;
  }

  if (fromSearch) {
    if (event.key !== "ArrowDown" || elements.length === 0) return false;
    event.preventDefault();
    event.stopPropagation();
    elements[0].focus();
    return true;
  }

  event.preventDefault();
  event.stopPropagation();
  if (event.key === "ArrowLeft") {
    focusHotkeysSearch();
    return true;
  }
  if (event.key === "ArrowRight" || event.key === "Enter") {
    targetRow.querySelector(".hotkey-bind")?.click();
    return true;
  }
  if (event.key === "ArrowUp" && targetRow === elements[0]?.element) {
    focusHotkeysSearch();
    return true;
  }

  const direction = event.key === "ArrowDown" ? 1 : -1;
  ArrowNavigableElement.shiftInCollection(elements, { type: "hotkey", taskId: focusedHotkeyActionId }, direction);
  return true;
}

function getHotkeyArrowNavigableElements() {
  return [...hotkeysList.querySelectorAll(".hotkey-row")].map(createHotkeyArrowNavigableElement);
}

function createHotkeyArrowNavigableElement(row) {
  return new HotkeyArrowNavigableElement({
    type: "hotkey",
    taskId: row.dataset.actionId,
    categoryId: "",
    element: row
  });
}

function updateFocusedHotkeyVisuals() {
  hotkeysList?.querySelectorAll(".hotkey-row").forEach((row) => {
    row.classList.toggle("hotkey-focused", row.dataset.actionId === focusedHotkeyActionId);
  });
}

function captureHotkeyRecording(event) {
  event.preventDefault();
  event.stopPropagation();

  if (event.key === "Escape") {
    recordingHotkeyActionId = null;
    renderHotkeysList();
    return;
  }

  const shortcut = shortcutFromKeyboardEvent(event);
  if (!shortcut) return;

  appState.hotkeys = normalizeHotkeys({
    ...appState.hotkeys,
    [recordingHotkeyActionId]: shortcut
  });
  focusedHotkeyActionId = recordingHotkeyActionId;
  recordingHotkeyActionId = null;
  saveViewState();
  renderHotkeysList();
  focusWithoutScrolling(hotkeysList.querySelector(`.hotkey-row[data-action-id="${CSS.escape(focusedHotkeyActionId)}"]`));
}

function openFindWindow() {
  if (!findWindow || !findInput || !findTabs) return;

  findWindow.hidden = false;
  closeSettingsMenu();
  focusedFindResultIndex = -1;
  renderFindTabs();
  renderFindResults(findInput.value);
  focusWithoutScrolling(findInput);
  findInput.select();
}

function closeFindWindow() {
  if (!findWindow || !findInput) return;

  focusedFindResultIndex = -1;
  findInput.select();
  findWindow.hidden = true;
}

function renderFindTabs() {
  if (!findTabs) return;

  const counts = getFindResultCountsByScope();
  findTabs.replaceChildren();
  findScopes.forEach((scope) => {
    const button = document.createElement("button");
    button.className = "find-tab";
    button.type = "button";
    button.dataset.findScope = scope.id;
    button.role = "tab";
    const label = document.createElement("span");
    label.textContent = scope.label;
    const count = document.createElement("span");
    count.className = "find-tab-count";
    count.textContent = String(counts[scope.id] || 0);
    button.append(label, count);
    button.setAttribute("aria-selected", String(scope.id === activeFindScope));
    button.classList.toggle("active", scope.id === activeFindScope);
    findTabs.append(button);
  });
}

function getFindResultCountsByScope() {
  return currentFindMatches.reduce((counts, match) => {
    counts[match.type] = (counts[match.type] || 0) + 1;
    return counts;
  }, {});
}

function setActiveFindScope(scopeId, options = {}) {
  if (!findScopes.some((scope) => scope.id === scopeId)) return false;

  activeFindScope = scopeId;
  renderFindTabs();
  if (options.focusResults) return jumpToFindSection(scopeId);
  if (options.focusInput !== false) focusWithoutScrolling(findInput);
  return true;
}

function renderFindResults(query) {
  if (!findResults) return;

  const previousFocusedIndex = focusedFindResultIndex;
  const groups = getGroupedFindResults(query);
  const matches = groups.flatMap((group) => group.matches);
  currentFindMatches = matches;
  findResults.replaceChildren();

  if (!query.trim() && matches.length === 0) {
    findResults.append(createFindMessage("No favorite tasks."));
    return;
  }

  if (matches.length === 0) {
    focusedFindResultIndex = -1;
    findResults.append(createFindMessage("No matches."));
    return;
  }

  focusedFindResultIndex = previousFocusedIndex >= 0 && previousFocusedIndex < matches.length
    ? previousFocusedIndex
    : 0;

  groups.forEach((group) => {
    if (!group.matches.length) return;
    findResults.append(createFindSectionHeader(group.scope, group.matches.length));
    group.matches.forEach((match) => {
      const index = currentFindMatches.indexOf(match);
    const button = document.createElement("button");
    button.className = "find-result";
    button.type = "button";
      button.tabIndex = -1;
      button.dataset.findScope = group.scope.id;
    button.dataset.findResultIndex = String(index);
      button.addEventListener("mousedown", (event) => event.preventDefault());
    button.addEventListener("focus", () => {
      focusedFindResultIndex = index;
      updateFocusedFindResultVisuals();
    });
    button.addEventListener("click", () => activateFindResult(match, { edit: false }));

    const title = document.createElement("span");
    title.className = "find-result-title";
      appendFindHighlightedText(title, match.label, query, getFindResultDisplayHitIndex(match, query));

    const meta = document.createElement("span");
    meta.className = "find-result-meta";
    meta.textContent = match.meta;

    button.append(title, meta);
    findResults.append(button);
    });
  });
  updateFocusedFindResultVisuals();
}

function createFindSectionHeader(scope, count) {
  const button = document.createElement("button");
  button.className = "find-section-header";
  button.type = "button";
  button.dataset.findScope = scope.id;
  button.setAttribute("aria-label", `Jump to ${scope.label} results`);
  const label = document.createElement("span");
  label.textContent = scope.label;
  const rule = document.createElement("i");
  rule.setAttribute("aria-hidden", "true");
  const total = document.createElement("span");
  total.className = "find-section-count";
  total.textContent = String(count);
  button.append(label, rule, total);
  button.addEventListener("click", () => jumpToFindSection(scope.id));
  return button;
}

function createFindMessage(message) {
  const item = document.createElement("div");
  item.className = "find-empty";
  item.textContent = message;
  return item;
}

function appendFindHighlightedText(container, text, query, targetHitIndex = null) {
  const value = String(text || "");
  const needle = String(query || "").trim();
  if (!needle) {
    container.textContent = value;
    return;
  }

  const lowerValue = value.toLowerCase();
  const lowerNeedle = needle.toLowerCase();
  let cursor = 0;
  let index = lowerValue.indexOf(lowerNeedle, cursor);
  if (index < 0) {
    container.textContent = value;
    return;
  }

  while (index >= 0) {
    if (index > cursor) {
      container.append(document.createTextNode(value.slice(cursor, index)));
    }
    if (targetHitIndex === null || index === targetHitIndex) {
      const mark = document.createElement("mark");
      mark.className = "find-result-mark";
      mark.textContent = value.slice(index, index + needle.length);
      container.append(mark);
    } else {
      container.append(document.createTextNode(value.slice(index, index + needle.length)));
    }
    cursor = index + needle.length;
    index = lowerValue.indexOf(lowerNeedle, cursor);
  }
  if (cursor < value.length) {
    container.append(document.createTextNode(value.slice(cursor)));
  }
}

function getFindResultDisplayHitIndex(match, query) {
  if (Number.isFinite(match.displayHitIndex)) return match.displayHitIndex;
  if (match.type !== "content") return Number.isFinite(match.hitIndex) ? match.hitIndex : null;

  const needle = String(query || "").trim().toLowerCase();
  const label = String(match.label || "").toLowerCase();
  const firstIndex = label.indexOf(needle);
  return firstIndex >= 0 ? firstIndex : null;
}

function getGroupedFindResults(query) {
  return findScopes.map((scope) => ({
    scope,
    matches: getFindResults(query, scope.id)
  }));
}

function getFindResults(query, scope = activeFindScope) {
  const needle = query.trim().toLowerCase();
  if (!needle) return scope === "subject" ? getFavoriteTaskFindResults() : [];

  const matches = [];
  if (scope === "category") {
    appState.categories.forEach((category) => {
      collectFindHitIndexes(category.name, needle).forEach((hitIndex) => matches.push({
        type: "category",
        categoryId: category.id,
        label: category.name,
        meta: "Category",
        hitIndex
      }));
    });
    return matches;
  }

  appState.categories.forEach((category) => {
    collectTaskSearchResults(category.tasks, category, needle, scope, matches);
  });
  return matches;
}

function getFavoriteTaskFindResults() {
  const matches = [];
  appState.categories.forEach((category) => {
    flattenTasks(category.tasks || []).forEach((task) => {
      if (!task.favorite) return;
      matches.push({
        type: "subject",
        taskId: task.id,
        categoryId: category.id,
        label: task.title || "Untitled task",
        meta: category.name
      });
    });
  });
  return matches;
}

function collectTaskSearchResults(tasks, category, needle, scope, matches) {
  tasks.forEach((task) => {
    if (scope === "subject") {
      collectFindHitIndexes(task.title || "", needle).forEach((hitIndex) => matches.push({
        type: "subject",
        taskId: task.id,
        categoryId: category.id,
        label: task.title || "Untitled task",
        meta: category.name,
        hitIndex
      }));
    }
    if (scope === "content") {
      getTaskNoteSections(task).forEach((section) => {
        collectFindHitIndexes(section.content || "", needle).forEach((hitIndex) => matches.push({
          type: "content",
          taskId: task.id,
          categoryId: category.id,
          noteSectionId: section.id,
          ...getFindContentExcerpt(section.content, needle, hitIndex),
          meta: `${category.name} / ${task.title || "Untitled task"}${section.primary ? "" : ` / ${section.title}`}`,
          hitIndex
        }));
      });
    }
    if (scope === "tag") {
      getTaskTagNames(task).forEach((tagName) => {
        collectFindHitIndexes(tagName, needle).forEach((hitIndex) => matches.push({
          type: "tag",
          taskId: task.id,
          categoryId: category.id,
          label: tagName,
          meta: `${category.name} / ${task.title || "Untitled task"}`,
          hitIndex
        }));
      });
    }
    collectTaskSearchResults(task.subtasks || [], category, needle, scope, matches);
  });
}

function collectFindHitIndexes(value, needle) {
  const text = String(value || "");
  const lowerText = text.toLowerCase();
  const lowerNeedle = String(needle || "").toLowerCase();
  if (!lowerNeedle) return [];

  const indexes = [];
  let cursor = 0;
  let index = lowerText.indexOf(lowerNeedle, cursor);
  while (index >= 0) {
    indexes.push(index);
    cursor = index + Math.max(1, lowerNeedle.length);
    index = lowerText.indexOf(lowerNeedle, cursor);
  }
  return indexes;
}

function getFindContentExcerpt(content, needle, hitIndex = 0) {
  const text = String(content || "");
  const index = Number.isFinite(hitIndex) ? hitIndex : text.toLowerCase().indexOf(needle);
  const start = Math.max(0, index - 28);
  const end = Math.min(text.length, index + needle.length + 44);
  const prefix = start > 0 ? "..." : "";
  const suffix = end < text.length ? "..." : "";
  return {
    label: `${prefix}${text.slice(start, end)}${suffix}`,
    displayHitIndex: prefix.length + Math.max(0, index - start)
  };
}

function handleFindNavigationKey(event) {
  if (findWindow?.hidden) return false;
  if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Enter"].includes(event.key)) return false;
  if (event.ctrlKey || event.metaKey) return false;

  const results = getVisibleFindResultButtons();
  const targetResult = event.target.closest?.(".find-result");
  const fromInput = event.target === findInput;
  if (!targetResult && !fromInput) return false;

  if (fromInput) {
    if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && event.altKey) {
      event.preventDefault();
      event.stopPropagation();
      shiftFindSection(event.key === "ArrowRight" ? 1 : -1);
      return true;
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") return false;
    if (event.key === "Enter") {
      const match = currentFindMatches[focusedFindResultIndex >= 0 ? focusedFindResultIndex : 0];
      if (!match) return false;
      event.preventDefault();
      event.stopPropagation();
      activateFindResult(match, { edit: event.shiftKey });
      return true;
    }
    if (!["ArrowUp", "ArrowDown"].includes(event.key) || results.length === 0) return false;
    event.preventDefault();
    event.stopPropagation();
    moveFindHitFocus(event.key === "ArrowDown" ? 1 : -1);
    return true;
  }

  event.preventDefault();
  event.stopPropagation();
  if (event.key === "Enter") {
    const match = currentFindMatches[focusedFindResultIndex];
    if (match) activateFindResult(match, { edit: event.shiftKey });
    return true;
  }
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    if (event.altKey) shiftFindSection(event.key === "ArrowRight" ? 1 : -1);
    return true;
  }

  moveFindHitFocus(event.key === "ArrowDown" ? 1 : -1);
  return true;
}

function moveFindHitFocus(direction) {
  const results = getVisibleFindResultButtons();
  if (!results.length) return false;
  const baseIndex = focusedFindResultIndex >= 0 ? focusedFindResultIndex : 0;
  return focusFindResult(baseIndex + direction);
}

function shiftFindSection(direction) {
  const currentIndex = Math.max(0, findScopes.findIndex((scope) => scope.id === activeFindScope));
  for (let offset = 1; offset <= findScopes.length; offset += 1) {
    const nextIndex = (currentIndex + direction * offset + findScopes.length) % findScopes.length;
    if (jumpToFindSection(findScopes[nextIndex].id)) return true;
  }
  return false;
}

function jumpToFindSection(scopeId) {
  if (!findScopes.some((scope) => scope.id === scopeId)) return false;

  const results = getVisibleFindResultButtons();
  const index = results.findIndex((button) => button.dataset.findScope === scopeId);
  activeFindScope = scopeId;
  renderFindTabs();
  if (index < 0) {
    updateFocusedFindResultVisuals();
    focusWithoutScrolling(findInput);
    return false;
  }
  return focusFindResult(index, { block: "start" });
}

function getVisibleFindResultButtons() {
  return [...findResults.querySelectorAll(".find-result")];
}

function focusFindResult(index, options = {}) {
  const results = getVisibleFindResultButtons();
  if (results.length === 0) return false;

  focusedFindResultIndex = Math.max(0, Math.min(results.length - 1, index));
  scrollFindResultIntoView(results[focusedFindResultIndex], options);
  updateFocusedFindResultVisuals();
  focusWithoutScrolling(findInput);
  return true;
}

function scrollFindResultIntoView(result, options = {}) {
  if (!result) return;
  result.scrollIntoView({
    block: options.block || "nearest",
    inline: "nearest",
    behavior: "smooth"
  });
}

function updateFocusedFindResultVisuals() {
  getVisibleFindResultButtons().forEach((button, index) => {
    button.classList.toggle("find-result-focused", index === focusedFindResultIndex);
  });
  const focusedButton = getVisibleFindResultButtons()[focusedFindResultIndex] || null;
  if (focusedButton?.dataset.findScope && focusedButton.dataset.findScope !== activeFindScope) {
    activeFindScope = focusedButton.dataset.findScope;
    renderFindTabs();
  } else {
    renderFindTabs();
  }
  findResults?.querySelectorAll(".find-section-header").forEach((header) => {
    header.classList.toggle("active", header.dataset.findScope === activeFindScope);
  });
}

function activateFindResult(match, options = {}) {
  const query = findInput.value.trim();
  closeFindWindow();
  if (match.type === "category") {
    appState.activeCategoryId = match.categoryId;
    appState.focusedElement = { type: "category", taskId: match.categoryId };
    saveViewAndRender();
    requestAnimationFrame(() => {
      focusActiveCategoryCard();
    });
    return;
  }

  const category = appState.categories.find((item) => item.id === match.categoryId);
  if (!category) return;
  expandTaskAncestors(category, match.taskId);
  const task = findTask(category.tasks || [], match.taskId);
  if (task && (match.type === "content" || match.type === "tag")) {
    task.notesOpen = true;
    if (match.type === "content") {
      task.notesFieldOpen = true;
      if (match.noteSectionId) task.activeTaskMenu = getNotesMenuKind(match.noteSectionId);
    }
  }
  appState.activeCategoryId = match.categoryId;
  appState.focusedElement = { type: "task", taskId: match.taskId };
  rememberFocusedTaskForCategory(match.categoryId, match.taskId);
  resetTaskDeckCamera();
  saveViewAndRender();
  requestAnimationFrame(() => focusActivatedFindTask(match, query, options.edit));
}

function expandTaskAncestors(category, taskId) {
  let parentId = getTaskParentId(category.tasks || [], taskId);
  while (parentId) {
    const parent = findTask(category.tasks || [], parentId);
    if (!parent) break;
    parent.childrenOpen = true;
    parentId = getTaskParentId(category.tasks || [], parentId);
  }
}

function focusActivatedFindTask(match, query, shouldEdit) {
  const item = list.querySelector(`.task-item[data-id="${CSS.escape(match.taskId)}"]`);
  if (!item) return;

  createTaskArrowNavigableElement(item).focus();
  item.classList.add("task-move-fade");
  window.setTimeout(() => item.classList.remove("task-move-fade"), 900);
  if (match.type === "content") {
    enterTaskEditMode(match.taskId, "content");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      revealActivatedFindContentMatch(match, query);
    }));
    return;
  }
}

function revealActivatedFindContentMatch(match, query) {
  const sectionSelector = match.noteSectionId
    ? `[data-action='notes'][data-note-section-id="${CSS.escape(match.noteSectionId)}"]`
    : "[data-action='notes']";
  const notes = list.querySelector(`.task-item[data-id="${CSS.escape(match.taskId)}"] ${sectionSelector}`);
  if (!notes) {
    return;
  }

  const selected = selectFindMatchInElement(notes, query, match.hitIndex);
  if (selected) {
    resizeNotesField(notes);
    return;
  }
}

function selectFindMatchInElement(element, query, preferredIndex = null) {
  if (!element || !query) return false;
  const text = element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement
    ? element.value
    : element.textContent || "";
  const normalizedPreferredIndex = Number.isFinite(preferredIndex) ? preferredIndex : null;
  const index = normalizedPreferredIndex !== null &&
    text.toLowerCase().slice(normalizedPreferredIndex, normalizedPreferredIndex + query.length) === query.toLowerCase()
    ? normalizedPreferredIndex
    : text.toLowerCase().indexOf(query.toLowerCase());
  if (index < 0) return false;

  focusWithoutScrolling(element);
  if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
    element.setSelectionRange(index, index + query.length);
    return true;
  }
  const start = getTextNodePositionForOffset(element, index);
  const end = getTextNodePositionForOffset(element, index + query.length);
  const range = document.createRange();
  range.setStart(start.node, start.offset);
  range.setEnd(end.node, end.offset);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
  return true;
}

function closeActivePopupWidgets() {
  closeGlobalMenu();
  closeSettingsMenu();
  closeBugReportDialog();
  closeHotkeysWindow();
  closeFindWindow();
  closeCategoryColorMenu();
  closeTitleMenu();
  closeTagPicker();
  closeDateTimePicker();
  closeTaskContextMenu();
  document.querySelectorAll(".due-picker-editor").forEach((picker) => {
    if (picker.contains(document.activeElement)) {
      document.activeElement.blur();
    }
  });
}

function openTaskContextMenu(category, taskId, trigger) {
  if (activeTaskContextMenu?.trigger === trigger) {
    const revealTrigger = trigger;
    if (isMobileCategoryRail()) {
      suppressMobileEditorVisibility(900);
    }
    closeTaskContextMenu();
    return;
  }
  closeTaskContextMenu();
  if (isMobileCategoryRail()) {
    suppressMobileEditorVisibility(900);
  }
  preserveActiveNotesEditorForTaskContextMenu();

  const task = findTask(category?.tasks || [], taskId);
  if (!task || !trigger) return;
  const taskIsMaximized = isTaskMaximized(taskId);
  const menu = document.createElement("div");
  menu.className = "app-context-menu task-context-menu";
  menu.setAttribute("role", "menu");
  menu.innerHTML = `
    <button type="button" role="menuitem" data-task-context-action="copy">
      ${iconSvg("copy")}<span>Copy content</span>
    </button>
    <button type="button" role="menuitem" class="has-subcontext" aria-haspopup="menu" aria-expanded="false" data-task-context-submenu="insert">
      ${iconSvg("plus")}<span>Insert</span><span class="subcontext-arrow" aria-hidden="true">›</span>
    </button>
    <button type="button" role="menuitem" data-task-context-action="move"${isReservedCategoryActive() ? " disabled" : ""}>
      ${iconSvg("arrow-down")}<span>Move</span>
    </button>
    <button type="button" role="menuitem" data-task-context-action="maximize">
      <svg class="task-context-maximize-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M13 4h7v7M20 4l-8 8M11 20H4v-7M4 20l8-8"></path>
      </svg>
      <span>${taskIsMaximized ? "Restore" : "Maximize"}</span>
    </button>
    <button type="button" role="menuitem" class="danger" data-task-context-action="delete">
      ${iconSvg("trash")}<span>Delete</span>
    </button>
  `;

  menu.addEventListener("click", (event) => {
    const submenuTrigger = event.target.closest("[data-task-context-submenu]");
    if (submenuTrigger) {
      event.preventDefault();
      event.stopPropagation();
      toggleTaskSubContextMenu(submenuTrigger);
      return;
    }

    const button = event.target.closest("[data-task-context-action]");
    if (!button || button.disabled) return;
    const action = button.dataset.taskContextAction;
    const taskItem = trigger.closest(".task-item");
    preserveActiveNotesEditorForTaskContextMenu();
    closeTaskContextMenu();
    if (action === "copy") {
      performFocusedElementCopy({
        category,
        taskId,
        trigger: null,
        flashElement: taskItem?.querySelector(":scope > .task-card-surface") || taskItem
      });
    } else if (action === "move") {
      if (isMobileCategoryRail()) {
        startMobileTaskMove(category, taskId);
      } else {
        setFocusedTask(category.id, taskId);
        startKeyboardMoveMode();
      }
    } else if (action === "maximize") {
      if (isTaskMaximized(taskId)) restoreMaximizedTaskView();
      else maximizeTaskView(category, taskId);
    } else if (action === "delete") {
      requestDeleteTask(category, taskId);
    }
  });
  menu.addEventListener("pointerdown", (event) => {
    if (isMobileCategoryRail() || event.target.closest("[data-task-context-submenu]")) {
      event.preventDefault();
    }
  });
  menu.addEventListener("pointerover", (event) => {
    if (isMobileCategoryRail() || event.pointerType === "touch") return;
    const submenuTrigger = event.target.closest("[data-task-context-submenu]");
    if (submenuTrigger) {
      openTaskSubContextMenu(submenuTrigger);
      return;
    }
    if (event.target.closest("[data-task-context-action]")) {
      closeTaskSubContextMenus();
    }
  });
  menu.addEventListener("focusin", (event) => {
    const submenuTrigger = event.target.closest("[data-task-context-submenu]");
    if (submenuTrigger) openTaskSubContextMenu(submenuTrigger);
  });

  document.body.append(menu);
  trigger.setAttribute("aria-expanded", "true");
  activeTaskContextMenu = { menu, trigger, submenus: [], category, taskId };
  positionTaskContextMenu(menu, trigger);
}

function toggleTaskSubContextMenu(parentButton) {
  const isOpen = activeTaskContextMenu?.submenus?.some((submenu) => submenu.parentButton === parentButton);
  if (isOpen) closeTaskSubContextMenus();
  else openTaskSubContextMenu(parentButton);
}

function openTaskSubContextMenu(parentButton) {
  if (!activeTaskContextMenu?.menu?.contains(parentButton)) return;
  const submenuId = parentButton.dataset.taskContextSubmenu;
  if (submenuId !== "insert") return;
  if (activeTaskContextMenu.submenus?.some((submenu) => submenu.parentButton === parentButton)) return;

  closeTaskSubContextMenus();
  const submenu = document.createElement("div");
  submenu.className = "app-context-menu task-context-menu task-subcontext-menu";
  submenu.setAttribute("role", "menu");
  submenu.dataset.taskSubcontext = submenuId;
  submenu.innerHTML = `
    <button type="button" role="menuitem" data-task-context-insert="location-shortcut">
      <span class="task-context-text-icon" aria-hidden="true">⌂</span><span>Location shortcut</span>
    </button>
    <button type="button" role="menuitem" data-task-context-insert="link">
      <span class="task-context-text-icon" aria-hidden="true">↗</span><span>Link</span>
    </button>
    <button type="button" role="menuitem" data-task-context-insert="special-character">
      <span class="task-context-text-icon" aria-hidden="true">§</span><span>Special character</span>
    </button>
  `;
  submenu.addEventListener("click", (event) => {
    const item = event.target.closest("[data-task-context-insert]");
    if (!item) return;
    event.preventDefault();
    event.stopPropagation();
    const insertion = item.dataset.taskContextInsert;
    const category = activeTaskContextMenu?.category;
    const taskId = activeTaskContextMenu?.taskId || "";
    if (insertion === "location-shortcut") {
      insertTaskLocationShortcut(category, taskId);
      return;
    }
    if (insertion === "link") {
      insertTaskContentLink(category, taskId);
      return;
    }
    closeTaskContextMenu();
  });
  submenu.addEventListener("pointerdown", (event) => {
    if (event.target.closest("[data-task-context-insert]")) event.preventDefault();
  });
  submenu.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeTaskSubContextMenus();
      parentButton.focus({ preventScroll: true });
    }
  });
  document.body.append(submenu);
  parentButton.setAttribute("aria-expanded", "true");
  activeTaskContextMenu.submenus = [{ menu: submenu, parentButton }];
  positionTaskSubContextMenu(submenu, parentButton);
}

function closeTaskSubContextMenus() {
  activeTaskContextMenu?.submenus?.forEach(({ menu, parentButton }) => {
    parentButton?.setAttribute("aria-expanded", "false");
    menu?.remove();
  });
  if (activeTaskContextMenu) activeTaskContextMenu.submenus = [];
}

function getTaskContentInsertionField(taskId) {
  const hookedField = activeTaskContextMenu?.taskId === taskId
    ? activeTaskContextMenu.insertionField
    : null;
  if (hookedField?.isConnected) return hookedField;
  const active = document.activeElement;
  if (
    active?.closest?.(`.task-item[data-id="${CSS.escape(taskId)}"]`) &&
    active.matches?.("[data-action='notes'], .task-title.title-editing")
  ) {
    return active;
  }
  const selectionNode = window.getSelection()?.anchorNode;
  const selectionElement = selectionNode instanceof Element ? selectionNode : selectionNode?.parentElement;
  const selectedField = selectionElement?.closest?.("[data-action='notes'], .task-title.title-editing");
  return selectedField?.closest?.(".task-item")?.dataset.id === taskId ? selectedField : null;
}

function insertTaskContentLink(category, taskId) {
  const field = getTaskContentInsertionField(taskId);
  closeTaskContextMenu();
  if (field) return insertContentLink(field);

  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  const title = taskItem?.querySelector(":scope > .task-card-surface .task-title");
  if (!category || !title) return false;
  startTaskEdit(taskId, title);
  requestAnimationFrame(() => {
    const editor = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"] .task-title.title-editing`);
    if (!editor) return;
    setContentFieldCaret(editor, getContentFieldValue(editor).length);
    insertContentLink(editor);
  });
  return true;
}

function insertTaskLocationShortcut(category, taskId, options = {}) {
  const field = options.field || getTaskContentInsertionField(taskId);
  const task = findTask(category?.tasks || [], taskId);
  if (!field || !task) return false;
  const selection = options.selection || activeTaskContextMenu?.insertionSelection || getContentFieldSelection(field);
  const suggestedName = task.title?.trim() || "task shortcut";
  const shortcutName = window.prompt("Shortcut name", suggestedName)?.trim();
  if (!shortcutName) return false;
  const address = createTaskAddress(category, taskId);
  if (options.closePalette) closeInlineCommandPalette({ restoreSelection: false });
  else closeTaskContextMenu();
  return replaceContentFieldSelection(
    field,
    `/ {${shortcutName.replace(/[{}\\]/gu, "")}} [shortcut:${address}] \\`,
    selection
  );
}

function getInlineCommandEditingField(target) {
  return target instanceof HTMLElement && target.matches("[data-action='notes'], .task-title.title-editing")
    ? target
    : null;
}

function getInlineCommandRegistry() {
  return [
    { id: "link", label: "link", icon: "↗", execute: executeInlineLinkCommand },
    { id: "audio", label: "audio recording", icon: "●", execute: executeInlineAudioCommand },
    { id: "shortcut", label: "shortcut", icon: "⌂", execute: executeInlineShortcutCommand }
  ];
}

function openInlineCommandPalette(field, slashOffset) {
  if (!(field instanceof HTMLElement)) return false;
  closeInlineCommandPalette({ restoreSelection: false });
  const menu = document.createElement("div");
  menu.className = "inline-command-palette";
  menu.setAttribute("role", "listbox");
  menu.setAttribute("aria-label", "Inline insert commands");
  document.body.append(menu);
  activeInlineCommandPalette = {
    field,
    menu,
    slashOffset: clampContentCaret(slashOffset, getContentFieldValue(field)),
    query: "",
    commands: [],
    selectedIndex: 0
  };
  refreshInlineCommandPalette();
  return true;
}

function refreshInlineCommandPalette() {
  const state = activeInlineCommandPalette;
  if (!state?.field?.isConnected || !state.menu?.isConnected) return closeInlineCommandPalette();
  const content = getContentFieldValue(state.field);
  const selection = getContentFieldSelection(state.field);
  if (selection.start !== selection.end || selection.end <= state.slashOffset || content[state.slashOffset] !== "/") {
    closeInlineCommandPalette();
    return false;
  }
  const rawQuery = content.slice(state.slashOffset + 1, selection.end);
  if (rawQuery.includes("\n") || rawQuery.includes("\\")) {
    closeInlineCommandPalette();
    return false;
  }
  state.query = rawQuery.trimStart().toLocaleLowerCase();
  state.commands = getInlineCommandRegistry().filter((command) => command.label.includes(state.query));
  state.selectedIndex = Math.max(0, Math.min(state.selectedIndex, state.commands.length - 1));
  renderInlineCommandPalette();
  positionInlineCommandPalette();
  return true;
}

function renderInlineCommandPalette() {
  const state = activeInlineCommandPalette;
  if (!state) return;
  state.menu.textContent = "";
  state.commands.forEach((command, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "inline-command-option";
    button.dataset.inlineCommand = command.id;
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", String(index === state.selectedIndex));
    const cursor = document.createElement("span");
    cursor.className = "inline-command-cursor";
    cursor.textContent = index === state.selectedIndex ? ">" : "";
    const icon = document.createElement("span");
    icon.className = "inline-command-icon";
    icon.textContent = command.icon;
    const label = document.createElement("span");
    label.className = "inline-command-label";
    label.textContent = command.label;
    button.append(cursor, icon, label);
    button.addEventListener("pointerdown", (event) => event.preventDefault());
    button.addEventListener("pointerenter", () => {
      if (!activeInlineCommandPalette) return;
      activeInlineCommandPalette.selectedIndex = index;
      updateInlineCommandPaletteSelection();
    });
    button.addEventListener("click", (event) => {
      event.preventDefault();
      executeInlineCommand(command);
    });
    state.menu.append(button);
  });
  if (!state.commands.length) {
    const empty = document.createElement("div");
    empty.className = "inline-command-empty";
    empty.textContent = "no commands";
    state.menu.append(empty);
  }
}

function updateInlineCommandPaletteSelection() {
  const state = activeInlineCommandPalette;
  if (!state) return;
  state.menu.querySelectorAll(".inline-command-option").forEach((button, index) => {
    const selected = index === state.selectedIndex;
    button.setAttribute("aria-selected", String(selected));
    const cursor = button.querySelector(".inline-command-cursor");
    if (cursor) cursor.textContent = selected ? ">" : "";
  });
}

function positionInlineCommandPalette() {
  const state = activeInlineCommandPalette;
  if (!state) return;
  const fieldStyles = getComputedStyle(state.field);
  const lineHeight = Number.parseFloat(fieldStyles.lineHeight) || Number.parseFloat(fieldStyles.fontSize) || 16;
  const slashPosition = getTextNodePositionForOffset(state.field, state.slashOffset);
  const range = document.createRange();
  range.setStart(slashPosition.node, slashPosition.offset);
  range.collapse(true);
  const caretRect = getCollapsedRangeViewportRect(range) || state.field.getBoundingClientRect();
  const characterWidth = measureMonospaceCharacterWidth(fieldStyles);
  state.menu.style.setProperty("--inline-command-row-height", `${lineHeight}px`);
  state.menu.style.setProperty("--inline-command-cell-width", `${characterWidth}px`);
  const menuRect = state.menu.getBoundingClientRect();
  const viewportBottom = getVisualViewportBottom();
  const left = Math.max(0, Math.min(window.innerWidth - menuRect.width, caretRect.left + (characterWidth * 2)));
  const top = Math.max(0, Math.min(viewportBottom - menuRect.height, caretRect.top));
  state.menu.style.left = `${left}px`;
  state.menu.style.top = `${top}px`;
}

function measureMonospaceCharacterWidth(styles) {
  if (!notesMeasureContext) notesMeasureContext = document.createElement("canvas").getContext("2d");
  notesMeasureContext.font = styles.font || `${styles.fontWeight} ${styles.fontSize} ${styles.fontFamily}`;
  return Math.max(1, notesMeasureContext.measureText("0").width);
}

function handleInlineCommandPaletteKeydown(event) {
  const state = activeInlineCommandPalette;
  if (!state) return false;
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (state.commands.length) {
      const delta = event.key === "ArrowDown" ? 1 : -1;
      state.selectedIndex = (state.selectedIndex + delta + state.commands.length) % state.commands.length;
      updateInlineCommandPaletteSelection();
      state.menu.querySelector(`[data-inline-command="${CSS.escape(state.commands[state.selectedIndex].id)}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return true;
  }
  if (event.key === "Enter") {
    event.preventDefault();
    event.stopImmediatePropagation();
    const command = state.commands[state.selectedIndex];
    if (command) executeInlineCommand(command);
    return true;
  }
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopImmediatePropagation();
    closeInlineCommandPalette();
    return true;
  }
  return false;
}

function executeInlineCommand(command) {
  return command?.execute?.(activeInlineCommandPalette) || false;
}

function getInlineCommandReplacementSelection(state = activeInlineCommandPalette) {
  if (!state) return null;
  const caret = getContentFieldSelection(state.field).end;
  return { start: state.slashOffset, end: caret };
}

function executeInlineLinkCommand(state) {
  const selection = getInlineCommandReplacementSelection(state);
  const field = state?.field;
  if (!field || !selection) return false;
  closeInlineCommandPalette({ restoreSelection: false });
  replaceContentFieldSelection(field, "", selection);
  return insertContentLink(field);
}

function executeInlineAudioCommand(state) {
  const selection = getInlineCommandReplacementSelection(state);
  const field = state?.field;
  if (!field || !selection) return false;
  closeInlineCommandPalette({ restoreSelection: false });
  return replaceContentFieldSelection(field, "/ {audio recording} [audio] \\", selection);
}

function executeInlineShortcutCommand(state) {
  const selection = getInlineCommandReplacementSelection(state);
  const field = state?.field;
  const taskItem = field?.closest(".task-item");
  const taskId = taskItem?.dataset.id || "";
  const category = getTaskCategoryFromElement(taskItem);
  if (!field || !selection || !category || !taskId) return false;
  return insertTaskLocationShortcut(category, taskId, { field, selection, closePalette: true });
}

function closeInlineCommandPalette(options = {}) {
  const state = activeInlineCommandPalette;
  if (!state) return false;
  activeInlineCommandPalette = null;
  state.menu?.remove();
  if (options.restoreSelection !== false && state.field?.isConnected) {
    focusWithoutScrolling(state.field);
    const caret = getContentFieldSelection(state.field).end;
    setContentFieldCaret(state.field, caret);
  }
  return true;
}

function preserveActiveNotesEditorForTaskContextMenu() {
  const activeNotes = document.activeElement?.matches?.("[data-action='notes']")
    ? document.activeElement
    : null;
  if (!activeNotes) return false;

  suppressMobileEditorVisibility(900);
  rememberContentCaretForNotes(activeNotes, { save: false });
  resizeNotesField(activeNotes);
  syncContentRenderForNotes(activeNotes);
  const taskItem = activeNotes.closest(".task-item");
  const taskId = taskItem?.dataset.id;
  if (!taskItem || !taskId) return false;
  const category = getTaskCategoryFromElement(taskItem);
  if (!category) return false;
  const mutationAt = Date.now();
  const noteSectionId = activeNotes.dataset.noteSectionId || "notes";
  updateTask(category, taskId, (task) => {
    setTaskNotesContent(task, noteSectionId, getContentFieldValue(activeNotes));
    touchTask(task, mutationAt);
  });
  if (taskId) markTaskContentEdited(taskId, mutationAt);
  saveState();
  return true;
}

function closeTaskContextMenu() {
  if (!activeTaskContextMenu) return;
  const insertionField = activeTaskContextMenu.insertionField;
  const insertionSelection = activeTaskContextMenu.insertionSelection;
  closeTaskSubContextMenus();
  activeTaskContextMenu.trigger?.setAttribute("aria-expanded", "false");
  activeTaskContextMenu.menu?.remove();
  activeTaskContextMenu = null;
  if (insertionField?.isConnected) {
    focusWithoutScrolling(insertionField);
    if (insertionSelection) {
      setContentFieldSelection(insertionField, insertionSelection.start, insertionSelection.end);
    }
  }
}

function isTaskMaximized(taskId = "") {
  if (!maximizedTaskView || maximizedTaskView.categoryId !== appState.activeCategoryId) return false;
  return taskId ? maximizedTaskView.taskId === taskId : true;
}

function maximizeTaskView(category, taskId) {
  const task = findTask(category?.tasks || [], taskId);
  if (!task || category.id !== appState.activeCategoryId) return false;
  cancelMobileDsmGlide();
  cancelDsmNavigationAnimation();
  closeTaskContextMenu();
  maximizedTaskView = {
    categoryId: category.id,
    taskId,
    timelinePosition: getStoredDsmTimelinePosition(),
    focusedElement: { ...normalizeFocusedElement(appState.focusedElement, appState.activeTaskId) }
  };
  const openedTask = !task.notesOpen;
  if (openedTask) {
    rebaseTopRootedTaskForStructuralChange(taskId);
    task.notesOpen = true;
    task.notesFieldOpen = true;
  }
  rememberFocusedTaskForCategory(category.id, taskId);
  appState.focusedElement = { type: "task", taskId };
  if (openedTask) saveAndRender();
  else saveViewAndRender();
  return true;
}

function restoreMaximizedTaskView(options = {}) {
  if (!maximizedTaskView) return false;
  const previous = maximizedTaskView;
  cancelMobileDsmGlide();
  cancelDsmNavigationAnimation();
  closeTaskContextMenu();
  let taskStateChanged = false;
  if (previous.categoryId === appState.activeCategoryId) {
    appState.dsmTimelinePositions ||= {};
    appState.dsmTimelinePositions[previous.categoryId] = Math.max(0, Number(previous.timelinePosition) || 0);
    if (options.open === false) {
      rebaseTopRootedTaskForStructuralChange(previous.taskId);
      const category = getActiveCategory();
      updateTask(category, previous.taskId, (task) => {
        task.notesOpen = false;
        resetTaskActiveMenuOnCollapse(task);
        touchTask(task);
      });
      taskStateChanged = true;
    }
    appState.focusedElement = previous.focusedElement?.type
      ? previous.focusedElement
      : { type: "task", taskId: previous.taskId };
  }
  maximizedTaskView = null;
  if (taskStateChanged) saveAndRender();
  else saveViewAndRender();
  return true;
}

function getTaskCardStateIndex(taskId, task = findTask(getActiveCategory()?.tasks || [], taskId)) {
  if (isTaskMaximized(taskId)) return 2;
  return task?.notesOpen ? 1 : 0;
}

function setTaskCardState(category, taskId, index) {
  const task = findTask(category?.tasks || [], taskId);
  const nextIndex = Math.max(0, Math.min(2, Number(index) || 0));
  if (!task || nextIndex === getTaskCardStateIndex(taskId, task)) return false;
  if (nextIndex === 2) return maximizeTaskView(category, taskId);
  if (isTaskMaximized(taskId)) return restoreMaximizedTaskView({ open: nextIndex === 1 });

  rebaseTopRootedTaskForStructuralChange(taskId);
  updateTask(category, taskId, (nextTask) => {
    nextTask.notesOpen = nextIndex === 1;
    if (nextTask.notesOpen && nextTask.notesFieldOpen === undefined) {
      nextTask.notesFieldOpen = Boolean(nextTask.notes);
    }
    if (!nextTask.notesOpen) resetTaskActiveMenuOnCollapse(nextTask);
    touchTask(nextTask);
  });
  pendingMobileTaskCameraBehavior = "auto";
  saveAndRender();
  return true;
}

function refreshTaskCardStateControl(button, index) {
  const state = ["closed", "open", "maximized"][index] || "closed";
  button.dataset.taskCardState = state;
  button.classList.toggle("closed", state === "closed");
  button.classList.toggle("open", state === "open");
  button.classList.toggle("maximized", state === "maximized");
  button.innerHTML = getTaskCardStateIconMarkup(state);
  button.setAttribute("aria-label", `Task display state: ${state}`);
  button.setAttribute("aria-expanded", String(state !== "closed"));
}

function attachTaskCardStateWheel(button, category, taskId) {
  if (!taskCardStateWheelReady || button.indexedWheelSelector) return;
  button.indexedWheelSelector = new IndexedWheelSelector(button, {
    values: ["closed", "open", "maximized"],
    loop: false,
    openOnDrag: false,
    syncItemHeightToElement: true,
    mobileTapPins: false,
    autoDismissAfterSettle: true,
    autoDismissDelay: 100,
    getIndex: () => getTaskCardStateIndex(taskId),
    setIndex: (index) => {
      button.dataset.pendingTaskCardStateIndex = String(index);
      refreshTaskCardStateControl(button, index);
    },
    renderValue: (state) => getTaskCardStateIconMarkup(state),
    onTap: () => {
      const currentIndex = getTaskCardStateIndex(taskId);
      setTaskCardState(category, taskId, currentIndex === 2 ? 1 : currentIndex === 1 ? 0 : 1);
    },
    onDragEnd: () => suppressIndexedWheelButtonClick(button),
    onSettle: () => {
      const index = Number(button.dataset.pendingTaskCardStateIndex);
      delete button.dataset.pendingTaskCardStateIndex;
      if (Number.isFinite(index)) setTaskCardState(category, taskId, index);
    }
  });
  button.addEventListener("keydown", (event) => {
    if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    button.indexedWheelSelector.stepBy(event.key === "ArrowUp" ? -1 : 1, {
      autoDismissAfterSettle: true,
      autoDismissDelay: 100
    });
  });
}

function attachTaskCardStateWheels() {
  list?.querySelectorAll(".mobile-task-card-toggle.task-card-state-iws").forEach((button) => {
    const item = button.closest(".task-item");
    if (!item) return;
    attachTaskCardStateWheel(button, getTaskCategoryFromElement(item), item.dataset.id);
  });
}

function applyMaximizedTaskDomState() {
  const categorySidebar = document.querySelector(".category-sidebar");
  const maximizedItem = maximizedTaskView
    ? list?.querySelector(`.task-item[data-id="${CSS.escape(maximizedTaskView.taskId)}"]`)
    : null;
  const valid = Boolean(
    maximizedTaskView &&
    maximizedTaskView.categoryId === appState.activeCategoryId &&
    maximizedItem
  );
  if (!valid) maximizedTaskView = null;
  document.body.classList.toggle("task-maximized-view", valid);
  mobilePullHeader?.toggleAttribute("inert", valid);
  categorySidebar?.toggleAttribute("inert", valid);
  list?.querySelectorAll(".task-item").forEach((item) => {
    const isMaximized = valid && item.dataset.id === maximizedTaskView.taskId;
    const isMaximizedAncestor = valid && item !== maximizedItem && item.contains(maximizedItem);
    item.classList.toggle("task-maximized", isMaximized);
    item.toggleAttribute("inert", valid && !isMaximized && !isMaximizedAncestor);
  });
  if (!valid) return false;
  const item = maximizedItem;
  item?.querySelector(":scope > .subtask-form")?.toggleAttribute("inert", true);
  item?.querySelector(":scope > .subtask-list")?.toggleAttribute("inert", true);
  return true;
}

function applyMaximizedTaskScrollDelta(delta) {
  if (!isTaskMaximized() || !Number.isFinite(delta) || Math.abs(delta) < 0.01) return false;
  const item = list?.querySelector(`.task-item[data-id="${CSS.escape(maximizedTaskView.taskId)}"]`);
  const slot = item?.querySelector(":scope > .task-card-surface .task-menu-member-front > .task-menu-widget-slot");
  if (slot instanceof HTMLElement) {
    const maxTop = Math.max(0, slot.scrollHeight - slot.clientHeight);
    slot.scrollTop = Math.max(0, Math.min(maxTop, slot.scrollTop + delta));
    saveTaskWidgetFrameScrollPosition(slot);
  }
  return true;
}

function closeContextMenusOutsideFocus(target) {
  if (activeContentLinkEditor && !activeContentLinkEditor.element.contains(target)) {
    closeContentLinkEditor(false);
  }
  if (activeTaskContextMenu && !isTaskContextMenuFamilyTarget(target)) {
    closeTaskContextMenu();
  }

  if (globalMenu && !globalMenu.hidden &&
      !isGlobalContextMenuFamilyTarget(target)) {
    closeGlobalMenu();
  }

  if (titleMenu && !titleMenu.hidden &&
      !titleMenu.contains(target) &&
      !titleMenuToggle?.contains(target)) {
    closeTitleMenu();
  }
}

function isTaskContextMenuFamilyTarget(target) {
  if (!activeTaskContextMenu) return false;
  return Boolean(
    activeTaskContextMenu.menu?.contains(target) ||
    activeTaskContextMenu.trigger?.contains(target) ||
    activeTaskContextMenu.submenus?.some(({ menu, parentButton }) => menu?.contains(target) || parentButton?.contains(target))
  );
}

function suppressMobileEditorVisibility(duration = 500) {
  mobileEditorVisibilitySuppressedUntil = Math.max(
    mobileEditorVisibilitySuppressedUntil,
    Date.now() + duration
  );
}

function preserveTaskContextMenuAnchor() {
  if (!activeTaskContextMenu || !list?.contains(activeTaskContextMenu.trigger)) return;
  const { menu, trigger } = activeTaskContextMenu;
  positionTaskContextMenu(menu, trigger);
  activeTaskContextMenu.submenus?.forEach(({ menu: submenu, parentButton }) => {
    positionTaskSubContextMenu(submenu, parentButton);
  });
}

function positionTaskContextMenu(menu, trigger) {
  if (!menu?.isConnected || !trigger?.isConnected || !list?.contains(trigger)) {
    closeTaskContextMenu();
    return;
  }
  const triggerRect = trigger.getBoundingClientRect();
  const menuRect = menu.getBoundingClientRect();
  const listRect = list.getBoundingClientRect();
  const viewportBottom = getVisualViewportBottom();
  if (
    triggerRect.bottom < listRect.top ||
    triggerRect.top > Math.min(listRect.bottom, viewportBottom) ||
    triggerRect.right < listRect.left ||
    triggerRect.left > listRect.right
  ) {
    closeTaskContextMenu();
    return;
  }
  const left = Math.max(8, Math.min(window.innerWidth - menuRect.width - 8, triggerRect.right - menuRect.width));
  const top = Math.max(8, Math.min(viewportBottom - menuRect.height - 8, triggerRect.bottom + 5));
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
}

function positionTaskSubContextMenu(menu, parentButton) {
  if (!menu?.isConnected || !parentButton?.isConnected || !activeTaskContextMenu?.menu?.contains(parentButton)) {
    closeTaskSubContextMenus();
    return;
  }
  positionCascadingSubContextMenu(menu, parentButton);
}

function setFocusedTask(categoryId, taskId, options = {}) {
  if (!categoryId || !taskId) return;
  const activeSubtaskInput = document.activeElement?.matches?.(".subtask-form input")
    ? document.activeElement
    : null;
  const activeSubtaskTaskId = activeSubtaskInput?.closest(".task-item")?.dataset.id || "";
  if (activeSubtaskInput && activeSubtaskTaskId !== taskId) activeSubtaskInput.blur();
  const shouldSnapCamera = options.snapCamera !== false;
  if (categoryRailReturnTarget && categoryRailReturnTarget.categoryId !== categoryId) {
    categoryRailReturnTarget = null;
  }
  const nextElement = { type: "task", taskId };
  const memoryChanged = rememberFocusedTaskForCategory(categoryId, taskId);
  if (isSameFocusedElement(appState.focusedElement, nextElement)) {
    if (memoryChanged) saveViewState();
    if (shouldSnapCamera) scheduleMobileTaskCamera(taskId);
    return;
  }

  appState.focusedElement = nextElement;
  saveViewState();
  updateFocusedTaskVisuals();
  if (shouldSnapCamera) scheduleMobileTaskCamera(taskId);
}

function setFocusedCategory(categoryId, options = {}) {
  if (!categoryId) return;

  const nextElement = { type: "category", taskId: categoryId };
  const categoryChanged = appState.activeCategoryId !== categoryId;
  if (categoryChanged) {
    saveCurrentTaskDraft();
    appState.activeCategoryId = categoryId;
    resetTaskDeckCamera();
  }

  appState.focusedElement = nextElement;
  saveViewState();

  if (options.render === false) {
    updateFocusedTaskVisuals();
    return;
  }

  if (categoryChanged) {
    saveViewAndRender();
  } else {
    renderCategories();
    updateFocusedTaskVisuals();
  }
}

function setFocusedCrControl(controlId) {
  if (!controlId) return;
  const nextElement = { type: "crControl", taskId: controlId };
  if (isSameFocusedElement(appState.focusedElement, nextElement)) return;

  appState.focusedElement = nextElement;
  saveViewState();
  updateFocusedTaskVisuals();
}

function setFocusedCategoryTitleControl(controlId) {
  if (!controlId) return;
  const nextElement = { type: "categoryTitleControl", taskId: controlId };
  if (isSameFocusedElement(appState.focusedElement, nextElement)) return;

  appState.focusedElement = nextElement;
  saveViewState();
  updateFocusedTaskVisuals();
}

function resetTaskDeckCamera() {
  setDeferredBottomScrollGap(0);
  setMobileCategoryTitlePull(0);
  mobileTaskDeckLastScrollTop = 0;
  dsmProjection = null;
  mobileIndentAlignmentTaskId = "";
  mobileIndentFocusPriorityTaskId = "";
  resetTaskPaneScrollPosition({ horizontal: true });
}

function setFocusedSubtaskTextbox(categoryId, taskId) {
  if (!categoryId || !taskId) return;
  taskEditModeState = null;
  clearTaskEditModeFeatureMarkers();
  const nextElement = { type: "subtaskInput", taskId };
  const memoryChanged = rememberFocusedTaskForCategory(categoryId, taskId);
  if (isSameFocusedElement(appState.focusedElement, nextElement)) {
    if (memoryChanged) saveViewState();
    scheduleMobileTaskCamera(taskId);
    return;
  }

  appState.focusedElement = nextElement;
  saveViewState();
  updateFocusedTaskVisuals();
  scheduleMobileTaskCamera(taskId);
}

function setFocusedTaskInput() {
  taskEditModeState = null;
  clearTaskEditModeFeatureMarkers();
  neutralizeMobileIdleNotesEditors();
  const nextElement = { type: "taskInput", taskId: appState.activeCategoryId || "" };
  if (isSameFocusedElement(appState.focusedElement, nextElement)) return;

  appState.focusedElement = nextElement;
  saveViewState();
  updateFocusedTaskVisuals();
}

function isSameFocusedElement(first, second) {
  return first?.type === second?.type && first?.taskId === second?.taskId;
}

function rememberFocusedTaskForCategory(categoryId, taskId) {
  const category = appState.categories.find((item) => item.id === categoryId);
  if (!category || !taskId || !findTask(category.tasks || [], taskId)) return false;

  const childMemoryChanged = rememberFocusedChildTaskForAncestors(category, taskId);
  appState.categoryFocusedTaskIds = normalizeCategoryFocusedTaskIds(appState.categoryFocusedTaskIds, appState.categories);
  if (appState.categoryFocusedTaskIds[categoryId] === taskId) return childMemoryChanged;
  appState.categoryFocusedTaskIds[categoryId] = taskId;
  return true;
}

function rememberFocusedChildTaskForAncestors(category, taskId) {
  const path = getTaskPath(category?.tasks || [], taskId);
  if (path.length <= 1) return false;

  let changed = false;
  path.slice(0, -1).forEach((ancestor) => {
    if (ancestor.lastFocusedChildTaskId === taskId) return;
    ancestor.lastFocusedChildTaskId = taskId;
    changed = true;
  });
  return changed;
}

function getTaskPath(tasks, taskId, path = []) {
  for (const task of tasks || []) {
    const nextPath = [...path, task];
    if (task.id === taskId) return nextPath;
    const childPath = getTaskPath(task.subtasks || [], taskId, nextPath);
    if (childPath.length) return childPath;
  }
  return [];
}

function getFocusedTaskId() {
  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  return focusedElement.type === "task" || focusedElement.type === "subtaskInput" ? focusedElement.taskId || "" : "";
}

function updateFocusedTaskVisuals() {
  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  list.querySelectorAll(".archive-bar").forEach((bar) => {
    bar.classList.toggle("archive-focused", focusedElement.type === "archive" && bar.dataset.archiveId === focusedElement.taskId);
  });
  [globalMenuToggle, sidebarCollapse, addCategoryButton].forEach((control) => {
    control?.classList.toggle(
      "cr-control-focused",
      focusedElement.type === "crControl" && focusedElement.taskId === control.id
    );
  });
  categoryList.querySelectorAll(".category-tab").forEach((item) => {
    item.classList.toggle("category-focused", shouldShowCategoryFocus(item.dataset.id));
  });
  list.querySelectorAll(".task-item.task-focused").forEach((item) => {
    item.classList.toggle("task-focused", focusedElement.type === "task" && item.dataset.id === focusedElement.taskId);
  });
  list.querySelectorAll(".subtask-form.subtask-input-focused").forEach((form) => {
    form.classList.toggle(
      "subtask-input-focused",
      focusedElement.type === "subtaskInput" && form.closest(".task-item")?.dataset.id === focusedElement.taskId
    );
  });
  taskForms.forEach((form) => {
    form.classList.toggle(
      "task-input-focused",
      focusedElement.type === "taskInput" && focusedElement.taskId === appState.activeCategoryId
    );
  });
  [
    [categoryColorToggle, "tile"],
    [activeCategoryTitle, "title"],
    ...[...(categoryTitlePilltabs?.querySelectorAll("[data-category-pilltab]") || [])]
      .map((tab) => [tab, `pilltab:${tab.dataset.categoryPilltab}`]),
    [titleMenuToggle, "context"]
  ].forEach(([control, controlId]) => {
    control?.classList.toggle(
      "category-title-control-focused",
      focusedElement.type === "categoryTitleControl" && focusedElement.taskId === controlId
    );
  });

  if (focusedElement.type === "task" && focusedElement.taskId) {
    const activeItem = list.querySelector(`.task-item[data-id="${CSS.escape(focusedElement.taskId)}"]`);
    activeItem?.classList.add("task-focused");
    return;
  }

  if (focusedElement.type === "subtaskInput" && focusedElement.taskId) {
    const activeForm = list.querySelector(
      `.task-item[data-id="${CSS.escape(focusedElement.taskId)}"] > .subtask-form`
    );
    activeForm?.classList.add("subtask-input-focused");
  }

  if (focusedElement.type === "taskInput" && focusedElement.taskId === appState.activeCategoryId) {
    taskForms.forEach((form) => form.classList.add("task-input-focused"));
  }
}

function isFocusedCategory(categoryId) {
  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  return focusedElement.type === "category" && focusedElement.taskId === categoryId;
}

function shouldShowCategoryFocus(categoryId) {
  if (categoryMoveState) return categoryId === appState.activeCategoryId;
  return isFocusedCategory(categoryId);
}

function startCategoryMoveMode(categoryId, mode = "keyboard") {
  const index = appState.categories.findIndex((category) => category.id === categoryId);
  if (index < 0) return;
  keyboardMoveState = null;
  if (isMobileCategoryRail()) {
    categoryMoveRestoreAddPullOpen = mobileCategoryAddPullOpen;
    setMobileCategoryAddPull(false);
  } else {
    categoryMoveRestoreAddPullOpen = null;
  }
  document.querySelectorAll(".keyboard-move-indicator").forEach((indicator) => indicator.remove());
  categoryMoveState = {
    categoryId,
    slotIndex: index,
    mode
  };
  appState.focusedElement = { type: "category", taskId: categoryId };
  saveViewState();
  renderCategories();
}

function moveCategoryCaret(direction) {
  if (!categoryMoveState) return;
  const maxIndex = appState.categories.length;
  const sourceIndex = appState.categories.findIndex((category) => category.id === categoryMoveState.categoryId);
  const currentIndex = categoryMoveState.slotIndex;
  let nextIndex = Math.max(0, Math.min(maxIndex, currentIndex + direction));
  if (sourceIndex >= 0) {
    if (direction > 0 && currentIndex === sourceIndex) {
      nextIndex = Math.min(maxIndex, sourceIndex + 2);
    } else if (direction < 0 && currentIndex === sourceIndex + 1) {
      nextIndex = Math.max(0, sourceIndex - 1);
    }
  }
  categoryMoveState.slotIndex = nextIndex;
  refreshCategoryMoveOriginalState();
  renderCategoryMoveCaret();
  flashMoveControl(direction < 0 ? "previous" : "next");
}

function jumpCategoryMoveCaretToEdge(direction) {
  if (!categoryMoveState) return;
  categoryMoveState.slotIndex = direction > 0 ? appState.categories.length : 0;
  refreshCategoryMoveOriginalState();
  renderCategoryMoveCaret();
  flashMoveControl(direction < 0 ? "previous" : "next");
}

function refreshCategoryMoveOriginalState() {
  if (!categoryMoveState) return;
  const row = categoryList.querySelector(`.category-row[data-id="${CSS.escape(categoryMoveState.categoryId)}"]`);
  row?.classList.toggle("category-moving-original", isCategoryMoveAtOriginalSlot(categoryMoveState.categoryId));
}

function isCategoryMoveAtOriginalSlot(categoryId) {
  if (!categoryMoveState || categoryMoveState.categoryId !== categoryId) return false;
  const sourceIndex = appState.categories.findIndex((category) => category.id === categoryId);
  return sourceIndex >= 0 &&
    (categoryMoveState.slotIndex === sourceIndex || categoryMoveState.slotIndex === sourceIndex + 1);
}

function commitCategoryMove() {
  if (!categoryMoveState) return;
  const sourceIndex = appState.categories.findIndex((category) => category.id === categoryMoveState.categoryId);
  if (sourceIndex < 0) {
    cancelCategoryMove();
    return;
  }
  const [category] = appState.categories.splice(sourceIndex, 1);
  let targetIndex = Math.max(0, Math.min(appState.categories.length, categoryMoveState.slotIndex));
  if (sourceIndex < targetIndex) targetIndex -= 1;
  appState.categories.splice(targetIndex, 0, category);
  markCategoryOrderEdited();
  categoryMoveFadeId = category.id;
  categoryMoveState = null;
  restoreCategoryMoveAddPull();
  appState.focusedElement = { type: "category", taskId: appState.activeCategoryId };
  saveAndRender();
  window.setTimeout(() => {
    if (categoryMoveFadeId === category.id) {
      categoryMoveFadeId = "";
      renderCategories();
    }
  }, 650);
}

function cancelCategoryMove() {
  categoryMoveState = null;
  restoreCategoryMoveAddPull();
  document.querySelector(".category-move-indicator")?.remove();
  renderCategories();
}

function restoreCategoryMoveAddPull() {
  if (categoryMoveRestoreAddPullOpen === null) return;
  const shouldRestore = categoryMoveRestoreAddPullOpen;
  categoryMoveRestoreAddPullOpen = null;
  setMobileCategoryAddPull(shouldRestore);
}

function getCategoryMoveRows() {
  return [...categoryList.querySelectorAll(".category-row:not(.category-reserved-row)")];
}

function renderCategoryMoveCaret() {
  document.querySelector(".category-move-indicator")?.remove();
  if (!categoryMoveState) return;
  const rows = getCategoryMoveRows();
  if (!rows.length) return;
  categoryMoveState.slotIndex = Math.max(0, Math.min(rows.length, categoryMoveState.slotIndex));
  if (isCategoryMoveAtOriginalSlot(categoryMoveState.categoryId)) {
    const movingRow = categoryList.querySelector(
      `.category-row[data-id="${CSS.escape(categoryMoveState.categoryId)}"]`
    );
    revealCategoryMoveTarget(movingRow?.querySelector(".category-swatch") || movingRow);
    return;
  }
  const indicator = document.createElement("div");
  indicator.className = "category-move-indicator";
  indicator.style.setProperty("--category-color", "var(--accent)");
  const reference = rows[categoryMoveState.slotIndex] || null;
  categoryList.insertBefore(indicator, reference);
  revealCategoryMoveTarget(indicator);
}

function revealCategoryMoveTarget(element) {
  if (!element) return;
  if (!isMobileCategoryRail()) {
    scrollFocusedElementIntoView(element);
    return;
  }

  window.requestAnimationFrame(() => {
    if (!element.isConnected || !categoryList.contains(element)) return;
    const listRect = categoryList.getBoundingClientRect();
    const elementRect = element.getBoundingClientRect();
    const addFrame = document.querySelector(".mobile-category-add-layer");
    const controlFrame = document.querySelector(".mobile-category-actions");
    const addFrameRect = addFrame?.getBoundingClientRect();
    const controlFrameRect = controlFrame?.getBoundingClientRect();
    const tile = categoryList.querySelector(".category-swatch");
    const tileWidth = tile?.getBoundingClientRect().width || 29;
    const listGap = Number.parseFloat(getComputedStyle(categoryList).columnGap) || 0;
    const buffer = Math.ceil(tileWidth + listGap);
    const leftOcclusion = mobileCategoryAddPullOpen && addFrameRect
      ? Math.max(listRect.left, addFrameRect.right)
      : listRect.left;
    const leftLimit = leftOcclusion + buffer;
    const rightLimit = Math.min(listRect.right, controlFrameRect?.left ?? listRect.right) - buffer;
    let scrollDelta = 0;

    if (elementRect.left < leftLimit) {
      scrollDelta = elementRect.left - leftLimit;
    } else if (elementRect.right > rightLimit) {
      scrollDelta = elementRect.right - rightLimit;
    }

    if (Math.abs(scrollDelta) < 1) return;
    categoryList.scrollTo({
      left: categoryList.scrollLeft + scrollDelta,
      behavior: "smooth"
    });
  });
}

function getCategoryMoveColor() {
  const category = appState.categories.find((item) => item.id === categoryMoveState?.categoryId);
  return category?.color || "var(--accent)";
}

function renderCategoryMoveControls() {
  const active = Boolean(categoryMoveState);
  document.body.classList.toggle("category-move-active", active);
  if (!active) {
    categoryMoveControls?.remove();
    categoryMoveControls = null;
    return;
  }

  const orientation = categoryMoveState.mode === "mobile" || isMobileCategoryRail() ? "horizontal" : "vertical";
  if (!categoryMoveControls || categoryMoveControls.dataset.orientation !== orientation) {
    categoryMoveControls?.remove();
    categoryMoveControls = document.createElement("div");
    categoryMoveControls.className = "mobile-task-move-controls category-move-controls";
    categoryMoveControls.dataset.orientation = orientation;
    categoryMoveControls.setAttribute("role", "toolbar");
    categoryMoveControls.setAttribute("aria-label", "Move category");
    const previousIconClass = orientation === "horizontal" ? "move-left-icon" : "move-up-icon";
    const nextIconClass = orientation === "horizontal" ? "move-right-icon" : "";
    categoryMoveControls.innerHTML = `
      <button type="button" data-category-move="-1" data-move-button="previous" aria-label="Previous position" title="Previous position">${iconSvg("arrow-down", previousIconClass)}</button>
      <button type="button" data-category-move="1" data-move-button="next" aria-label="Next position" title="Next position">${iconSvg("arrow-down", nextIconClass)}</button>
      <button type="button" class="mobile-task-move-confirm" data-category-move="confirm" aria-label="Move here" title="Move here">${iconSvg("check")}</button>
      <button type="button" class="mobile-task-move-cancel" data-category-move="cancel" aria-label="Cancel move" title="Cancel move">${iconSvg("x")}</button>
    `;
    categoryMoveControls.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category-move]");
      if (!button) return;
      const action = button.dataset.categoryMove;
      if (action === "confirm") {
        commitCategoryMove();
      } else if (action === "cancel") {
        cancelCategoryMove();
      } else {
        moveCategoryCaret(Number(action));
      }
    });
    document.body.append(categoryMoveControls);
  }
}

function flashMoveControl(buttonKey) {
  const button = categoryMoveControls?.querySelector(`[data-move-button="${buttonKey}"]`) ||
    mobileTaskMoveControls?.querySelector(`[data-mobile-move="${buttonKey === "next" ? "1" : "-1"}"]`);
  if (!button) return;
  button.classList.add("move-button-flash");
  window.setTimeout(() => button.classList.remove("move-button-flash"), 160);
}

function toggleFocusedItemMoveMode() {
  if (categoryMoveState) {
    commitCategoryMove();
    return;
  }

  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  if (focusedElement.type === "category") {
    const category = appState.categories.find((item) => item.id === focusedElement.taskId);
    if (category) startCategoryMoveMode(category.id, isMobileCategoryRail() ? "mobile" : "keyboard");
    return;
  }

  toggleKeyboardMoveMode();
}

function toggleKeyboardMoveMode() {
  if (keyboardMoveState) {
    commitKeyboardMove();
    return;
  }

  startKeyboardMoveMode();
}

function startKeyboardMoveMode() {
  if (isReservedCategoryActive()) return;
  if (categoryMoveState) cancelCategoryMove();

  const category = getActiveCategory();
  const focusedTaskId = getUsableFocusedTaskId(category);
  if (!focusedTaskId) return;
  if (findTask(category.tasks, focusedTaskId)?.archived) return;

  const parentId = getTaskParentId(category.tasks, focusedTaskId);
  rememberFocusedTaskForCategory(category.id, focusedTaskId);
  keyboardMoveState = {
    categoryId: category.id,
    taskId: focusedTaskId,
    sourceParentId: parentId || "",
    slotKey: createKeyboardMoveSlotKey(parentId || "", getTaskIndexInParent(category, focusedTaskId))
  };
  appState.focusedElement = { type: "task", taskId: focusedTaskId };
  saveViewState();
  render();
}

function startMobileTaskMove(category, taskId) {
  const task = findTask(category?.tasks || [], taskId);
  if (!isMobileCategoryRail() || isReservedCategoryActive() || !task || task.archived) return;
  if (categoryMoveState) cancelCategoryMove();

  const parentId = getTaskParentId(category.tasks, taskId) || "";
  rememberFocusedTaskForCategory(category.id, taskId);
  keyboardMoveState = {
    categoryId: category.id,
    taskId,
    sourceParentId: parentId,
    slotKey: createKeyboardMoveSlotKey(parentId, getTaskIndexInParent(category, taskId)),
    mode: "mobile"
  };
  appState.focusedElement = { type: "task", taskId };
  saveViewState();
  render();
}

function renderMobileTaskMoveControls() {
  const active = Boolean(keyboardMoveState);
  document.body.classList.toggle("mobile-task-move-active", active);
  if (!active) {
    mobileTaskMoveControls?.remove();
    mobileTaskMoveControls = null;
    return;
  }

  if (!mobileTaskMoveControls) {
    mobileTaskMoveControls = document.createElement("div");
    mobileTaskMoveControls.className = "mobile-task-move-controls";
    mobileTaskMoveControls.setAttribute("role", "toolbar");
    mobileTaskMoveControls.setAttribute("aria-label", "Move task");
    mobileTaskMoveControls.innerHTML = `
      <button type="button" data-mobile-move="-1" aria-label="Previous position" title="Previous position">${iconSvg("arrow-down", "move-up-icon")}</button>
      <button type="button" data-mobile-move="1" aria-label="Next position" title="Next position">${iconSvg("arrow-down")}</button>
      <button type="button" class="mobile-task-move-confirm" data-mobile-move="confirm" aria-label="Move here" title="Move here">${iconSvg("check")}</button>
      <button type="button" class="mobile-task-move-cancel" data-mobile-move="cancel" aria-label="Cancel move" title="Cancel move">${iconSvg("x")}</button>
    `;
    mobileTaskMoveControls.addEventListener("click", (event) => {
      const button = event.target.closest("[data-mobile-move]");
      if (!button) return;
      const action = button.dataset.mobileMove;
      if (action === "confirm") {
        commitKeyboardMove();
      } else if (action === "cancel") {
        cancelKeyboardMove();
      } else {
        moveKeyboardCaret(Number(action));
      }
    });
    document.body.append(mobileTaskMoveControls);
  }
}

function getUsableFocusedTaskId(category) {
  if (!category || !Array.isArray(category.tasks)) return "";
  const focusedTaskId = getFocusedTaskId();
  if (focusedTaskId && findTask(category.tasks, focusedTaskId)) {
    return focusedTaskId;
  }

  const firstTask = getFirstVisibleTask(category.tasks);
  if (firstTask) rememberFocusedTaskForCategory(category.id, firstTask.id);
  appState.focusedElement = firstTask ? { type: "task", taskId: firstTask.id } : { type: "task", taskId: "" };
  return appState.focusedElement.taskId;
}

function getFirstVisibleTask(tasks) {
  for (const task of tasks || []) {
    return task;
  }
  return null;
}

function handleTaskNavigationKey(event) {
  if (keyboardMoveState) return false;
  if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Enter", " ", "Delete"].includes(event.key)) return false;
  if (
    ["ArrowUp", "ArrowDown"].includes(event.key) &&
    event.target instanceof Element &&
    event.target.matches(".mobile-task-card-toggle.task-card-state-iws")
  ) {
    event.preventDefault();
    event.stopPropagation();
    event.target.indexedWheelSelector?.stepBy(event.key === "ArrowUp" ? -1 : 1, {
      autoDismissAfterSettle: true,
      autoDismissDelay: 100
    });
    return true;
  }
  if (handleNewTaskEnterWheelNavigationKey(event)) return true;
  if (handleCategoryTitleRowNavigationKey(event)) return true;
  if (handleTaskMenuRibbonNavigationKey(event)) return true;
  if (handleArrowNavigableTextInputHorizontalKey(event)) return true;
  const isModifiedHorizontalNavigation =
    (event.ctrlKey || event.shiftKey) &&
    !event.altKey &&
    !event.metaKey &&
    (event.key === "ArrowLeft" || event.key === "ArrowRight");
  if (!isModifiedHorizontalNavigation && (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)) return false;
  if (isTaskMaximized() && ["ArrowUp", "ArrowDown"].includes(event.key)) {
    event.preventDefault();
    event.stopPropagation();
    applyMaximizedTaskScrollDelta(event.key === "ArrowDown" ? 44 : -44);
    return true;
  }
  if (handleEmptyActiveBucketTaskInputDown(event)) return true;
  if (handleArrowNavigableTextInputKey(event)) return true;
  if (isEditingModeActive(event.target)) return false;

  const visibleTasks = getVisibleTaskItems();
  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  if (focusedElement.type === "archive") {
    if (["Enter", " "].includes(event.key) ||
        (!isModifiedHorizontalNavigation && ["ArrowLeft", "ArrowRight"].includes(event.key))) {
      event.preventDefault();
      event.stopPropagation();
      const bar = document.activeElement?.closest?.(".archive-bar") ||
        list.querySelector(`.archive-bar[data-archive-id="${CSS.escape(focusedElement.taskId)}"]`);
      return toggleArchive(bar?.dataset.categoryId, bar?.dataset.parentId || "");
    }
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      event.stopPropagation();
      ArrowNavigableElement.shiftFocused(visibleTasks, event.key === "ArrowDown" ? 1 : -1);
      return true;
    }
    return false;
  }
  if (visibleTasks.length === 0 && !["crControl", "category", "taskInput"].includes(focusedElement.type)) return false;
  if (event.key === "Enter" && focusedElement.type === "crControl") {
    event.preventDefault();
    event.stopPropagation();
    document.getElementById(focusedElement.taskId)?.click();
    return true;
  }
  if (event.key === "Enter" && focusedElement.type !== "task") return false;
  if (event.key === " " && !getFocusedTaskId()) return false;
  if (event.key === "Delete" && !getFocusedTaskId()) return false;

  event.preventDefault();
  event.stopPropagation();

  if (event.key === "Enter") {
    const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(focusedElement.taskId)}"]`);
    const titleElement = taskItem?.querySelector(":scope > .task-card-surface .task-title");
    if (!titleElement) return false;
    taskEditModeState = null;
    clearTaskEditModeFeatureMarkers();
    startTaskEdit(focusedElement.taskId, titleElement);
    return true;
  }

  if (event.key === "Delete") {
    return requestDeleteFocusedTask();
  }

  if (event.key === " ") {
    if (event.repeat || taskCheckboxSpaceHeld) {
      taskCheckboxSpaceHeld = true;
      return true;
    }
    taskCheckboxSpaceHeld = true;
    taskCheckboxSpaceLastTaskId = getFocusedTaskId();
    taskCheckboxSpaceTargetChecked = toggleFocusedTaskCheckbox();
    return true;
  }

  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    ArrowNavigableElement.shiftFocused(visibleTasks, event.key === "ArrowDown" ? 1 : -1);
    checkFocusedTaskForSpaceGlide();
    return true;
  }

  if (isModifiedHorizontalNavigation) {
    if (event.ctrlKey) {
      if (!handleCategoryRailHorizontalNavigation(event.key === "ArrowRight")) {
        handleFocusedElementChildTreeVisibility(event.key === "ArrowRight");
      }
    } else {
      handleFocusedElementLayerNavigation(event.key === "ArrowRight");
    }
    checkFocusedTaskForSpaceGlide();
    return true;
  }

  handleFocusedElementHorizontalNavigation(event.key === "ArrowRight");
  checkFocusedTaskForSpaceGlide();
  return true;
}

function handleCategoryTitleRowNavigationKey(event) {
  if (isInlineTextEditingTarget(event.target)) return false;

  const targetElement = getArrowNavigableElementForTarget(event.target);
  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  const isTargetInRow = targetElement?.type === "categoryTitleControl";
  const isStateInRow = focusedElement.type === "categoryTitleControl";
  if (!isTargetInRow && !isStateInRow) return false;
  if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return false;

  const elements = getCategoryTitleRowArrowNavigableElements();
  if (!elements.length) return false;
  const currentElement = isTargetInRow ? targetElement : elements.find((item) => item.matchesFocusedElement(focusedElement));
  const currentIndex = Math.max(
    0,
    elements.findIndex((item) =>
      currentElement && item.type === currentElement.type && item.taskId === currentElement.taskId
    )
  );

  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    event.stopPropagation();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = Math.max(0, Math.min(elements.length - 1, currentIndex + direction));
    elements[nextIndex]?.focus();
    return true;
  }

  if (event.key === "ArrowDown") {
    event.preventDefault();
    event.stopPropagation();
    focusTaskInput();
    return true;
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();
    event.stopPropagation();
    focusActiveCategoryCard();
    return true;
  }

  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    event.stopPropagation();
    currentElement?.element?.click?.();
    return true;
  }

  return false;
}

function isInlineTextEditingTarget(target) {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest("input, textarea, select, [contenteditable='true'], [contenteditable='plaintext-only'], .inline-editor"));
}

function handleEmptyActiveBucketTaskInputDown(event) {
  if (event.key !== "ArrowDown") return false;

  const element = getArrowNavigableElementForTarget(event.target);
  if (element?.type !== "taskInput") return false;

  const rootTaskList = getRootTaskListElement();
  if (rootTaskList.querySelector(":scope > .task-item:not(.archived)")) return false;
  const archiveBar = rootTaskList.querySelector(":scope > .archive-bar");
  if (!archiveBar) return false;

  event.preventDefault();
  event.stopPropagation();
  createArchiveArrowNavigableElement(archiveBar).focus();
  return true;
}

function resetTaskCheckboxSpaceHold() {
  taskCheckboxSpaceHeld = false;
  taskCheckboxSpaceLastTaskId = "";
  taskCheckboxSpaceTargetChecked = null;
}

function checkFocusedTaskForSpaceGlide() {
  if (!taskCheckboxSpaceHeld || typeof taskCheckboxSpaceTargetChecked !== "boolean") return false;

  const taskId = getFocusedTaskId();
  if (!taskId || taskId === taskCheckboxSpaceLastTaskId) return false;

  taskCheckboxSpaceLastTaskId = taskId;
  return setFocusedTaskCheckbox(taskCheckboxSpaceTargetChecked);
}

function toggleFocusedTaskCheckbox() {
  const category = getActiveCategory();
  const taskId = getFocusedTaskId();
  const task = findTask(category?.tasks || [], taskId);
  if (!category || !task) return null;

  const nextChecked = !isTaskChecked(task);
  handleTaskCompletionToggle(category, taskId, nextChecked);
  saveAndRender();
  return nextChecked;
}

function setFocusedTaskCheckbox(checked) {
  const category = getActiveCategory();
  const taskId = getFocusedTaskId();
  const task = findTask(category?.tasks || [], taskId);
  if (!category || !task || isTaskChecked(task) === checked) return false;

  handleTaskCompletionToggle(category, taskId, checked);
  saveAndRender();
  return true;
}

function checkFocusedTaskCheckbox() {
  return setFocusedTaskCheckbox(true);
}

function isTaskChecked(task) {
  return Boolean(task?.completed || isTaskCompletionPending(task));
}
function handleArrowNavigableTextInputKey(event) {
  if (!["ArrowUp", "ArrowDown"].includes(event.key)) return false;

  const element = getArrowNavigableElementForTarget(event.target);
  if (!element?.usesTextEditingBoundaries()) return false;
  const direction = event.key === "ArrowDown" ? 1 : -1;
  if (!element.canExitTextBoundary(direction)) return false;

  const visibleTasks = getVisibleTaskItems();
  const exitElement = element.getBoundaryExitElement(direction);
  if (!exitElement && (shouldRespectNestingBoundaries() || visibleTasks.length === 0)) return false;

  event.preventDefault();
  event.stopPropagation();
  if (element.type === "taskInput" && direction > 0) {
    const rememberedElement = getTaskInputRememberedExitElement();
    if (rememberedElement) {
      rememberedElement.focus();
      return true;
    }
  }
  if (exitElement) {
    exitElement.focus();
  } else {
    if (!ArrowNavigableElement.shiftFocused(visibleTasks, direction)) return false;
  }
  return true;
}

function handleArrowNavigableTextInputHorizontalKey(event) {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return false;
  if (event.altKey || event.metaKey || event.ctrlKey) return false;

  const element = getArrowNavigableElementForTarget(event.target);
  if (!element?.usesTextEditingBoundaries()) return false;
  if (event.key !== "ArrowLeft" || !element.canExitTextBoundary(-1)) return false;
  if (element.type !== "taskInput" && (element.type !== "subtaskInput" || !event.shiftKey)) return false;

  event.preventDefault();
  event.stopPropagation();
  if (element.type === "taskInput") {
    if (focusAddTaskEnterWheelFromTextbox(element.element)) return true;
    focusActiveCategoryCard();
    return true;
  }
  return focusFocusedElementParentTask();
}

function handleCategoryRailHorizontalNavigation(shouldExpand) {
  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  if (!["crControl", "category"].includes(focusedElement.type)) return false;

  setCategoryRailExpanded(shouldExpand);
  return true;
}

function setCategoryRailExpanded(shouldExpand) {
  if (isMobileCategoryRail()) {
    if (mobileCategoryExpanded === shouldExpand) return;
    mobileCategoryExpanded = shouldExpand;
  } else {
    const shouldCollapse = !shouldExpand;
    if (Boolean(appState.sidebarCollapsed) === shouldCollapse) return;
    appState.sidebarCollapsed = shouldCollapse;
    saveViewState();
  }

  renderShell();
  closeSettingsMenu();
}

function getTaskInputRememberedExitElement() {
  const category = getActiveCategory();
  const rememberedTaskId = category ? getRememberedCategoryTaskId(category) : "";
  const rememberedTask = rememberedTaskId
    ? list.querySelector(`.task-item:not(.archived)[data-id="${CSS.escape(rememberedTaskId)}"]`)
    : null;
  return rememberedTask && rememberedTask.offsetParent !== null
    ? createTaskArrowNavigableElement(rememberedTask)
    : null;
}

function isEditingModeActive(targetElement = document.activeElement) {
  const activeElement = document.activeElement;
  const candidate = targetElement instanceof Element ? targetElement : activeElement;
  return Boolean(
    activeElement?.matches?.("input, textarea, select, [contenteditable='true'], [contenteditable='plaintext-only']") ||
      activeElement?.closest?.(".due-picker-editor, .floating-window, .settings-menu, .tag-picker-popover") ||
      candidate?.closest?.("input, textarea, select, [contenteditable], .due-picker-editor, .floating-window, .settings-menu, .tag-picker-popover")
  );
}

function getVisibleTaskItems() {
  if (isTaskMaximized()) {
    const item = list.querySelector(`.task-item[data-id="${CSS.escape(maximizedTaskView.taskId)}"]`);
    return item ? [item] : [];
  }
  return [...list.querySelectorAll(".task-item")].filter((item) => {
    const rect = item.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  });
}

function shouldRespectNestingBoundaries() {
  return appState.respectNestingBoundaries !== false;
}

class ArrowNavigableElement {
  constructor({ type, taskId, categoryId, element }) {
    this.type = type;
    this.taskId = taskId;
    this.categoryId = categoryId;
    this.element = element;
  }

  matchesFocusedElement(focusedElement) {
    return this.type === focusedElement.type && this.taskId === focusedElement.taskId;
  }

  usesTextEditingBoundaries() {
    return false;
  }

  canExitTextBoundary() {
    return true;
  }

  getBoundaryExitElement(direction) {
    return direction < 0 ? this.getTopExitElement() : this.getBottomExitElement();
  }

  getTopExitElement() {
    return null;
  }

  getBottomExitElement() {
    return null;
  }

  focus() {}

  static shiftFocused(visibleTasks, direction) {
    const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
    const navigableElements = ArrowNavigableElement.getNavigationLane(focusedElement, visibleTasks);
    return ArrowNavigableElement.shiftInCollection(navigableElements, focusedElement, direction);
  }

  static shiftInCollection(navigableElements, focusedElement, direction) {
    if (!navigableElements.length) return;

    const focusedIndex = navigableElements.findIndex((element) => element.matchesFocusedElement(focusedElement));
    const currentIndex = focusedIndex >= 0 ? focusedIndex : direction > 0 ? -1 : navigableElements.length;
    const nextIndex = Math.max(0, Math.min(navigableElements.length - 1, currentIndex + direction));
    if (nextIndex === focusedIndex) return false;

    const nextElement = navigableElements[nextIndex];
    nextElement?.focus();
    return Boolean(nextElement);
  }

  static getNavigationLane(focusedElement, visibleTasks) {
    if (["crControl", "category"].includes(focusedElement.type)) return getCategoryArrowNavigableElements();

    return shouldRespectNestingBoundaries()
      ? getNestingBoundedArrowNavigableElements(focusedElement, visibleTasks)
      : getAllVisibleArrowNavigableElements();
  }
}

class OrganizableItemArrowNavigableElement extends ArrowNavigableElement {}

class HotkeyArrowNavigableElement extends ArrowNavigableElement {
  focus() {
    focusedHotkeyActionId = this.taskId;
    updateFocusedHotkeyVisuals();
    focusWithoutScrolling(this.element);
    scrollFocusedElementIntoView(this.element);
  }
}

class CategoryArrowNavigableElement extends OrganizableItemArrowNavigableElement {
  focus() {
    document.activeElement?.blur?.();
    setFocusedCategory(this.taskId);
    requestAnimationFrame(() => {
      const categoryButton = categoryList.querySelector(`.category-tab[data-id="${CSS.escape(this.taskId)}"]`);
      scrollFocusedElementIntoView(categoryButton || this.element);
    });
  }
}

class CrControlArrowNavigableElement extends ArrowNavigableElement {
  focus() {
    setFocusedCrControl(this.taskId);
    focusWithoutScrolling(this.element);
    scrollFocusedElementIntoView(this.element);
  }
}

class CategoryTitleControlArrowNavigableElement extends ArrowNavigableElement {
  focus() {
    setFocusedCategoryTitleControl(this.taskId);
    focusWithoutScrolling(this.element);
    scrollFocusedElementIntoView(this.element);
  }
}

class TaskArrowNavigableElement extends OrganizableItemArrowNavigableElement {
  focus() {
    document.activeElement?.blur?.();
    setFocusedTask(this.categoryId, this.taskId);
    requestAnimationFrame(() => rootTaskThroughDsm(this.taskId, "arrow-navigation"));
  }
}

function rootTaskThroughDsm(taskId, source = "navigation") {
  if (!taskId || isReservedCategoryActive()) return false;
  if (!dsmProjection || dsmProjection.categoryId !== appState.activeCategoryId) updateTaskWidgetFrameBounds();
  const task = dsmProjection?.tasks.find((entry) => entry.id === taskId);
  if (!task) {
    const nestedItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
    if (!nestedItem) return false;
    const topDelta = nestedItem.getBoundingClientRect().top - dsmProjection.deckTop;
    return animateDsmTimelineTo(getStoredDsmTimelinePosition() + topDelta, { source });
  }
  return animateDsmTimelineTo(task.timelineStart, { source });
}

class ArchiveArrowNavigableElement extends ArrowNavigableElement {
  focus() {
    appState.focusedElement = { type: "archive", taskId: this.taskId };
    saveViewState();
    updateFocusedTaskVisuals();
    focusWithoutScrolling(this.element);
    scrollFocusedElementIntoView(this.element);
  }
}

class TextboxArrowNavigableElement extends ArrowNavigableElement {
  usesTextEditingBoundaries() {
    return true;
  }

  canExitTextBoundary(direction) {
    if (!(this.element instanceof HTMLInputElement || this.element instanceof HTMLTextAreaElement)) return false;

    const selectionStart = this.element.selectionStart ?? 0;
    const selectionEnd = this.element.selectionEnd ?? 0;
    if (direction < 0) return selectionStart === 0 && selectionEnd === 0;
    return selectionStart === this.element.value.length && selectionEnd === this.element.value.length;
  }
}

class SubtaskTextboxArrowNavigableElement extends TextboxArrowNavigableElement {
  getTopExitElement() {
    if (!shouldRespectNestingBoundaries()) return null;

    const parentItem = this.element.closest(".task-item");
    if (!parentItem) return null;

    return createTaskArrowNavigableElement(parentItem);
  }

  getBottomExitElement() {
    if (!shouldRespectNestingBoundaries()) return null;

    const parentItem = this.element.closest(".task-item");
    if (!parentItem) return null;

    const subtaskList = parentItem.querySelector(":scope > .subtask-list");
    return getDirectTaskListArrowNavigableElements(subtaskList)[0] || null;
  }

  focus() {
    focusSubtaskTextbox(this.taskId);
  }
}

class TaskInputArrowNavigableElement extends TextboxArrowNavigableElement {
  getTopExitElement() {
    return getCategoryTitleRowDefaultArrowNavigableElement();
  }

  getBottomExitElement() {
    if (!shouldRespectNestingBoundaries()) return null;

    const rememberedElement = getTaskInputRememberedExitElement();
    if (rememberedElement) return rememberedElement;

    return getDirectTaskListArrowNavigableElements(getRootTaskListElement())[0] || null;
  }

  focus() {
    focusTaskInput();
  }
}

function getAllVisibleArrowNavigableElements() {
  return [
    createTaskInputArrowNavigableElement(),
    ...collectArrowNavigableElementsFromContainer(getRootTaskListElement())
  ].filter(Boolean);
}

function collectArrowNavigableElementsFromContainer(container) {
  const elements = [];
  [...container.children].forEach((item) => {
    if (item.matches?.(".archive-bar")) {
      elements.push(createArchiveArrowNavigableElement(item));
      return;
    }
    if (!item.matches?.(".task-item")) return;
    elements.push(createTaskArrowNavigableElement(item));
    if (!isTaskItemChildTreeVisible(item)) return;

    const subtaskInputElement = createSubtaskTextboxArrowNavigableElement(item);
    if (subtaskInputElement) elements.push(subtaskInputElement);

    const subtaskList = item.querySelector(":scope > .subtask-list");
    if (subtaskList) elements.push(...collectArrowNavigableElementsFromContainer(subtaskList));
  });
  return elements;
}

function getNestingBoundedArrowNavigableElements(focusedElement, visibleTasks) {
  if (focusedElement.type === "taskInput") {
    return getRootArrowNavigableElements(visibleTasks);
  }

  if (focusedElement.type === "subtaskInput") {
    const parentItem = list.querySelector(`.task-item[data-id="${CSS.escape(focusedElement.taskId)}"]`);
    return getSubtaskColumnArrowNavigableElements(parentItem);
  }

  if (focusedElement.type === "archive") {
    const bar = list.querySelector(`.archive-bar[data-archive-id="${CSS.escape(focusedElement.taskId)}"]`);
    const parentId = bar?.dataset.parentId || "";
    if (!parentId) return getRootArrowNavigableElements(visibleTasks);
    return getSubtaskColumnArrowNavigableElements(list.querySelector(`.task-item[data-id="${CSS.escape(parentId)}"]`));
  }

  const currentItem = visibleTasks.find((item) => item.dataset.id === focusedElement.taskId) || null;
  if (!currentItem) {
    return visibleTasks.map(createTaskArrowNavigableElement);
  }

  const parentId = currentItem.dataset.parentId || "";
  if (parentId) {
    const parentItem = list.querySelector(`.task-item[data-id="${CSS.escape(parentId)}"]`);
    return getSubtaskColumnArrowNavigableElements(parentItem);
  }

  return getRootArrowNavigableElements(visibleTasks);
}

function getRootArrowNavigableElements(visibleTasks) {
  return [
    createTaskInputArrowNavigableElement(),
    ...getDirectTaskListArrowNavigableElements(getRootTaskListElement())
  ].filter(Boolean);
}

function getSubtaskColumnArrowNavigableElements(parentItem) {
  if (!parentItem) return [];

  const elements = [];
  const subtaskInputElement = createSubtaskTextboxArrowNavigableElement(parentItem);
  if (subtaskInputElement) elements.push(subtaskInputElement);

  const subtaskList = parentItem.querySelector(":scope > .subtask-list");
  if (subtaskList) elements.push(...getDirectTaskListArrowNavigableElements(subtaskList));
  return elements;
}

function getDirectTaskListArrowNavigableElements(container) {
  return [...(container?.children || [])]
    .map((item) => item.matches?.(".task-item")
      ? createTaskArrowNavigableElement(item)
      : item.matches?.(".archive-bar")
        ? createArchiveArrowNavigableElement(item)
        : null)
    .filter(Boolean);
}

function createTaskArrowNavigableElement(item) {
  return new TaskArrowNavigableElement({
    type: "task",
    taskId: item.dataset.id,
    categoryId: item.dataset.categoryId,
    element: item
  });
}

function createArchiveArrowNavigableElement(item) {
  return new ArchiveArrowNavigableElement({
    type: "archive",
    taskId: item.dataset.archiveId,
    categoryId: item.dataset.categoryId,
    element: item
  });
}

function getCategoryArrowNavigableElements() {
  return [
    ...[globalMenuToggle, sidebarCollapse, addCategoryButton]
      .filter((item) => item?.offsetParent !== null)
      .map(createCrControlArrowNavigableElement),
    ...[...categoryList.querySelectorAll(".category-tab")]
    .filter((item) => item.offsetParent !== null)
    .map(createCategoryArrowNavigableElement)
  ];
}

function getCategoryTitleRowArrowNavigableElements() {
  return [
    createCategoryTitleControlArrowNavigableElement(categoryColorToggle, "tile"),
    createCategoryTitleControlArrowNavigableElement(activeCategoryTitle, "title"),
    ...[...(categoryTitlePilltabs?.querySelectorAll("[data-category-pilltab]") || [])]
      .map((tab) => createCategoryTitleControlArrowNavigableElement(tab, `pilltab:${tab.dataset.categoryPilltab}`)),
    createCategoryTitleControlArrowNavigableElement(titleMenuToggle, "context")
  ].filter((item) => item?.element?.offsetParent !== null);
}

function getCategoryTitleRowDefaultArrowNavigableElement() {
  return getCategoryTitleRowArrowNavigableElements().find((item) => item.taskId === "title") ||
    getCategoryTitleRowArrowNavigableElements()[0] ||
    null;
}

function createCrControlArrowNavigableElement(item) {
  return new CrControlArrowNavigableElement({
    type: "crControl",
    taskId: item.id,
    categoryId: "",
    element: item
  });
}

function createCategoryTitleControlArrowNavigableElement(item, controlId) {
  if (!item || !controlId) return null;
  return new CategoryTitleControlArrowNavigableElement({
    type: "categoryTitleControl",
    taskId: controlId,
    categoryId: appState.activeCategoryId || "",
    element: item
  });
}

function createCategoryArrowNavigableElement(item) {
  return new CategoryArrowNavigableElement({
    type: "category",
    taskId: item.dataset.id,
    categoryId: item.dataset.id,
    element: item
  });
}

function createSubtaskTextboxArrowNavigableElement(parentItem) {
  if (!isTaskItemChildTreeVisible(parentItem)) return null;

  const input = parentItem.querySelector(":scope > .subtask-form input");
  if (!input) return null;

  return new SubtaskTextboxArrowNavigableElement({
    type: "subtaskInput",
    taskId: parentItem.dataset.id,
    categoryId: parentItem.dataset.categoryId,
    element: input
  });
}

function createTaskInputArrowNavigableElement() {
  const input = taskInputs.find((taskInput) => taskInput.offsetParent !== null) || taskInputs[0];
  if (!input) return null;

  return new TaskInputArrowNavigableElement({
    type: "taskInput",
    taskId: appState.activeCategoryId || "",
    categoryId: appState.activeCategoryId || "",
    element: input
  });
}

function isTaskItemChildTreeVisible(item) {
  return Boolean(item?.classList.contains("task-children-open"));
}

function getArrowNavigableElementForTarget(target) {
  const categoryTitleControl = getCategoryTitleRowArrowNavigableElements()
    .find((item) => item.element === target || item.element?.contains?.(target));
  if (categoryTitleControl) return categoryTitleControl;

  const crControl = target.closest?.("#global-menu-toggle, #sidebar-collapse, #add-category");
  if (crControl) return createCrControlArrowNavigableElement(crControl);

  const categoryItem = target.closest?.(".category-tab");
  if (categoryItem) return createCategoryArrowNavigableElement(categoryItem);

  const taskInput = target.closest?.(".task-form input");
  if (taskInput) return createTaskInputArrowNavigableElement();

  const subtaskInput = target.closest?.(".subtask-form input");
  if (subtaskInput) {
    const parentItem = subtaskInput.closest(".task-item");
    return createSubtaskTextboxArrowNavigableElement(parentItem);
  }

  const taskItem = target.closest?.(".task-item");
  return taskItem ? createTaskArrowNavigableElement(taskItem) : null;
}

function handleFocusedElementChildTreeVisibility(shouldOpen) {
  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  if (isReservedCategoryActive()) return;
  if (!["task", "subtaskInput"].includes(focusedElement.type)) return;

  const category = getActiveCategory();
  const taskId = getUsableFocusedTaskId(category);
  const task = findTask(category?.tasks || [], taskId);
  if (!task) return;

  pendingMobileTaskCameraBehavior = "auto";
  let rememberedChildTaskId = "";
  if (shouldOpen) {
    task.childrenOpen = true;
    rememberedChildTaskId = openRememberedChildTaskPath(task);
  } else {
    task.childrenOpen = false;
    collapseTaskChildTrees(task.subtasks || []);
  }
  saveViewAndRender();
  if (rememberedChildTaskId) {
    requestAnimationFrame(() => focusRememberedChildTask(category.id, rememberedChildTaskId));
  }
}

function collapseTaskChildTrees(tasks) {
  tasks.forEach((task) => {
    task.childrenOpen = false;
    collapseTaskChildTrees(task.subtasks || []);
  });
}

function handleFocusedElementLayerNavigation(shouldDescend) {
  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  if (focusedElement.type === "category") {
    if (shouldDescend && !isReservedCategoryActive()) focusRememberedCategoryTask();
    return;
  }

  if (isReservedCategoryActive()) return;

  if (shouldDescend) {
    focusFocusedElementFirstChild();
    return;
  }

  focusFocusedElementParentTask();
}

function focusFocusedElementParentTask() {
  const category = getActiveCategory();
  if (!category) return false;

  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  if (focusedElement.type === "taskInput") {
    focusActiveCategoryCard();
    return true;
  }

  let parentId = "";
  if (focusedElement.type === "subtaskInput") {
    parentId = focusedElement.taskId;
  } else if (focusedElement.type === "task") {
    parentId = getTaskParentId(category.tasks || [], focusedElement.taskId) || "";
  }

  if (!parentId) {
    focusActiveCategoryCard();
    return true;
  }

  const parentItem = list.querySelector(`.task-item[data-id="${CSS.escape(parentId)}"]`);
  if (!parentItem) return false;

  createTaskArrowNavigableElement(parentItem).focus();
  return true;
}

function focusFocusedElementFirstChild() {
  const category = getActiveCategory();
  if (!category) return false;

  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  if (focusedElement.type === "category") {
    focusRememberedCategoryTask();
    return true;
  }

  const startTaskId = getUsableFocusedTaskId(category);
  let task = findTask(category.tasks || [], startTaskId);
  if (!task) return false;

  const nextTask = task.subtasks?.[0] || null;
  task.childrenOpen = true;

  if (nextTask) {
    appState.focusedElement = { type: "task", taskId: nextTask.id };
    rememberFocusedTaskForCategory(category.id, nextTask.id);
  } else {
    appState.focusedElement = { type: "subtaskInput", taskId: task.id };
  }

  saveViewAndRender();
  requestAnimationFrame(() => {
    if (nextTask) {
      const nextItem = list.querySelector(`.task-item[data-id="${CSS.escape(nextTask.id)}"]`);
      if (nextItem) scrollFocusedElementIntoView(nextItem);
      return;
    }

    const input = list.querySelector(`.task-item[data-id="${CSS.escape(task.id)}"] > .subtask-form input`);
    focusWithoutScrolling(input);
    scrollFocusedElementIntoView(input);
  });
  return true;
}

function handleFocusedElementHorizontalNavigation(shouldExpand) {
  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);

  if (focusedElement.type === "crControl") return;

  if (focusedElement.type === "category") {
    if (shouldExpand && !isReservedCategoryActive()) {
      if (categoryRailReturnTarget && restoreCategoryRailReturnTarget()) return;
      focusRememberedCategoryTask();
    }
    return;
  }

  if (isReservedCategoryActive()) return;
  if (!shouldExpand) {
    handleFocusedElementLeftNavigation();
    return;
  }

  handleFocusedElementRightNavigation();
}

function handleFocusedElementLeftNavigation() {
  const category = getActiveCategory();
  const taskId = getUsableFocusedTaskId(category);
  const task = findTask(category?.tasks || [], taskId);
  if (!task) {
    focusFocusedElementParentTask();
    return;
  }

  if (isTaskMaximized(taskId)) return;

  if (task.notesOpen) {
    handleFocusedElementExpansion(false, { source: "left-arrow-task" });
    return;
  }

  focusFocusedElementParentTask();
}

function handleFocusedElementRightNavigation() {
  const category = getActiveCategory();
  const taskId = getUsableFocusedTaskId(category);
  const task = findTask(category?.tasks || [], taskId);
  if (!task) return;

  if (task.notesOpen) {
    const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
    const header = focusTaskMenuHeader(taskId, getTaskActiveMenuKind(task), { reveal: false });
    if (header) openTaskMenuHeaderStatic(header, taskItem);
    return;
  }

  handleFocusedElementExpansion(true, { focusMenuHeader: "notes" });
}

function handleTaskMenuRibbonNavigationKey(event) {
  if (!["ArrowLeft", "ArrowRight", "Enter", " ", "Escape"].includes(event.key)) return false;
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return false;
  if (event.target instanceof Element && event.target.closest(".task-menu-widget")) return false;

  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  const currentHeader = getTaskMenuHeaderControlFromTarget(event.target);
  const focusedTaskItem = focusedElement.type === "task" && focusedElement.taskId
    ? list.querySelector(`.task-item[data-id="${CSS.escape(focusedElement.taskId)}"]`)
    : null;
  const taskItem = currentHeader?.closest(".task-item") || focusedTaskItem;
  if (!taskItem?.classList.contains("task-open")) return false;
  const taskId = taskItem.dataset.id;
  const activeHeader = taskItem.querySelector(":scope > .task-card-surface .task-menu-tabs .task-menu-header-front");
  const effectiveHeader = currentHeader || getTaskMenuHeaderControlFromSurface(activeHeader);

  if (!effectiveHeader && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    event.stopPropagation();
    const header = focusTaskMenuHeader(taskId, "notes", { reveal: false });
    if (header) openTaskMenuHeaderStatic(header, taskItem);
    return true;
  }

  if (!effectiveHeader) return false;

  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    event.stopPropagation();
    if (event.key === "ArrowLeft" && getTaskMenuHeaderKind(effectiveHeader) === "notes") {
      if (isTaskMaximized(taskId)) return true;
      handleFocusedElementExpansion(false, { source: "left-arrow-menu-header" });
      return true;
    }
    const nextHeader = focusAdjacentTaskMenuHeader(taskItem, effectiveHeader, event.key === "ArrowRight" ? 1 : -1);
    if (nextHeader) openTaskMenuHeaderStatic(nextHeader, taskItem);
    return true;
  }

  if (event.key === "Enter") {
    event.preventDefault();
    event.stopPropagation();
    activateTaskMenuHeader(effectiveHeader, taskItem);
    return true;
  }

  if (event.key === " " || event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    return true;
  }

  return false;
}

function focusActiveCategoryCard() {
  const categoryButton = categoryList.querySelector(`.category-tab[data-id="${CSS.escape(appState.activeCategoryId)}"]`);
  if (!categoryButton) return;

  createCategoryArrowNavigableElement(categoryButton).focus();
}

function toggleCategoryRailFocusReturn() {
  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  if (["category", "crControl"].includes(focusedElement.type) && categoryRailReturnTarget) {
    if (restoreCategoryRailReturnTarget()) return;
  }

  if (["task", "subtaskInput", "taskInput"].includes(focusedElement.type) &&
      appState.categories.some((category) => category.id === appState.activeCategoryId)) {
    categoryRailReturnTarget = {
      categoryId: appState.activeCategoryId,
      focusedElement: { ...focusedElement }
    };
  }
  focusActiveCategoryCard();
}

function restoreCategoryRailReturnTarget() {
  const target = categoryRailReturnTarget;
  categoryRailReturnTarget = null;
  if (!target) return false;

  const category = appState.categories.find((item) => item.id === target.categoryId);
  const focusedElement = target.focusedElement;
  if (!category || !focusedElement) return false;
  if (["task", "subtaskInput"].includes(focusedElement.type) &&
      !findTask(category.tasks || [], focusedElement.taskId)) {
    return false;
  }

  const categoryChanged = appState.activeCategoryId !== category.id;
  if (categoryChanged) {
    saveCurrentTaskDraft();
    appState.activeCategoryId = category.id;
    resetTaskDeckCamera();
  }
  appState.focusedElement = { ...focusedElement };
  saveViewAndRender();
  requestAnimationFrame(() => {
    if (focusedElement.type === "taskInput") {
      focusTaskInput();
      return;
    }
    if (focusedElement.type === "subtaskInput") {
      focusSubtaskTextbox(focusedElement.taskId);
      return;
    }
    const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(focusedElement.taskId)}"]`);
    if (taskItem) createTaskArrowNavigableElement(taskItem).focus();
  });
  return true;
}

function focusRememberedCategoryTask() {
  const category = getActiveCategory();
  if (!category) return;

  const taskId = getRememberedCategoryTaskId(category);
  if (!taskId) {
    focusTaskInput();
    return;
  }

  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  if (taskItem) {
    createTaskArrowNavigableElement(taskItem).focus();
    return;
  }

  const firstTaskItem = getVisibleTaskItems().find((item) => !item.dataset.parentId);
  if (firstTaskItem) {
    createTaskArrowNavigableElement(firstTaskItem).focus();
    return;
  }

  focusTaskInput();
}

function getRememberedCategoryTaskId(category) {
  const rememberedTaskId = appState.categoryFocusedTaskIds?.[category.id];
  if (rememberedTaskId && findTask(category.tasks || [], rememberedTaskId)) return rememberedTaskId;

  const firstTask = getFirstVisibleTask(category.tasks);
  return firstTask?.id || "";
}


function handleFocusedElementExpansion(shouldExpand, options = {}) {
  const category = getActiveCategory();
  const taskId = getUsableFocusedTaskId(category);
  const task = findTask(category.tasks, taskId);
  if (!task) return;

  if (task.notesOpen === shouldExpand) {
    if (shouldExpand && options.focusMenuHeader) {
      const header = focusTaskMenuHeader(taskId, options.focusMenuHeader, { reveal: false });
      if (header) openTaskMenuHeaderStatic(header, list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`));
    }
    return;
  }
  const transitionSource = options.source || "keyboard-expansion";
  recordDsmStructuralEvent("navigation-structural-before", taskId, {
    source: transitionSource,
    shouldExpand,
    rebaseRequested: true
  });
  const rebaseAccepted = rebaseTopRootedTaskForStructuralChange(taskId);
  recordDsmStructuralEvent("navigation-structural-after-rebase", taskId, {
    source: transitionSource,
    shouldExpand,
    rebaseAccepted
  });
  task.notesOpen = shouldExpand;
  if (shouldExpand && task.notesFieldOpen === undefined) {
    task.notesFieldOpen = Boolean(task.notes);
  }
  if (!shouldExpand) {
    task.notesFieldOpen = false;
    task.activeTaskMenu = "notes";
  }
  saveViewAndRender();
  recordDsmStructuralEvent("navigation-structural-after-render", taskId, {
    source: transitionSource,
    shouldExpand
  });
  requestAnimationFrame(() => {
    recordDsmStructuralEvent("navigation-structural-after-projection", taskId, {
      source: transitionSource,
      shouldExpand
    });
  });
  if (shouldExpand && options.focusMenuHeader) {
    requestAnimationFrame(() => {
      const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
      const header = focusTaskMenuHeader(taskId, options.focusMenuHeader, { reveal: false });
      if (header) openTaskMenuHeaderStatic(header, taskItem);
    });
  }
}

function normalizeTaskMenuKind(value) {
  const kind = String(value || "");
  if (["notes", "datetime", "tag", "add"].includes(kind)) return kind;
  if (/^notes:[A-Za-z0-9_-]+$/u.test(kind)) return kind;
  return "notes";
}

function getTaskActiveMenuKind(task) {
  const kind = normalizeTaskMenuKind(task?.activeTaskMenu);
  if (String(kind).startsWith("notes:")) {
    const sectionId = getNoteSectionIdFromMenuKind(kind);
    if (!getTaskNoteSections(task).some((section) => section.id === sectionId)) {
      return "notes";
    }
  }
  return kind;
}

function resetTaskActiveMenuOnCollapse(task) {
  if (!task) return;
  task.activeTaskMenu = "notes";
}

function rememberTaskActiveMenu(taskItem, kind, options = {}) {
  const category = taskItem ? getTaskCategoryFromElement(taskItem) : null;
  const task = findTask(category?.tasks || [], taskItem?.dataset.id);
  if (!task) return false;

  const nextKind = normalizeTaskMenuKind(kind);
  if (task.activeTaskMenu === nextKind) return true;
  task.activeTaskMenu = nextKind;
  if (options.persist !== false) saveViewState();
  return true;
}

function getTaskMenuHeaderControls(taskItem) {
  if (!(taskItem instanceof Element)) return [];
  return [
    ...taskItem.querySelectorAll(`
      :scope > .task-card-surface .task-menu-tabs .task-menu-tab-notes,
      :scope > .task-card-surface .task-menu-tabs .due-date-pill[data-pill-kind="datetime"],
      :scope > .task-card-surface .task-menu-tabs [data-action="open-tag-picker"],
      :scope > .task-card-surface .task-menu-tabs .task-menu-tab-add
    `)
  ].filter((element) => !element.disabled && element.offsetParent !== null);
}

function getTaskMenuHeaderControlFromTarget(target) {
  if (!(target instanceof Element)) return null;
  const control = target.closest(`
    .task-menu-tabs .task-menu-tab-notes,
    .task-menu-tabs .due-date-pill[data-pill-kind="datetime"],
    .task-menu-tabs [data-action="open-tag-picker"],
    .task-menu-tabs .task-menu-tab-add
  `);
  return control?.closest(".task-menu-tabs") ? control : null;
}

function getTaskMenuHeaderControlFromSurface(surface) {
  if (!(surface instanceof Element)) return null;
  return getTaskMenuHeaderControlFromTarget(surface) ||
    surface.querySelector?.(".due-date-pill[data-pill-kind='datetime'], [data-action='open-tag-picker'], .task-menu-tab-notes, .task-menu-tab-add") ||
    null;
}

function focusTaskMenuHeader(taskId, preferredKind = "notes", options = {}) {
  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  const controls = getTaskMenuHeaderControls(taskItem);
  if (!controls.length) return null;
  const preferred = controls.find((control) => {
    if (isTaskNotesMenuKind(preferredKind)) {
      const preferredSectionId = getNoteSectionIdFromMenuKind(preferredKind);
      return control.matches(".task-menu-tab-notes") &&
        (control.dataset.noteSectionId || "notes") === preferredSectionId;
    }
    if (preferredKind === "datetime") return control.dataset.pillKind === "datetime";
    if (preferredKind === "tag") return control.matches("[data-action='open-tag-picker']");
    if (preferredKind === "add") return control.matches(".task-menu-tab-add");
    return false;
  }) || controls[0];
  focusWithoutScrolling(preferred);
  if (options.reveal !== false) scrollTaskMenuFrameIntoView(taskItem, preferred);
  return preferred;
}

function focusAdjacentTaskMenuHeader(taskItem, currentHeader, direction) {
  const controls = getTaskMenuHeaderControls(taskItem);
  if (!controls.length) return null;
  const currentIndex = controls.findIndex((control) => control === currentHeader || control.contains(currentHeader));
  const baseIndex = currentIndex >= 0 ? currentIndex : 0;
  const nextIndex = (baseIndex + direction + controls.length) % controls.length;
  const nextHeader = controls[nextIndex];
  focusWithoutScrolling(nextHeader);
  return nextHeader;
}

function getTaskMenuHeaderKind(header) {
  if (!(header instanceof Element)) return "";
  if (header.matches(".task-menu-tab-notes")) return getNotesMenuKind(header.dataset.noteSectionId || "notes");
  if (
    header.dataset.pillKind === "datetime" ||
    header.matches(".due-pill-group") ||
    header.querySelector?.('.due-date-pill[data-pill-kind="datetime"]')
  ) return "datetime";
  if (header.matches("[data-action='open-tag-picker']")) return "tag";
  if (header.matches(".task-menu-tab-add")) return "add";
  return "";
}

function getTaskMenuHeaderSurface(header) {
  if (!(header instanceof Element)) return null;
  if (header.dataset.pillKind === "datetime") return header.closest(".due-pill-group") || header;
  return header;
}

function getTaskMenuMemberElementFromHeader(header) {
  const surface = getTaskMenuHeaderSurface(header);
  return surface?.closest?.(".task-tab-menu-member") || null;
}

function getTaskMenuWidgetControls(widget) {
  if (!(widget instanceof Element)) return [];
  return Array.from(widget.querySelectorAll(`
    input:not([type="hidden"]),
    textarea,
    button,
    [contenteditable],
    [tabindex]
  `));
}

function setTaskMenuWidgetMode(widget, mode = "static") {
  if (!(widget instanceof Element)) return;
  const isEditing = mode === "edit";
  if (
    !isEditing &&
    IndexedWheelSelector.activeInstance?.element &&
    widget.contains(IndexedWheelSelector.activeInstance.element)
  ) {
    IndexedWheelSelector.activeInstance.destroyOverlay();
  }
  widget.dataset.taskMenuMode = isEditing ? "edit" : "static";
  if (widget.classList.contains("date-time-picker")) {
    widget.dataset.datetimeCommitEnabled = String(isEditing);
  }
  widget.classList.toggle("task-menu-widget-static", !isEditing);
  widget.classList.toggle("task-menu-widget-edit", isEditing);
  getTaskMenuWidgetControls(widget).forEach((control) => {
    if (!control.dataset.staticModeTabIndex) {
      control.dataset.staticModeTabIndex = String(control.tabIndex);
    }
    if (control.hasAttribute("contenteditable")) {
      if (!control.dataset.staticModeContentEditable) {
        control.dataset.staticModeContentEditable = control.getAttribute("contenteditable") || "";
      }
      const editValue = control.dataset.editContentEditable ||
        (control.dataset.staticModeContentEditable && control.dataset.staticModeContentEditable !== "false"
          ? control.dataset.staticModeContentEditable
          : "plaintext-only");
      control.setAttribute("contenteditable", isEditing ? editValue : "false");
    }
    control.tabIndex = isEditing ? Number(control.dataset.staticModeTabIndex || "0") : -1;
    control.classList.toggle("task-menu-control-static", !isEditing);
  });
}

function applyTaskMenuMemberMode(taskItem, header, mode = "static") {
  const surface = getTaskMenuHeaderSurface(header);
  if (!(taskItem instanceof Element) || !(surface instanceof Element)) return false;
  const row = taskItem.querySelector(":scope > .task-card-surface .task-menu-tabs");
  if (!row?.contains(surface)) return false;
  const isEditing = mode === "edit";
  row.querySelectorAll(".task-tab-menu-member").forEach((member) => {
    member.dataset.taskMenuMode = "back";
    member.classList.remove("task-menu-member-front", "task-menu-member-static", "task-menu-member-editing");
  });
  const member = getTaskMenuMemberElementFromHeader(surface);
  if (member) {
    member.dataset.taskMenuMode = isEditing ? "edit" : "static";
    member.classList.add("task-menu-member-front", isEditing ? "task-menu-member-editing" : "task-menu-member-static");
  }
  const widget = member?.querySelector(":scope > .task-menu-widget-slot > .task-menu-widget") ||
    taskItem.querySelector(":scope > .task-card-surface .task-tab-menu-member.task-menu-member-front .task-menu-widget-slot > .task-menu-widget");
  setTaskMenuWidgetMode(widget, isEditing ? "edit" : "static");
  taskItem.dataset.taskMenuMode = isEditing ? "edit" : "static";
  return true;
}

function hydrateActiveTaskMenuWidgets() {
  if (isReservedCategoryActive()) return;
  getVisibleTaskItems().forEach((taskItem) => {
    if (!taskItem.classList.contains("task-open")) return;
    const category = getTaskCategoryFromElement(taskItem);
    const task = findTask(category?.tasks || [], taskItem.dataset.id);
    const activeKind = getTaskActiveMenuKind(task);
    if (!task || isTaskNotesMenuKind(activeKind) || activeKind === "add") return;

    const slot = getTaskMenuWidgetSlot(taskItem);
    if (!slot) return;

    if (activeKind === "tag") {
      if (slot.querySelector(".inline-tag-picker")) return;
      const anchor = findTagPickerAnchor(task.id, {
        pillKind: task.tags?.local?.length || task.tags?.global?.length ? "tag-menu" : "tag-menu",
        tagName: ""
      });
      if (anchor) openTagPicker(category, task.id, anchor, { staticMode: true, focus: false, reveal: false });
      return;
    }

    if (activeKind === "datetime") {
      if (slot.querySelector(".date-time-picker")) return;
      openDateTimePicker(taskItem, "date", { staticMode: true, focus: false, reveal: false });
    }
  });
}

function setTaskMenuFrontHeader(taskItem, header, mode = "static") {
  const surface = getTaskMenuHeaderSurface(header);
  if (!(taskItem instanceof Element) || !(surface instanceof Element)) return false;
  const row = taskItem.querySelector(":scope > .task-card-surface .task-menu-tabs");
  if (!row?.contains(surface)) return false;
  const nextKind = getTaskMenuHeaderKind(header);
  const category = getTaskCategoryFromElement(taskItem);
  const task = findTask(category?.tasks || [], taskItem.dataset.id);
  if (task && getTaskActiveMenuKind(task) !== nextKind) {
    rebaseTopRootedTaskForStructuralChange(task.id);
  }
  row.querySelectorAll(".task-menu-header-front, .task-menu-header-tag, .task-menu-header-datetime, .task-menu-header-editing").forEach((element) => {
    element.classList.remove(
      "task-menu-header-front",
      "task-menu-header-tag",
      "task-menu-header-datetime",
      "task-menu-header-editing"
    );
    element.removeAttribute("aria-expanded");
  });
  surface.classList.add("task-menu-header-front");
  rememberTaskActiveMenu(taskItem, nextKind);
  applyTaskMenuMemberMode(taskItem, surface, mode);
  return true;
}

function focusFirstTaskMenuWidgetControl(taskItem) {
  const widget = taskItem?.querySelector(":scope > .task-card-surface .task-tab-menu-member.task-menu-member-front .task-menu-widget-slot > .task-menu-widget") ||
    taskItem?.querySelector(":scope > .task-card-surface .task-menu-widget-slot > .task-menu-widget");
  const control = widget?.querySelector(`
    input:not([type="hidden"]):not([disabled]),
    textarea:not([disabled]),
    button:not([disabled]),
    [tabindex]:not([tabindex="-1"])
  `);
  if (!control) return false;
  focusWithoutScrolling(control);
  scrollTaskMenuFrameIntoView(taskItem, widget || control);
  return true;
}

function clearTaskMenuEditModeForTask(taskId) {
  if (!taskId || taskEditModeState?.taskId !== taskId) return;
  taskEditModeState = null;
  clearTaskEditModeFeatureMarkers();
  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  taskItem?.classList.remove("task-edit-mode-active");
}

function shouldPreserveInlineTaskMenuWidget(taskId, kind) {
  if (!taskId || !kind) return false;
  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  const category = taskItem ? getTaskCategoryFromElement(taskItem) : getActiveCategory();
  const task = findTask(category?.tasks || [], taskId);
  return Boolean(taskItem?.classList.contains("task-open") && task?.notesOpen && getTaskActiveMenuKind(task) === kind);
}

function openTaskMenuHeaderStatic(header, taskItem = header?.closest(".task-item")) {
  const category = taskItem ? getTaskCategoryFromElement(taskItem) : null;
  const taskId = taskItem?.dataset.id;
  const kind = getTaskMenuHeaderKind(header);
  if (!category || !taskId || !kind) return false;

  clearTaskMenuEditModeForTask(taskId);
  if (isTaskNotesMenuKind(kind)) {
    closeCompetingInlineTabWidget("notes");
    const freshTaskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`) || taskItem;
    const sectionId = getNoteSectionIdFromMenuKind(kind);
    const freshHeader = freshTaskItem.querySelector(`:scope > .task-card-surface .task-menu-tab-notes[data-note-section-id="${CSS.escape(sectionId)}"]`) ||
      freshTaskItem.querySelector(":scope > .task-card-surface .task-menu-tab-notes") ||
      header;
    setTaskMenuFrontHeader(freshTaskItem, freshHeader);
    restoreTaskNotesWidget(freshTaskItem);
    syncTaskMenuSwapLayoutBeforeReveal(freshTaskItem);
    focusWithoutScrolling(freshHeader);
    queueTaskMenuFrameReveal(freshTaskItem, freshTaskItem, { revealTarget: "task" });
    return true;
  }

  if (kind === "add") {
    const refreshedHeader = taskItem.querySelector(".task-menu-tabs .task-menu-tab-add") || header;
    setTaskMenuFrontHeader(taskItem, refreshedHeader);
    applyTaskMenuMemberMode(taskItem, refreshedHeader, "static");
    const task = findTask(category.tasks || [], taskId);
    const slot = getTaskMenuWidgetSlot(taskItem);
    if (task && slot && !slot.querySelector(".task-add-menu-widget")) {
      mountTaskMenuWidget(slot, createTaskAddMenuWidget(task), taskId, "add", "static");
    }
    syncTaskMenuSwapLayoutBeforeReveal(taskItem);
    focusWithoutScrolling(refreshedHeader);
    queueTaskMenuFrameReveal(taskItem, taskItem, { revealTarget: "task" });
    return true;
  }

  if (kind === "datetime") {
    const refreshedHeader = taskItem.querySelector(".task-menu-tabs .due-date-pill[data-pill-kind='datetime']")?.closest(".due-pill-group") || header;
    setTaskMenuFrontHeader(taskItem, refreshedHeader);
    applyTaskMenuMemberMode(taskItem, refreshedHeader, "static");
    const slot = getTaskMenuWidgetSlot(taskItem);
    const slotPicker = slot?.querySelector(".date-time-picker");
    if (!slotPicker) openDateTimePicker(taskItem, "date", { staticMode: true, focus: false, reveal: false });
    syncTaskMenuSwapLayoutBeforeReveal(taskItem);
    const focusTarget = refreshedHeader.querySelector?.(".due-date-pill[data-pill-kind='datetime']") || header;
    focusWithoutScrolling(focusTarget);
    queueTaskMenuFrameReveal(taskItem, taskItem, { revealTarget: "task" });
    return true;
  }

  if (kind === "tag") {
    const refreshedHeader = findTagPickerAnchor(taskId, {
      pillKind: header.dataset.pillKind || "tag-menu",
      tagName: header.dataset.tagName || ""
    }) || header;
    setTaskMenuFrontHeader(taskItem, refreshedHeader);
    applyTaskMenuMemberMode(taskItem, refreshedHeader, "static");
    const slot = getTaskMenuWidgetSlot(taskItem);
    const samePicker = slot?.querySelector(".inline-tag-picker");
    if (!samePicker) openTagPicker(category, taskId, refreshedHeader, { staticMode: true, focus: false, reveal: false });
    syncTaskMenuSwapLayoutBeforeReveal(taskItem);
    focusWithoutScrolling(refreshedHeader);
    queueTaskMenuFrameReveal(taskItem, taskItem, { revealTarget: "task" });
    return true;
  }

  return false;
}

function syncTaskMenuSwapLayoutBeforeReveal(taskItem) {
  if (!(taskItem instanceof Element) || !taskItem.isConnected) return;
  updateTaskWidgetFrameBounds();
}

function activateTaskMenuHeader(header, taskItem = header?.closest(".task-item")) {
  const category = taskItem ? getTaskCategoryFromElement(taskItem) : null;
  const taskId = taskItem?.dataset.id;
  if (!category || !taskId || !(header instanceof Element)) return false;

  if (header.matches(".task-menu-tab-notes")) {
    setTaskMenuFrontHeader(taskItem, header, "edit");
    return enterTaskEditMode(taskId, "content");
  }

  if (header.matches(".task-menu-tab-add")) {
    setTaskMenuFrontHeader(taskItem, header, "static");
    return true;
  }

  setTaskMenuFrontHeader(taskItem, header, "edit");
  taskEditModeState = { categoryId: category.id, taskId, feature: "pills" };
  persistTaskEditModeFeature("pills");
  taskItem.classList.add("task-edit-mode-active");
  const headerSurface = getTaskMenuHeaderSurface(header) || header;
  headerSurface.dataset.editModeFeature = "pills";
  headerSurface.classList.add("task-menu-header-editing");
  applyTaskMenuMemberMode(taskItem, headerSurface, "edit");

  if (header.dataset.pillKind === "datetime") {
    if (activeDateTimePicker?.dataset.taskId !== taskId) {
      openDateTimePicker(taskItem, "date");
    } else {
      setTaskMenuWidgetMode(activeDateTimePicker, "edit");
      if (!isMobileCategoryRail()) {
        requestAnimationFrame(() => focusFirstTaskMenuWidgetControl(taskItem));
      }
    }
    return true;
  }

  if (header.matches("[data-action='open-tag-picker']")) {
    if (!(activeTagPicker?.dataset.taskId === taskId && activeTagPicker?.anchor === header)) {
      openTagPicker(category, taskId, header);
    } else {
      setTaskMenuWidgetMode(activeTagPicker, "edit");
      requestAnimationFrame(() => focusFirstTaskMenuWidgetControl(taskItem));
    }
    return true;
  }

  return false;
}

function focusSubtaskTextbox(taskId) {
  appState.focusedElement = { type: "subtaskInput", taskId };
  saveViewState();
  updateFocusedTaskVisuals();
  const input = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"] > .subtask-form input`);
  focusWithoutScrolling(input);
  scrollFocusedElementIntoView(input);
}

function focusTaskInput() {
  appState.focusedElement = { type: "taskInput", taskId: appState.activeCategoryId || "" };
  saveViewState();
  updateFocusedTaskVisuals();
  const input = taskInputs.find((taskInput) => taskInput.offsetParent !== null) || taskInputs[0];
  focusWithoutScrolling(input);
  scrollFocusedElementIntoView(input);
}

function focusCrControl(controlId) {
  const control = document.getElementById(controlId);
  if (!control || control.offsetParent === null) return false;

  setFocusedCrControl(controlId);
  focusWithoutScrolling(control);
  scrollFocusedElementIntoView(control);
  return true;
}

function focusCurrentTaskSubtaskInput() {
  if (isReservedCategoryActive()) return false;

  const category = getActiveCategory();
  const taskId = getFocusedTaskId();
  const task = findTask(category?.tasks || [], taskId);
  if (!task) return false;

  task.childrenOpen = true;
  appState.focusedElement = { type: "subtaskInput", taskId };
  saveViewAndRender();
  requestAnimationFrame(() => focusSubtaskTextbox(taskId));
  return true;
}

function focusTaskEditModeForFocusedTask(feature) {
  if (isReservedCategoryActive()) return false;

  const taskId = getFocusedTaskId();
  if (!taskId) return false;

  const category = getActiveCategory();
  if (!category || !findTask(category.tasks || [], taskId)) return false;

  if (taskEditModeState?.categoryId === category.id && taskEditModeState?.taskId === taskId) {
    return focusTaskEditModeFeature(feature);
  }

  return enterTaskEditMode(taskId, feature);
}

function enterTaskEditMode(taskId, requestedFeature = "", options = {}) {
  if (isReservedCategoryActive() || !taskId) return false;

  const category = getActiveCategory();
  const task = findTask(category?.tasks || [], taskId);
  if (!category || !task) return false;

  const feature = requestedFeature ? normalizeTaskLastEditedContent(requestedFeature) : normalizeTaskLastEditedContent(task.lastEditedContent);
  taskEditModeState = { categoryId: category.id, taskId, feature };
  rememberFocusedTaskForCategory(category.id, taskId);
  if (!options.preserveTaskOpenState) {
    task.notesOpen = true;
    task.notesFieldOpen = true;
  }
  appState.focusedElement = { type: "task", taskId };
  saveViewAndRender();
  requestAnimationFrame(() => focusTaskEditModeFeature(feature));
  return true;
}

function exitTaskEditMode() {
  if (!taskEditModeState) return false;

  const taskItem = getTaskEditModeTaskItem();
  const taskId = taskEditModeState.taskId;
  taskEditModeState = null;
  clearTaskEditModeFeatureMarkers();
  taskItem?.classList.remove("task-edit-mode-active");
  if (activeDateTimePicker) {
    activeDateTimePicker.save?.({ restoreFocus: false });
  }
  if (activeTagPicker) {
    closeTagPicker({ restoreFocus: false });
  }
  document.activeElement?.blur?.();
  render();
  updateFocusedTaskVisuals();
  requestAnimationFrame(() => {
    const renderedTaskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
    const activeHeader =
      renderedTaskItem?.querySelector(":scope > .task-card-surface .task-menu-tabs .task-menu-header-front") ||
      renderedTaskItem?.querySelector(":scope > .task-card-surface .task-menu-tabs .task-menu-tab-notes");
    const focusTarget = getTaskMenuHeaderControlFromSurface(activeHeader);
    if (focusTarget) focusWithoutScrolling(focusTarget);
    if (renderedTaskItem) {
      queueTaskMenuFrameReveal(renderedTaskItem, getActiveTaskMenuContentElement(renderedTaskItem), { behavior: "auto" });
    }
  });
  return true;
}

function handleTaskEditModeKey(event) {
  if (!taskEditModeState) return false;

  const editingTitle = event.target.closest?.(".task-title.title-editing");
  if (editingTitle && (event.key === "Enter" || event.key === "Escape")) {
    return false;
  }

  if (
    event.target.matches?.("[data-action='notes']") &&
    taskEditModeState.feature === "content" &&
    ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)
  ) {
    event.stopPropagation();
    return true;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    exitTaskEditMode();
    return true;
  }

  if (activeDateTimePicker?.contains(event.target) || activeTagPicker?.contains(event.target)) {
    return false;
  }

  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return false;

  const focusedPill = event.target.closest?.("[data-pill-kind]");
  if (focusedPill && (event.key === "Enter" || event.key === " " || event.key === "Delete")) {
    event.preventDefault();
    event.stopPropagation();
    if (event.key === "Enter" || event.key === " ") {
      activateTaskEditModePill(focusedPill);
    } else {
      deleteTaskEditPill(focusedPill);
    }
    return true;
  }

  if (event.key === "Enter") {
    const titleElement = event.target.closest?.(".task-title");
    if (titleElement && getTaskEditModeFeatureFromTarget(titleElement) === "subject") {
      if (titleElement.classList.contains("title-editing")) return false;
      event.preventDefault();
      event.stopPropagation();
      startTaskEdit(taskEditModeState.taskId, titleElement);
      return true;
    }
  }

  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    return handleTaskEditModeVerticalKey(event, event.key === "ArrowDown" ? 1 : -1);
  }

  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    return handleTaskEditModeHorizontalKey(event, event.key === "ArrowRight" ? 1 : -1);
  }

  return false;
}

function handleTaskEditModeVerticalKey(event, direction) {
  const feature = getTaskEditModeFeatureFromTarget(event.target) || taskEditModeState.feature;

  if (feature === "subject" && !isEditableBoundaryReady(event.target, direction)) return false;
  if (feature === "content" || feature === "pills") {
    event.preventDefault();
    event.stopPropagation();
    return true;
  }

  event.preventDefault();
  event.stopPropagation();

  const nextFeature = getNextTaskEditModeFeature(feature, direction);
  if (nextFeature === feature) {
    focusTaskEditModeFeature(feature);
    return true;
  }

  focusTaskEditModeFeature(nextFeature);
  return true;
}

function handleTaskEditModeHorizontalKey(event, direction) {
  const feature = getTaskEditModeFeatureFromTarget(event.target) || taskEditModeState.feature;
  if (feature === "content" || feature === "pills") {
    event.preventDefault();
    event.stopPropagation();
    return true;
  }

  return false;
}

function getNextTaskEditModeFeature(feature, direction) {
  const features = ["subject", "pills", "content"];
  const currentIndex = Math.max(0, features.indexOf(feature));
  const nextIndex = Math.max(0, Math.min(features.length - 1, currentIndex + direction));
  return features[nextIndex];
}

function focusTaskEditModeFeature(feature) {
  if (!taskEditModeState) return false;

  const nextFeature = normalizeTaskLastEditedContent(feature);
  clearTaskEditModeFeatureMarkers();
  taskEditModeState.feature = nextFeature;
  persistTaskEditModeFeature(nextFeature);
  if (nextFeature === "subject") return focusTaskEditModeSubject();
  if (nextFeature === "pills") return focusTaskEditModePills();
  if (nextFeature === "content") return focusTaskEditModeContent();
  return false;
}

function persistTaskEditModeFeature(feature) {
  const category = appState.categories.find((item) => item.id === taskEditModeState?.categoryId);
  const task = findTask(category?.tasks || [], taskEditModeState?.taskId);
  if (!task) return;

  const nextFeature = normalizeTaskLastEditedContent(feature);
  if (task.lastEditedContent === nextFeature) return;

  task.lastEditedContent = nextFeature;
  touchTask(task);
  saveState();
}

function clearTaskEditModeFeatureMarkers() {
  list.querySelectorAll("[data-edit-mode-feature]").forEach((element) => {
    if (element.classList.contains("task-title")) {
      element.removeAttribute("tabindex");
    }
    delete element.dataset.editModeFeature;
  });
  list.querySelectorAll(".task-menu-header-editing").forEach((element) => {
    element.classList.remove("task-menu-header-editing");
  });
  list.querySelectorAll(".task-menu-widget-edit").forEach((element) => {
    setTaskMenuWidgetMode(element, "static");
  });
}

function getTaskEditModeTaskItem() {
  if (!taskEditModeState?.taskId) return null;
  return list.querySelector(`.task-item[data-id="${CSS.escape(taskEditModeState.taskId)}"]`);
}

function focusTaskEditModeSubject() {
  const taskItem = getTaskEditModeTaskItem();
  const titleElement = taskItem?.querySelector(":scope > .task-card-surface .task-title");
  if (!titleElement) return false;

  titleElement.dataset.editModeFeature = "subject";
  titleElement.tabIndex = 0;
  focusWithoutScrolling(titleElement);
  scrollFocusedElementIntoView(titleElement);
  return true;
}

function focusTaskEditModePills() {
  const taskItem = getTaskEditModeTaskItem();
  const activeWidget = getActiveTaskMenuContentElement(taskItem);
  const activeHeader = taskItem?.querySelector(":scope > .task-card-surface .task-menu-tabs .task-menu-header-front");
  activeHeader?.classList.add("task-menu-header-editing");
  if (activeHeader) applyTaskMenuMemberMode(taskItem, activeHeader, "edit");
  return focusFirstTaskMenuWidgetControl(taskItem) ||
    Boolean(activeWidget && scrollTaskMenuFrameIntoView(taskItem, activeWidget));
}

function focusTaskEditModeContent() {
  const category = appState.categories.find((item) => item.id === taskEditModeState?.categoryId);
  const task = findTask(category?.tasks || [], taskEditModeState?.taskId);
  if (!category || !task) return false;

  if (!task.notesOpen || task.notesFieldOpen === false) {
    task.notesOpen = true;
    task.notesFieldOpen = true;
    saveViewAndRender();
    requestAnimationFrame(() => focusTaskEditModeContent());
    return true;
  }

  const notes = getActiveTaskNotesEditor(getTaskEditModeTaskItem(), task);
  if (!notes) return false;

  const taskItem = notes.closest(".task-item");
  const notesHeader = taskItem?.querySelector(`:scope > .task-card-surface .task-menu-tab-notes[data-note-section-id="${CSS.escape(notes.dataset.noteSectionId || "notes")}"]`);
  if (notesHeader) {
    notesHeader.classList.add("task-menu-header-editing");
    applyTaskMenuMemberMode(taskItem, notesHeader, "edit");
  }
  focusWithoutScrolling(notes);
  const caret = getTaskNotesCaret(task, notes.dataset.noteSectionId || "notes");
  setContentFieldCaret(notes, caret);
  resizeNotesField(notes);
  queueTaskMenuFrameReveal(notes.closest(".task-item"), notes);
  return true;
}

function getActiveTaskNotesEditor(taskItem, task = null) {
  if (!(taskItem instanceof Element)) return null;
  const activeTask = task || findTask(getTaskCategoryFromElement(taskItem)?.tasks || [], taskItem.dataset.id);
  const sectionId = getNoteSectionIdFromMenuKind(getTaskActiveMenuKind(activeTask));
  return taskItem.querySelector(`[data-action="notes"][data-note-section-id="${CSS.escape(sectionId)}"]`) ||
    taskItem.querySelector("[data-action='notes']");
}

function getTaskEditModePillRow() {
  const taskItem = getTaskEditModeTaskItem();
  return taskItem?.querySelector(":scope > .task-card-surface .task-menu-tabs");
}

function getTaskEditModeFeatureFromTarget(target) {
  if (!(target instanceof Element)) return "";
  const taskItem = target.closest(".task-item");
  if (!taskItem || taskItem.dataset.id !== taskEditModeState?.taskId) return "";
  if (target.closest(".task-title")) return "subject";
  if (getTaskMenuHeaderControlFromTarget(target)) return "pills";
  if (target.matches("[data-action='notes'], [data-action='open-notes-field']")) return "content";
  return "";
}

function isEditableBoundaryReady(target, direction) {
  if (target instanceof HTMLTextAreaElement || target instanceof HTMLInputElement) {
    const start = target.selectionStart ?? 0;
    const end = target.selectionEnd ?? 0;
    return direction < 0 ? start === 0 && end === 0 : start === target.value.length && end === target.value.length;
  }

  if (target instanceof Element && target.matches("[contenteditable='true'], [contenteditable='plaintext-only']")) {
    return isContentEditableBoundaryReady(target, direction);
  }

  return true;
}

function isContentEditableBoundaryReady(element, direction) {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0 || !element.contains(selection.anchorNode)) return true;

  const range = selection.getRangeAt(0);
  const probe = range.cloneRange();
  if (direction < 0) {
    probe.selectNodeContents(element);
    probe.setEnd(range.startContainer, range.startOffset);
  } else {
    probe.selectNodeContents(element);
    probe.setStart(range.endContainer, range.endOffset);
  }
  return probe.toString().length === 0;
}

function focusAdjacentTaskEditPill(direction) {
  const row = getTaskEditModePillRow();
  const controls = getTaskEditModePillControls(row);
  if (!row || controls.length === 0) {
    row?.focus();
    return;
  }

  const currentIndex = controls.findIndex((control) => control === document.activeElement || control.contains(document.activeElement));
  const nextIndex = Math.max(0, Math.min(controls.length - 1, (currentIndex >= 0 ? currentIndex : direction > 0 ? -1 : controls.length) + direction));
  focusWithoutScrolling(controls[nextIndex]);
}

function getTaskEditModePillControls(row = getTaskEditModePillRow()) {
  if (!row) return [];
  const taskItem = row.closest(".task-item");
  if (!taskItem) return [];
  return getTaskMenuHeaderControls(taskItem);
}

function deleteTaskEditPill(pill) {
  const taskItem = pill.closest(".task-item");
  const category = taskItem ? getTaskCategoryFromElement(taskItem) : null;
  const task = findTask(category?.tasks || [], taskItem?.dataset.id);
  if (!task) return false;

  if (pill.dataset.pillKind === "datetime") {
    task.dueDate = "";
    task.dueTime = "";
    task.endDate = "";
    task.endTime = "";
  } else if (pill.dataset.pillKind === "custom-tag") {
    const tagName = pill.dataset.tagName || "";
    const tags = normalizeTaskTags(task.tags);
    tags.local = tags.local.filter((name) => name !== tagName);
    tags.global = tags.global.filter((name) => name !== tagName);
    task.tags = tags;
  } else {
    return false;
  }

  touchTask(task);
  saveAndRender();
  requestAnimationFrame(() => focusTaskEditModePills());
  return true;
}

function activateTaskEditModePill(pill) {
  const taskItem = pill.closest(".task-item");
  const category = taskItem ? getTaskCategoryFromElement(taskItem) : null;
  const taskId = taskItem?.dataset.id;
  if (!category || !taskId) return false;

  const pillKind = pill.dataset.pillKind || "";
  if (pillKind === "datetime") {
    if (activeDateTimePicker?.dataset.taskId === taskId) {
      activeDateTimePicker.save?.({ restoreFocus: true });
    } else {
      openDateTimePicker(taskItem, "date");
    }
    return true;
  }

  if (pillKind === "notes") {
    return focusTaskEditModeContent();
  }

  if (pill.matches("[data-action='open-tag-picker']")) {
    if (activeTagPicker?.anchor === pill) {
      closeTagPicker({ restoreFocus: true });
    } else {
      openTagPicker(category, taskId, pill);
    }
    return true;
  }

  return false;
}

function focusFocusedTaskSubject(focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId)) {
  if (focusedElement.type !== "task" || !focusedElement.taskId) return false;

  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(focusedElement.taskId)}"]`);
  const titleElement = taskItem?.querySelector(":scope > .task-card-surface .task-title");
  if (!titleElement) return false;

  taskEditModeState = null;
  clearTaskEditModeFeatureMarkers();
  startTaskEdit(focusedElement.taskId, titleElement);
  return true;
}

function collapseParentTask(category, taskId) {
  const parentId = getTaskParentId(category.tasks, taskId);
  if (!parentId) return;

  const parentTask = findTask(category.tasks, parentId);
  if (!parentTask) return;
  parentTask.notesOpen = false;
  parentTask.notesFieldOpen = false;
  parentTask.childrenOpen = false;
  resetTaskActiveMenuOnCollapse(parentTask);
  rememberFocusedTaskForCategory(category.id, parentId);
  appState.focusedElement = { type: "task", taskId: parentId };
  saveViewAndRender();
}

function handleKeyboardMoveKey(event) {
  if (!keyboardMoveState) return false;

  const actionKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Enter", " ", "Escape"];
  if (!actionKeys.includes(event.key)) return false;
  if (event.altKey || event.metaKey) return false;

  event.preventDefault();
  event.stopPropagation();

  if (event.key === "Escape") {
    cancelKeyboardMove();
    return true;
  }

  if (event.key === "Enter" || event.key === " ") {
    commitKeyboardMove();
    return true;
  }

  if (event.ctrlKey && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
    jumpKeyboardMoveCaretToEdge(event.key === "ArrowDown" ? 1 : -1);
    return true;
  }

  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    moveKeyboardCaret(event.key === "ArrowDown" ? 1 : -1);
    return true;
  }

  handleKeyboardMoveHorizontal(event);
  return true;
}

function moveKeyboardCaret(direction) {
  const slots = getKeyboardMoveSlots();
  if (!slots.length) return;

  const currentIndex = Math.max(0, slots.findIndex((slot) => slot.key === keyboardMoveState.slotKey));
  let nextIndex = Math.max(0, Math.min(slots.length - 1, currentIndex + direction));
  if (isKeyboardMoveAfterSourceSlot(slots[nextIndex])) {
    nextIndex = Math.max(0, Math.min(slots.length - 1, nextIndex + direction));
  }
  keyboardMoveState.slotKey = slots[nextIndex].key;
  refreshKeyboardMoveOriginalState();
  renderKeyboardMoveCaret();
  flashMoveControl(direction < 0 ? "previous" : "next");
}

function jumpKeyboardMoveCaretToEdge(direction) {
  const slots = getKeyboardMoveSlots();
  if (!slots.length) return;

  let nextIndex = direction > 0 ? slots.length - 1 : 0;
  if (isKeyboardMoveAfterSourceSlot(slots[nextIndex])) {
    nextIndex = Math.max(0, Math.min(slots.length - 1, nextIndex - direction));
  }
  keyboardMoveState.slotKey = slots[nextIndex].key;
  refreshKeyboardMoveOriginalState();
  renderKeyboardMoveCaret();
  flashMoveControl(direction < 0 ? "previous" : "next");
}

function refreshKeyboardMoveOriginalState() {
  if (!keyboardMoveState) return;
  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(keyboardMoveState.taskId)}"]`);
  taskItem?.classList.toggle("keyboard-moving-original", isKeyboardMoveAtOriginalSlot(keyboardMoveState.taskId));
}

function isKeyboardMoveAtOriginalSlot(taskId) {
  if (!keyboardMoveState || keyboardMoveState.taskId !== taskId) return false;
  return keyboardMoveState.slotKey === getKeyboardMoveOriginalSlotKey();
}

function getKeyboardMoveOriginalSlotKey() {
  if (!keyboardMoveState) return "";
  const category = appState.categories.find((item) => item.id === keyboardMoveState.categoryId);
  if (!category) return "";
  return createKeyboardMoveSlotKey(
    keyboardMoveState.sourceParentId || "",
    getTaskIndexInParent(category, keyboardMoveState.taskId)
  );
}

function isKeyboardMoveAfterSourceSlot(slot) {
  if (!slot || !keyboardMoveState) return false;
  const category = appState.categories.find((item) => item.id === keyboardMoveState.categoryId);
  if (!category) return false;
  const sourceParentId = keyboardMoveState.sourceParentId || "";
  if ((slot.parentId || "") !== sourceParentId) return false;
  return slot.index === getTaskIndexInParent(category, keyboardMoveState.taskId) + 1;
}

function handleKeyboardMoveHorizontal(event) {
  const shouldExpand = event.key === "ArrowRight";
  if (event.ctrlKey) {
    handleKeyboardMoveTargetChildTreeVisibility(shouldExpand);
    return;
  }
  if (event.shiftKey) {
    handleKeyboardMoveTargetLayerNavigation(shouldExpand);
    return;
  }
  handleKeyboardMoveTargetHorizontalNavigation(shouldExpand);
}

function getKeyboardMoveTargetTask() {
  const targetItem = getTaskBelowKeyboardMoveCaret();
  if (!targetItem) return;

  const category = appState.categories.find((item) => item.id === targetItem.dataset.categoryId);
  const task = findTask(category?.tasks || [], targetItem.dataset.id);
  if (!category || !task) return null;

  return { category, task, targetItem };
}

function handleKeyboardMoveTargetHorizontalNavigation(shouldExpand) {
  const target = getKeyboardMoveTargetTask();
  if (!target) return;

  if (shouldExpand) {
    if (target.task.notesOpen) {
      handleKeyboardMoveTargetLayerNavigation(true);
      return;
    }
    setKeyboardMoveTargetExpansion(target.task, true);
    return;
  }

  if (target.task.notesOpen) {
    setKeyboardMoveTargetExpansion(target.task, false);
    return;
  }

  handleKeyboardMoveTargetLayerNavigation(false);
}

function setKeyboardMoveTargetExpansion(task, shouldExpand) {
  if (!task || task.notesOpen === shouldExpand) return;
  rebaseTopRootedTaskForStructuralChange(task.id);
  task.notesOpen = shouldExpand;
  if (shouldExpand && task.notesFieldOpen === undefined) {
    task.notesFieldOpen = Boolean(task.notes);
  }
  if (!shouldExpand) {
    task.notesFieldOpen = false;
    resetTaskActiveMenuOnCollapse(task);
  }
  saveViewAndRender();
}

function handleKeyboardMoveTargetChildTreeVisibility(shouldOpen) {
  const target = getKeyboardMoveTargetTask();
  if (!target) return;

  if (target.task.childrenOpen === shouldOpen) return;
  target.task.childrenOpen = shouldOpen;
  if (!shouldOpen) collapseTaskChildTrees(target.task.subtasks || []);
  saveViewAndRender();
}

function handleKeyboardMoveTargetLayerNavigation(shouldDescend) {
  const target = getKeyboardMoveTargetTask();
  if (!target) return;

  if (shouldDescend) {
    target.task.childrenOpen = true;
    keyboardMoveState.slotKey = createKeyboardMoveSlotKey(target.task.id, 0);
    saveViewAndRender();
    return;
  }

  const parentId = target.targetItem.dataset.parentId || "";
  if (!parentId) return;

  const grandparentId = getTaskParentId(target.category.tasks, parentId) || "";
  const parentIndex = getTaskIndexInParent(target.category, parentId);
  if (parentIndex < 0) return;

  keyboardMoveState.slotKey = createKeyboardMoveSlotKey(grandparentId, parentIndex);
  saveViewAndRender();
}

function getCurrentKeyboardMoveSlot() {
  if (!keyboardMoveState) return null;

  return getKeyboardMoveSlots().find((candidate) => candidate.key === keyboardMoveState.slotKey) || null;
}

function renderKeyboardMoveCaret() {
  document.querySelectorAll(".keyboard-move-indicator").forEach((indicator) => indicator.remove());
  if (!keyboardMoveState || isReservedCategoryActive()) return;

  const category = getActiveCategory();
  if (category.id !== keyboardMoveState.categoryId || !findTask(category.tasks, keyboardMoveState.taskId)) {
    keyboardMoveState = null;
    return;
  }

  const slots = getKeyboardMoveSlots();
  let slot = slots.find((candidate) => candidate.key === keyboardMoveState.slotKey) || null;
  if (!slot) {
    slot = getCollapsedSourceParentMoveSlot(slots, category) || slots[0] || null;
    if (slot) keyboardMoveState.slotKey = slot.key;
  }
  if (!slot) return;
  if (isKeyboardMoveAtOriginalSlot(keyboardMoveState.taskId)) return;

  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(keyboardMoveState.taskId)}"]`);
  const sourceParentItem = getKeyboardMoveSourceParentItem();
  const indicatorSource = taskItem || sourceParentItem;

  const indicator = createTaskDropIndicator(indicatorSource, category.color);
  indicator.classList.add("keyboard-move-indicator");
  indicator.dataset.parentId = slot.parentId;
  indicator.dataset.index = String(slot.index);
  const reference = getKeyboardMoveReferenceElement(slot);
  slot.container.insertBefore(indicator, reference);
  scrollFocusedElementIntoView(indicator);
}

function getKeyboardMoveReferenceElement(slot) {
  return [...slot.container.children].filter((child) => child.matches?.(".task-item:not(.archived)"))[slot.index] ||
    slot.container.querySelector(":scope > .archive-bar") ||
    null;
}

function getCollapsedSourceParentMoveSlot(slots, category) {
  const sourceParentId = keyboardMoveState?.sourceParentId;
  if (!sourceParentId) return null;

  const sourceParentItem = getKeyboardMoveSourceParentItem();
  if (!sourceParentItem || sourceParentItem.classList.contains("task-open")) return null;

  const sourceGrandparentId = getTaskParentId(category.tasks, sourceParentId) || "";
  const sourceParentIndex = getTaskIndexInParent(category, sourceParentId);
  if (sourceParentIndex < 0) return null;
  return slots.find(
    (slot) =>
      slot.parentId === sourceGrandparentId &&
      slot.index === sourceParentIndex + 1
  ) || null;
}

function getKeyboardMoveSourceParentItem() {
  const sourceParentId = keyboardMoveState?.sourceParentId;
  if (!sourceParentId) return null;

  return list.querySelector(`.task-item[data-id="${CSS.escape(sourceParentId)}"]`);
}

function getKeyboardMoveSlots() {
  if (!keyboardMoveState) return [];

  const category = appState.categories.find((item) => item.id === keyboardMoveState.categoryId);
  const task = findTask(category?.tasks || [], keyboardMoveState.taskId);
  if (!category || !task) return [];

  const descendantIds = new Set(flattenTasks(task.subtasks || []).map((subtask) => subtask.id));
  descendantIds.add(task.id);
  const slots = [];
  collectKeyboardMoveSlots(getRootTaskListElement(), "", descendantIds, slots);
  return slots;
}

function collectKeyboardMoveSlots(container, parentId, invalidParentIds, slots) {
  const items = [...container.children].filter((child) => child.matches?.(".task-item:not(.archived)"));
  items.forEach((item, index) => {
    pushKeyboardMoveSlot(slots, container, parentId, index, item.dataset.id, invalidParentIds);

    if (item.classList.contains("task-children-open")) {
      const subtaskList = item.querySelector(":scope > .subtask-list");
      if (subtaskList) {
        collectKeyboardMoveSlots(subtaskList, item.dataset.id, invalidParentIds, slots);
      }
    }
  });
  pushKeyboardMoveSlot(slots, container, parentId, items.length, "", invalidParentIds);
}

function pushKeyboardMoveSlot(slots, container, parentId, index, beforeTaskId, invalidParentIds) {
  if (invalidParentIds.has(parentId)) return;
  const key = createKeyboardMoveSlotKey(parentId, index);
  if (slots.some((slot) => slot.key === key)) return;

  slots.push({
    key,
    container,
    parentId,
    index,
    beforeTaskId
  });
}

function createKeyboardMoveSlotKey(parentId, index) {
  return `${parentId || "root"}:${index}`;
}

function getTaskBelowKeyboardMoveCaret() {
  const slot = getCurrentKeyboardMoveSlot();
  const referenceTask = slot ? getKeyboardMoveReferenceElement(slot) : null;
  if (referenceTask?.matches?.(".task-item:not(.archived)") && referenceTask.dataset.id !== keyboardMoveState?.taskId) {
    return referenceTask;
  }

  const indicator = document.querySelector(".keyboard-move-indicator");
  if (!indicator) return null;

  const indicatorTop = indicator.getBoundingClientRect().top;
  return [...list.querySelectorAll(".task-item")]
    .filter((item) => item.dataset.id !== keyboardMoveState?.taskId && !item.classList.contains("archived"))
    .find((item) => item.getBoundingClientRect().top >= indicatorTop - 1) || null;
}

function commitKeyboardMove() {
  if (!keyboardMoveState) return;

  const category = appState.categories.find((item) => item.id === keyboardMoveState.categoryId);
  const taskId = keyboardMoveState.taskId;
  const slot = getKeyboardMoveSlots().find((candidate) => candidate.key === keyboardMoveState.slotKey);
  if (!category || !slot) {
    cancelKeyboardMove();
    return;
  }

  const orderedIds = getKeyboardMoveOrderedIds(category, taskId, slot);
  if (!orderedIds) {
    cancelKeyboardMove();
    return;
  }

  moveTaskToTaskList(category.tasks, taskId, slot.parentId, orderedIds);
  const movedTask = findTask(category.tasks, taskId);
  if (movedTask) touchTask(movedTask);
  taskMoveFadeId = taskId;
  rememberFocusedTaskForCategory(category.id, taskId);
  appState.focusedElement = { type: "task", taskId };
  keyboardMoveState = null;
  saveAndRender();
}

function getKeyboardMoveOrderedIds(category, taskId, slot) {
  const targetList = getTaskListForParent(category, slot.parentId);
  if (!targetList) return null;

  const sourceParentId = getTaskParentId(category.tasks, taskId);
  const sourceList = getTaskListForParent(category, sourceParentId);
  const sourceIndex = sourceList?.filter((task) => !task.archived).findIndex((task) => task.id === taskId) ?? -1;
  const targetIds = targetList.filter((task) => !task.archived).map((task) => task.id).filter((id) => id !== taskId);
  let insertionIndex = slot.index;
  if ((sourceParentId || "") === (slot.parentId || "") && sourceIndex >= 0 && sourceIndex < slot.index) {
    insertionIndex -= 1;
  }
  insertionIndex = Math.max(0, Math.min(targetIds.length, insertionIndex));
  targetIds.splice(insertionIndex, 0, taskId);
  return targetIds;
}

function cancelKeyboardMove() {
  keyboardMoveState = null;
  document.querySelectorAll(".keyboard-move-indicator").forEach((indicator) => indicator.remove());
  render();
}

function getTaskParentId(tasks, taskId, parentId = "") {
  for (const task of tasks || []) {
    if (task.id === taskId) return parentId;
    const found = getTaskParentId(task.subtasks || [], taskId, task.id);
    if (found !== null) return found;
  }
  return null;
}

function getTaskIndexInParent(category, taskId) {
  const parentId = getTaskParentId(category.tasks, taskId);
  const taskList = getTaskListForParent(category, parentId);
  return Math.max(0, taskList?.filter((task) => !task.archived).findIndex((task) => task.id === taskId) ?? 0);
}

function setActiveCategoryColor(color) {
  if (isReservedCategoryActive()) return;

  if (categoryColorInput) categoryColorInput.value = color;
  const category = getActiveCategory();
  category.color = color;
  touchCategory(category);
  saveState();
  renderTheme();
  renderCategories();
  renderColorPicker();
}

function setActiveCategoryIcon(icon) {
  if (isReservedCategoryActive()) return;
  if (!categoryIconOptions.includes(icon)) return;

  const category = getActiveCategory();
  category.icon = icon;
  touchCategory(category);
  saveState();
  renderCategories();
  renderColorPicker();
}

function renderTheme() {
  appState.theme = "dark";
  document.body.classList.remove("light-theme");

  const color = isReservedCategoryActive() ? "#ffffff" : getActiveCategory().color;
  const darkerColor = shadeHex(color, -22);
  const softColor = hexToRgb(color, 0.18);
  const contrastColor = getContrastColor(color);

  document.documentElement.style.setProperty("--accent", color);
  document.documentElement.style.setProperty("--accent-dark", darkerColor);
  document.documentElement.style.setProperty("--accent-soft", softColor);
  document.documentElement.style.setProperty("--accent-contrast", contrastColor);
}

function createColorIconPicker(options = {}) {
  const selectedColor = options.color || "#42c8bd";
  const selectedIcon = categoryIconOptions.includes(options.icon) ? options.icon : "tag";
  const picker = document.createElement("div");
  picker.className = "color-icon-picker";
  picker.style.setProperty("--cipw-selected-color", selectedColor);
  picker.style.setProperty("--cipw-selected-contrast", getContrastColor(selectedColor));

  const createSection = (label, className) => {
    const section = document.createElement("section");
    section.className = `color-icon-picker-section ${className}`;
    section.setAttribute("aria-label", label);
    const grid = document.createElement("div");
    grid.className = "color-icon-picker-grid";
    section.append(grid);
    return { section, grid };
  };

  const colorSection = createSection("color", "color-icon-picker-colors");
  const paletteColors = getColorIconPickerPalette(selectedColor);
  paletteColors.forEach((color) => {
    const isCustomColor = isCustomPaletteColor(color);
    const button = document.createElement("button");
    button.className = "cipw-tile cipw-color-tile";
    button.type = "button";
    button.dataset.cipwColor = color;
    button.dataset.cipwCustomColor = String(isCustomColor);
    button.style.setProperty("--preset-color", color);
    button.setAttribute("aria-label", `Use ${color}`);
    button.setAttribute("aria-pressed", String(color.toLowerCase() === selectedColor.toLowerCase()));
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      if (shouldSuppressColorTileClick(button)) return;
      if (confirmCustomColorWheelFromAnchor(picker, button)) return;
      closeCustomColorWheel(picker, { confirm: true });
      options.onColor?.(color);
    });
    button.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      event.stopPropagation();
      openCustomColorWheel(picker, options, button, color, {
        sourceColor: color,
        removable: isCustomColor
      });
    });
    attachColorTileLongPress(button, () => {
      openCustomColorWheel(picker, options, button, color, {
        sourceColor: color,
        removable: isCustomColor
      });
    });
    colorSection.grid.append(button);
  });

  const addTileCount = getColorIconPickerAddTileCount(paletteColors.length);
  for (let index = 0; index < addTileCount; index += 1) {
    colorSection.grid.append(createColorIconPickerAddTile(picker, options, index));
  }

  const iconSection = createSection("icon", "color-icon-picker-icons");
  categoryIconOptions.forEach((icon) => {
    const button = document.createElement("button");
    button.className = "cipw-tile cipw-icon-tile";
    button.type = "button";
    button.dataset.cipwIcon = icon;
    button.setAttribute("aria-label", `Use ${getCategoryIconLabel(icon)} icon`);
    button.setAttribute("aria-pressed", String(icon === selectedIcon));
    if (icon === "letter") button.textContent = options.letterText || "A";
    else button.innerHTML = getCategoryIconSvg(icon);
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      closeCustomColorWheel(picker, { confirm: true });
      options.onIcon?.(icon);
    });
    iconSection.grid.append(button);
  });

  picker.append(colorSection.section, iconSection.section);
  picker.addEventListener("keydown", (event) => {
    const tile = event.target.closest(".cipw-tile");
    if (!tile) return;
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      moveColorIconPickerTileFocus(picker, tile, event.key);
      return;
    }
    if (event.key === " ") {
      event.preventDefault();
      event.stopPropagation();
      tile.click();
    }
  });
  return picker;
}

function moveColorIconPickerTileFocus(picker, tile, key) {
  const grids = [...picker.querySelectorAll(".color-icon-picker-grid")];
  const grid = tile.closest(".color-icon-picker-grid");
  const gridIndex = grids.indexOf(grid);
  const gridTiles = [...grid.querySelectorAll(":scope > .cipw-tile")];
  const tileIndex = gridTiles.indexOf(tile);
  const column = tileIndex % 4;
  const row = Math.floor(tileIndex / 4);

  if (key === "ArrowLeft" || key === "ArrowRight") {
    const allTiles = grids.flatMap((item) => [...item.querySelectorAll(":scope > .cipw-tile")]);
    const index = allTiles.indexOf(tile);
    const nextIndex = Math.max(0, Math.min(allTiles.length - 1, index + (key === "ArrowRight" ? 1 : -1)));
    allTiles[nextIndex]?.focus();
    return;
  }

  const rowDirection = key === "ArrowDown" ? 1 : -1;
  const targetRow = row + rowDirection;
  const targetInGrid = gridTiles[(targetRow * 4) + column];
  if (targetInGrid) {
    targetInGrid.focus();
    return;
  }

  const adjacentGrid = grids[gridIndex + rowDirection];
  if (!adjacentGrid) return;
  const adjacentTiles = [...adjacentGrid.querySelectorAll(":scope > .cipw-tile")];
  const adjacentIndex = rowDirection > 0
    ? column
    : (Math.floor((adjacentTiles.length - 1) / 4) * 4) + column;
  adjacentTiles[adjacentIndex]?.focus();
}

function normalizePaletteColors(colors) {
  if (!Array.isArray(colors)) return [];
  const seen = new Set(presetCategoryColors.map((color) => color.toLowerCase()));
  return colors
    .filter((color) => typeof color === "string" && /^#[0-9a-f]{6}$/i.test(color))
    .map((color) => color.toLowerCase())
    .filter((color) => {
      if (seen.has(color)) return false;
      seen.add(color);
      return true;
    });
}

function getColorIconPickerPalette(selectedColor = "") {
  const colors = [...presetCategoryColors, ...normalizePaletteColors(appState.customPaletteColors)];
  if (/^#[0-9a-f]{6}$/i.test(selectedColor) && !colors.some((color) => color.toLowerCase() === selectedColor.toLowerCase())) {
    colors.push(selectedColor.toLowerCase());
  }
  return colors;
}

function isCustomPaletteColor(color) {
  const normalized = String(color || "").toLowerCase();
  return normalizePaletteColors(appState.customPaletteColors).includes(normalized);
}

function getColorIconPickerAddTileCount(colorCount) {
  const remainder = colorCount % 4;
  return remainder === 0 ? 4 : 4 - remainder;
}

function addCustomPaletteColor(color) {
  const normalized = String(color || "").toLowerCase();
  if (!/^#[0-9a-f]{6}$/.test(normalized)) return;
  appState.customPaletteColors = normalizePaletteColors([...(appState.customPaletteColors || []), normalized]);
}

function removeCustomPaletteColor(color) {
  const normalized = String(color || "").toLowerCase();
  if (!/^#[0-9a-f]{6}$/.test(normalized)) return false;
  const before = normalizePaletteColors(appState.customPaletteColors);
  appState.customPaletteColors = before.filter((item) => item !== normalized);
  return appState.customPaletteColors.length !== before.length;
}

function createColorIconPickerAddTile(picker, options, index) {
  const button = document.createElement("button");
  button.className = "cipw-tile cipw-color-tile cipw-color-add cipw-color-empty";
  button.type = "button";
  button.dataset.cipwColor = `empty-${index}`;
  button.setAttribute("aria-label", "Add palette color");
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    if (shouldSuppressColorTileClick(button)) return;
    if (confirmCustomColorWheelFromAnchor(picker, button)) return;
    toggleCustomColorWheel(picker, options, button, "");
  });
  return button;
}

function shouldSuppressColorTileClick(button) {
  if (button.dataset.suppressNextClick !== "true") return false;
  delete button.dataset.suppressNextClick;
  return true;
}

function attachColorTileLongPress(button, callback) {
  let timer = null;
  const clear = () => {
    window.clearTimeout(timer);
    timer = null;
  };
  button.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" || event.button !== 0) return;
    clear();
    timer = window.setTimeout(() => {
      timer = null;
      button.dataset.suppressNextClick = "true";
      callback();
    }, 520);
  });
  ["pointerup", "pointercancel", "pointerleave", "dragstart"].forEach((eventName) => {
    button.addEventListener(eventName, clear);
  });
}

function toggleCustomColorWheel(picker, options, anchor, initialColor = "", editOptions = {}) {
  const openWheel = picker.querySelector(".custom-color-wheel");
  if (openWheel?.cipwAnchor === anchor) {
    closeCustomColorWheel(picker, { confirm: true });
    focusWithoutScrolling(anchor);
    return;
  }
  openCustomColorWheel(picker, options, anchor, initialColor, editOptions);
}

function confirmCustomColorWheelFromAnchor(picker, anchor) {
  const openWheel = picker.querySelector(".custom-color-wheel");
  if (openWheel?.cipwAnchor !== anchor) return false;
  closeCustomColorWheel(picker, { confirm: true });
  focusWithoutScrolling(anchor);
  return true;
}

function closeCustomColorWheel(picker, options = {}) {
  const wheel = picker?.querySelector(".custom-color-wheel");
  if (wheel && options.confirm) {
    finalizeCustomColorWheel(wheel);
  }
  wheel?.remove();
  if (picker) {
    delete picker.customColorWheelAnchor;
  }
}

function finalizeCustomColorWheel(wheel) {
  const options = wheel.cipwOptions;
  const selectedColor = wheel.dataset.currentColor || "";
  const sourceColor = wheel.dataset.sourceColor || "";
  if (wheel.dataset.dirty !== "true") return;
  if (wheel.dataset.cleared === "true") {
    if (/^#[0-9a-f]{6}$/i.test(sourceColor)) {
      options?.onClearColor?.();
      if (wheel.dataset.removable === "true") {
        removeCustomPaletteColor(sourceColor);
      }
      options?.onColorCommit?.();
    }
    return;
  }
  if (!/^#[0-9a-f]{6}$/i.test(selectedColor)) return;
  if (
    wheel.dataset.removable === "true" &&
    /^#[0-9a-f]{6}$/i.test(sourceColor) &&
    sourceColor.toLowerCase() !== selectedColor.toLowerCase()
  ) {
    removeCustomPaletteColor(sourceColor);
  }
  addCustomPaletteColor(selectedColor);
  options?.onColor?.(selectedColor);
  options?.onColorCommit?.();
}

function openCustomColorWheel(picker, options, anchor, initialColor = "", editOptions = {}) {
  closeCustomColorWheel(picker, { confirm: true });
  const startColor = /^#[0-9a-f]{6}$/i.test(initialColor) ? initialColor : "";
  let selectedColor = startColor || "#42c8bd";
  let position = getColorWheelPositionFromHex(selectedColor);

  const wheel = document.createElement("div");
  wheel.className = "custom-color-wheel";
  wheel.setAttribute("role", "dialog");
  wheel.setAttribute("aria-label", "Custom color picker");
  wheel.dataset.sourceColor = editOptions.sourceColor || "";
  wheel.dataset.removable = String(Boolean(editOptions.removable));
  wheel.dataset.cleared = "false";
  wheel.dataset.committedColor = "";
  wheel.dataset.currentColor = selectedColor;
  wheel.dataset.dirty = "false";
  wheel.cipwOptions = options;

  const surface = document.createElement("div");
  surface.className = "custom-color-wheel-surface";
  surface.tabIndex = 0;

  const indicator = document.createElement("span");
  indicator.className = "custom-color-wheel-indicator";
  indicator.setAttribute("aria-hidden", "true");
  surface.append(indicator);

  const footer = document.createElement("div");
  footer.className = "custom-color-wheel-footer";
  const preview = document.createElement("button");
  preview.className = "custom-color-wheel-preview";
  preview.type = "button";
  preview.setAttribute("aria-label", "Use custom color");
  const clear = document.createElement("button");
  clear.className = "custom-color-wheel-clear";
  clear.type = "button";
  clear.textContent = "clear";
  clear.setAttribute("aria-label", "Clear custom color");
  footer.append(preview, clear);
  wheel.append(surface, footer);

  const renderWheel = () => {
    surface.style.setProperty("--custom-wheel-hue", String(Math.round(position.x * 360)));
    indicator.style.left = `${position.x * 100}%`;
    indicator.style.top = `${position.y * 100}%`;
    indicator.style.setProperty("--custom-wheel-color", selectedColor);
    preview.classList.toggle("empty", !selectedColor);
    preview.style.setProperty("--custom-wheel-color", selectedColor || "#252b2d");
    anchor.style.setProperty("--preset-color", selectedColor || "");
    anchor.classList.toggle("cipw-color-empty", !selectedColor);
    wheel.dataset.currentColor = selectedColor;
  };

  const selectColorAt = (clientX, clientY, commit = false) => {
    const rect = surface.getBoundingClientRect();
    position = {
      x: Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width))),
      y: Math.max(0, Math.min(1, (clientY - rect.top) / Math.max(1, rect.height)))
    };
    selectedColor = getHexFromColorWheelPosition(position);
    wheel.dataset.cleared = "false";
    wheel.dataset.dirty = "true";
    renderWheel();
    if (commit) finalizeCustomColorWheel(wheel);
  };

  surface.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    event.stopPropagation();
    surface.setPointerCapture?.(event.pointerId);
    selectColorAt(event.clientX, event.clientY, false);
  });
  surface.addEventListener("pointermove", (event) => {
    if (!surface.hasPointerCapture?.(event.pointerId)) return;
    event.preventDefault();
    event.stopPropagation();
    selectColorAt(event.clientX, event.clientY, false);
  });
  surface.addEventListener("pointerup", (event) => {
    if (!surface.hasPointerCapture?.(event.pointerId)) return;
    event.preventDefault();
    event.stopPropagation();
    surface.releasePointerCapture?.(event.pointerId);
    selectColorAt(event.clientX, event.clientY, false);
  });
  surface.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Enter", " "].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.key === "Enter" || event.key === " ") {
      finalizeCustomColorWheel(wheel);
      return;
    }
    const step = event.shiftKey ? 0.1 : 0.025;
    position = {
      x: Math.max(0, Math.min(1, position.x + (event.key === "ArrowRight" ? step : event.key === "ArrowLeft" ? -step : 0))),
      y: Math.max(0, Math.min(1, position.y + (event.key === "ArrowDown" ? step : event.key === "ArrowUp" ? -step : 0)))
    };
    selectedColor = getHexFromColorWheelPosition(position);
    wheel.dataset.cleared = "false";
    wheel.dataset.dirty = "true";
    renderWheel();
  });

  preview.addEventListener("click", (event) => {
    event.stopPropagation();
    surface.focus();
  });
  clear.addEventListener("click", (event) => {
    event.stopPropagation();
    selectedColor = "";
    wheel.dataset.cleared = "true";
    wheel.dataset.committedColor = "";
    wheel.dataset.dirty = "true";
    renderWheel();
  });

  picker.append(wheel);
  wheel.cipwAnchor = anchor;
  picker.customColorWheelAnchor = anchor;
  renderWheel();
  requestAnimationFrame(() => {
    wheel.style.left = `${Math.max(0, anchor.offsetLeft)}px`;
    surface.focus();
  });
}

function getHexFromColorWheelPosition(position) {
  const hue = Math.round(position.x * 360);
  const saturation = 0.52 + ((1 - position.y) * 0.22);
  const value = 1 - (position.y * 0.42);
  return hsvToHex(hue, saturation, value);
}

function getColorWheelPositionFromHex(color) {
  const hsv = hexToHsv(color);
  if (!hsv) return { x: 0.48, y: 0.22 };
  return {
    x: Math.max(0, Math.min(1, hsv.h / 360)),
    y: Math.max(0, Math.min(1, (1 - hsv.v) / 0.42))
  };
}

function hsvToHex(h, s, v) {
  const hue = (((h % 360) + 360) % 360) / 60;
  const chroma = v * s;
  const x = chroma * (1 - Math.abs((hue % 2) - 1));
  let [r1, g1, b1] = [0, 0, 0];
  if (hue < 1) [r1, g1, b1] = [chroma, x, 0];
  else if (hue < 2) [r1, g1, b1] = [x, chroma, 0];
  else if (hue < 3) [r1, g1, b1] = [0, chroma, x];
  else if (hue < 4) [r1, g1, b1] = [0, x, chroma];
  else if (hue < 5) [r1, g1, b1] = [x, 0, chroma];
  else [r1, g1, b1] = [chroma, 0, x];
  const m = v - chroma;
  return [r1, g1, b1]
    .map((channel) => Math.round((channel + m) * 255))
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("")
    .replace(/^/, "#");
}

function hexToHsv(hex) {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex || "");
  if (!match) return null;
  const value = match[1];
  const r = Number.parseInt(value.slice(0, 2), 16) / 255;
  const g = Number.parseInt(value.slice(2, 4), 16) / 255;
  const b = Number.parseInt(value.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let h = 0;
  if (delta) {
    if (max === r) h = 60 * (((g - b) / delta) % 6);
    else if (max === g) h = 60 * (((b - r) / delta) + 2);
    else h = 60 * (((r - g) / delta) + 4);
  }
  if (h < 0) h += 360;
  return {
    h,
    s: max === 0 ? 0 : delta / max,
    v: max
  };
}

function hslToHex(h, s, l) {
  const saturation = s / 100;
  const lightness = l / 100;
  const chroma = (1 - Math.abs((2 * lightness) - 1)) * saturation;
  const hp = ((h % 360) + 360) % 360 / 60;
  const x = chroma * (1 - Math.abs((hp % 2) - 1));
  let [r1, g1, b1] = [0, 0, 0];
  if (hp < 1) [r1, g1, b1] = [chroma, x, 0];
  else if (hp < 2) [r1, g1, b1] = [x, chroma, 0];
  else if (hp < 3) [r1, g1, b1] = [0, chroma, x];
  else if (hp < 4) [r1, g1, b1] = [0, x, chroma];
  else if (hp < 5) [r1, g1, b1] = [x, 0, chroma];
  else [r1, g1, b1] = [chroma, 0, x];
  const m = lightness - chroma / 2;
  return [r1, g1, b1]
    .map((channel) => Math.round((channel + m) * 255))
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("")
    .replace(/^/, "#");
}

function hexToHsl(hex) {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex || "");
  if (!match) return null;
  const value = match[1];
  const r = Number.parseInt(value.slice(0, 2), 16) / 255;
  const g = Number.parseInt(value.slice(2, 4), 16) / 255;
  const b = Number.parseInt(value.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let h = 0;
  if (delta) {
    if (max === r) h = 60 * (((g - b) / delta) % 6);
    else if (max === g) h = 60 * (((b - r) / delta) + 2);
    else h = 60 * (((r - g) / delta) + 4);
  }
  if (h < 0) h += 360;
  const l = (max + min) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs((2 * l) - 1));
  return { h, s: s * 100, l: l * 100 };
}

function getOpenColorIconPicker() {
  const categoryPicker = !categoryColorMenu?.hidden
    ? categoryColorMenu.querySelector(".color-icon-picker")
    : null;
  return categoryPicker || getOpenTagColorIconPicker() || null;
}

function closeOpenColorIconPicker(options = {}) {
  const picker = getOpenColorIconPicker();
  if (!picker) return false;
  const restoreFocus = options.restoreFocus !== false;
  if (categoryColorMenu?.contains(picker)) {
    closeCategoryColorMenu();
    if (restoreFocus) focusWithoutScrolling(categoryColorToggle);
    return true;
  }

  const anchor = picker.cipwAnchor || picker.closest(".tag-picker-option-row")?.querySelector(".tag-picker-option");
  closeCustomColorWheel(picker, { confirm: true });
  picker.remove();
  anchor?.removeAttribute("aria-expanded");
  activeTagCustomization = null;
  if (restoreFocus) focusWithoutScrolling(anchor);
  return true;
}

function handleColorIconPickerKeydown(event) {
  const openPicker = getOpenColorIconPicker();
  if (!openPicker && event.key === "Enter") {
    if (event.target === categoryColorToggle) {
      event.preventDefault();
      event.stopImmediatePropagation();
      categoryColorToggle.click();
      return;
    }
    const tagOption = event.target.closest?.(".tag-picker-option");
    if (tagOption) {
      event.preventDefault();
      event.stopImmediatePropagation();
      tagOption.click();
    }
    return;
  }
  if (!openPicker) return;

  if (event.key === "Escape" || event.key === "Enter") {
    event.preventDefault();
    event.stopImmediatePropagation();
    closeOpenColorIconPicker();
    return;
  }

  if (event.target.closest?.(".custom-color-wheel")) {
    return;
  }

  const tiles = [...openPicker.querySelectorAll(".cipw-tile")];
  const currentTile = openPicker.contains(event.target)
    ? event.target.closest?.(".cipw-tile")
    : null;
  const tile = currentTile || tiles.find((item) => item.getAttribute("aria-pressed") === "true") || tiles[0];
  if (!tile) return;

  if (event.key === " ") {
    event.preventDefault();
    event.stopImmediatePropagation();
    tile.click();
    return;
  }

  if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  moveColorIconPickerTileFocus(openPicker, tile, event.key);
}

function handleColorIconPickerOutsidePointer(event) {
  const picker = getOpenColorIconPicker();
  if (!picker || picker.contains(event.target)) return;
  const anchor = picker.cipwAnchor || (categoryColorMenu?.contains(picker) ? categoryColorToggle : null);
  if (anchor?.contains?.(event.target)) return;
  closeOpenColorIconPicker({ restoreFocus: false });
}

function renderColorPalette() {
  if (!categoryColorMenu) return;

  const activeCategory = getActiveCategory();
  categoryColorMenu.replaceChildren();
  categoryColorMenu.append(createColorIconPicker({
    color: isReservedCategoryActive() ? "#ffffff" : activeCategory.color,
    icon: getCategoryIcon(activeCategory),
    letterText: getCategoryInitial(activeCategory.name),
    onColor: (color) => {
      setActiveCategoryColor(color);
      flushCloudSave();
      requestAnimationFrame(() => categoryColorMenu.querySelector('[aria-pressed="true"]')?.focus());
    },
    onClearColor: () => {
      setActiveCategoryColor("#42c8bd");
      flushCloudSave();
      requestAnimationFrame(() => categoryColorMenu.querySelector('[aria-pressed="true"]')?.focus());
    },
    onIcon: (icon) => {
      setActiveCategoryIcon(icon);
      flushCloudSave();
      requestAnimationFrame(() => categoryColorMenu.querySelector('.cipw-icon-tile[aria-pressed="true"]')?.focus());
    }
  }));
}

function renderColorPicker() {
  if (!categoryColorPicker || !categoryColorToggle || !categoryColorInput) return;

  const disabled = isReservedCategoryActive();
  const activeCategory = getActiveCategory();
  categoryColorPicker.classList.toggle("disabled", disabled);
  categoryColorToggle.disabled = disabled;
  categoryColorToggle.setAttribute("aria-disabled", String(disabled));
  if (disabled) renderReservedCategoryBadge(categoryColorToggle);
  else renderCategoryBadge(categoryColorToggle, activeCategory);
  if (disabled) closeCategoryColorMenu();
  renderColorPalette();
}

class SubjectCheckbox {
  constructor(task, completionPending, completionRemainingMs) {
    this.task = task;
    this.completionPending = completionPending;
    this.completionRemainingMs = completionRemainingMs;
  }

  render() {
    const taskHandle = document.createElement("span");
    taskHandle.className = "task-handle";
    taskHandle.setAttribute("role", "button");
    taskHandle.setAttribute("aria-label", `Reorder ${this.task.title || "task"}`);
    taskHandle.tabIndex = 0;
    taskHandle.innerHTML = "<span></span><span></span><span></span>";

    const checkbox = document.createElement("input");
    checkbox.className = "task-check";
    checkbox.type = "checkbox";
    checkbox.checked = this.task.completed || this.completionPending;
    checkbox.setAttribute("data-action", "toggle");
    checkbox.setAttribute("aria-label", `Mark ${this.task.title} as complete`);

    const checkboxVisual = document.createElement("span");
    checkboxVisual.className = "task-check-visual";
    checkboxVisual.setAttribute("aria-hidden", "true");

    const checkboxWrap = document.createElement("label");
    checkboxWrap.className = `task-check-wrap${this.completionPending ? " completion-pending" : ""}`;
    checkboxWrap.style.setProperty(
      "--task-check-timer-duration",
      `${Math.max(1, this.completionRemainingMs)}ms`
    );
    checkboxWrap.append(checkbox, checkboxVisual);

    const host = document.createElement("div");
    host.className = "task-controls task-checkbox-host";
    host.append(taskHandle, checkboxWrap);
    return host;
  }
}

class SubjectLine {
  constructor(task) {
    this.task = task;
  }

  render() {
    const taskContent = document.createElement("div");
    taskContent.className = "task-content task-subject-line";

    const title = document.createElement("span");
    title.className = `task-title${this.task.title ? "" : " empty"}`;
    if (this.task.title) appendFormattedInline(title, this.task.title);
    else title.textContent = "task name...";

    const titleLine = document.createElement("div");
    titleLine.className = "task-title-line";

    const subjectFlow = document.createElement("div");
    subjectFlow.className = "task-subject-flow";
    subjectFlow.append(title);

    titleLine.append(subjectFlow);
    taskContent.append(titleLine);
    return { host: taskContent, titleLine };
  }
}

class InlinePillRowPulltab {
  constructor(task, category) {
    this.task = task;
    this.category = category;
  }

  render() {
    if (this.task.notesOpen) return null;

    const row = document.createElement("div");
    row.className = "task-due-meta collapsed-subject-pill-meta inline-tag-row task-iprpt";
    const minWidth = getInlineTagRowInitialWidth(this.task);
    row.dataset.hasDatetime = this.task.dueDate ? "true" : "false";
    row.style.setProperty("--inline-tag-row-min-width", `${minWidth}px`);
    bindInlineTagRowGestures(row);
    appendCollapsedSubjectPills(row, this.task, this.category);
    if (!row.childElementCount) return null;

    const width = getRenderedInlineTagRowWidth(this.task, row, minWidth);
    row.style.setProperty("--inline-tag-row-width-current", `${width}px`);
    rememberInlineTagRowMetrics(row, width);
    return { row, width };
  }
}

class RightControlCluster {
  constructor(task, childTasks, contextButton, mobileNestToggle, mobileCardToggle, exportJsonButton, deleteButton) {
    this.task = task;
    this.childTasks = childTasks;
    this.contextButton = contextButton;
    this.mobileNestToggle = mobileNestToggle;
    this.mobileCardToggle = mobileCardToggle;
    this.exportJsonButton = exportJsonButton;
    this.deleteButton = deleteButton;
  }

  render() {
    const cluster = document.createElement("div");
    cluster.className = "task-right-controls";
    cluster.append(this.mobileNestToggle, this.mobileCardToggle, this.contextButton, this.exportJsonButton, this.deleteButton);
    return cluster;
  }
}

class SubjectRow {
  constructor({ task, category, completionPending, completionRemainingMs, childTasks, contextButton, mobileNestToggle, mobileCardToggle, exportJsonButton, deleteButton }) {
    this.task = task;
    this.category = category;
    this.completionPending = completionPending;
    this.completionRemainingMs = completionRemainingMs;
    this.childTasks = childTasks;
    this.contextButton = contextButton;
    this.mobileNestToggle = mobileNestToggle;
    this.mobileCardToggle = mobileCardToggle;
    this.exportJsonButton = exportJsonButton;
    this.deleteButton = deleteButton;
  }

  render() {
    const row = document.createElement("div");
    row.className = `task-subject-row${this.task.notesOpen ? " expanded" : " collapsed"}`;

    const checkbox = new SubjectCheckbox(this.task, this.completionPending, this.completionRemainingMs).render();
    const subjectLine = new SubjectLine(this.task).render();
    const iprpt = new InlinePillRowPulltab(this.task, this.category).render();
    const rightControls = new RightControlCluster(
      this.task,
      this.childTasks,
      this.contextButton,
      this.mobileNestToggle,
      this.mobileCardToggle,
      this.exportJsonButton,
      this.deleteButton
    ).render();

    if (iprpt?.width) {
      row.style.setProperty("--inline-tag-row-active-width", `${iprpt.width}px`);
      subjectLine.titleLine.style.setProperty("--inline-tag-row-active-width", `${iprpt.width}px`);
    }

    row.append(checkbox, subjectLine.host);
    if (iprpt?.row) row.append(iprpt.row);
    row.append(rightControls);
    return row;
  }
}

class TabMenuMember {
  constructor(task, category) {
    this.task = task;
    this.category = category;
  }

  get kind() {
    return "";
  }

  isActive() {
    return getTaskActiveMenuKind(this.task) === this.kind;
  }

  renderHeader() {
    return null;
  }

  renderWidget() {
    return null;
  }

  render() {
    const member = document.createElement("section");
    member.className = `task-tab-menu-member task-folder-menu-member task-tab-menu-member-${this.kind}`;
    member.dataset.taskMenuKind = this.kind;
    member.dataset.taskMenuMode = this.isActive() ? "static" : "back";
    if (this.isActive()) {
      member.classList.add("task-menu-member-front", "task-menu-member-static");
    }

    const headerWrap = document.createElement("div");
    headerWrap.className = "task-menu-member-header";
    const header = this.renderHeader(headerWrap);
    if (header) headerWrap.append(header);
    member.append(headerWrap);

    const widgetSlot = document.createElement("div");
    widgetSlot.className = "task-menu-widget-slot task-menu-member-widget";
    widgetSlot.dataset.taskMenuKind = this.kind;
    if (this.isActive()) {
      const widget = this.renderWidget();
      if (widget) {
        mountTaskMenuWidget(
          widgetSlot,
          widget,
          this.task.id,
          this.kind,
          taskEditModeState?.taskId === this.task.id && taskEditModeState?.feature === "content" ? "edit" : "static"
        );
      }
    }
    member.append(widgetSlot);

    return member;
  }
}

class DocTabMenuMember extends TabMenuMember {
  constructor(task, category, section) {
    super(task, category);
    this.section = section || getTaskNoteSections(task)[0];
  }

  get kind() {
    return getNotesMenuKind(this.section.id);
  }

  renderHeader() {
    return createTaskNotesMenuTab(this.task, this.section);
  }

  renderWidget() {
    return createTaskNotesWidget(this.task, this.section);
  }
}

class AddTabMenuMember extends TabMenuMember {
  get kind() {
    return "add";
  }

  renderHeader() {
    return createTaskAddMenuTab(this.task);
  }

  renderWidget() {
    return createTaskAddMenuWidget(this.task);
  }
}

class DateTimeTabMenuMember extends TabMenuMember {
  get kind() {
    return "datetime";
  }

  renderHeader() {
    return createTaskDateTimePillGroup(this.task);
  }
}

class TagsTabMenuMember extends TabMenuMember {
  get kind() {
    return "tag";
  }

  renderHeader(container) {
    appendTaskTagMenuPills(container, this.task, this.category);
  }
}

class TabMenu {
  constructor(task, category, favoriteButton, pillPinButton) {
    this.task = task;
    this.category = category;
    this.favoriteButton = favoriteButton;
    this.pillPinButton = pillPinButton;
    this.members = getTaskTabMenuMembers(task).map((member) => {
      if (member.type === "notes") return new DocTabMenuMember(task, category, member);
      if (member.type === "datetime") return new DateTimeTabMenuMember(task, category);
      if (member.type === "tag") return new TagsTabMenuMember(task, category);
      return new AddTabMenuMember(task, category);
    });
  }

  render() {
    if (!this.task.notesOpen) return { region: null };

    const region = document.createElement("div");
    region.className = "task-menu-region task-tab-menu task-folder-menu";

    const stack = document.createElement("div");
    stack.className = "task-due-meta task-menu-tabs task-tab-menu-rail task-menu-folder-stack";
    stack.append(this.favoriteButton, this.pillPinButton);

    this.members.forEach((member) => {
      const memberElement = member.render();
      if (memberElement.childElementCount) stack.append(memberElement);
    });

    region.append(stack);
    return { region };
  }
}

function createTaskElement(task, category = getActiveCategory(), depth = 0, parentTaskId = "") {
  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  const item = document.createElement("li");
  const completionPending = isTaskCompletionPending(task);
  const completionRemainingMs = getTaskCompletionRemainingMs(task);
  item.className = `task-item${task.completed ? " completed" : ""}`;
  item.classList.toggle("archived", Boolean(task.archived));
  item.classList.toggle("task-open", Boolean(task.notesOpen));
  item.classList.toggle("task-children-open", Boolean(task.childrenOpen));
  item.classList.toggle("completion-pending", completionPending);
  item.classList.toggle("task-pinned", Boolean(task.pinned));
  item.classList.toggle("task-favorite", Boolean(task.favorite));
  item.classList.toggle("task-focused", focusedElement.type === "task" && task.id === focusedElement.taskId);
  item.classList.remove("task-edit-mode-active");
  item.classList.toggle("keyboard-moving", keyboardMoveState?.taskId === task.id);
  item.classList.toggle("keyboard-moving-original", isKeyboardMoveAtOriginalSlot(task.id));
  item.classList.toggle(
    "keyboard-move-source-parent",
    Boolean(keyboardMoveState?.sourceParentId === task.id && !task.notesOpen)
  );
  if (task.id === taskMoveFadeId) {
    item.classList.add("move-fade");
    window.setTimeout(() => {
      item.classList.remove("move-fade");
      if (taskMoveFadeId === task.id) taskMoveFadeId = null;
    }, 520);
  }
  if (task.id === taskPinAnimationId) {
    item.classList.add("pin-animating");
    window.setTimeout(() => {
      item.classList.remove("pin-animating");
      if (taskPinAnimationId === task.id) taskPinAnimationId = "";
    }, 420);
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
  item.style.setProperty("--task-open-outline-color", hexToRgb(category.color, 0.34));

  const cardSurface = document.createElement("div");
  cardSurface.className = "task-card-surface";

  const favoriteButton = document.createElement("button");
  favoriteButton.className = `task-favorite-pill task-state-toggle-tab${task.favorite ? " active" : " inactive"}`;
  favoriteButton.type = "button";
  favoriteButton.dataset.action = "toggle-favorite";
  favoriteButton.dataset.pillKind = "favorite";
  favoriteButton.setAttribute("aria-label", task.favorite ? "Remove task from favorites" : "Add task to favorites");
  favoriteButton.setAttribute("aria-pressed", String(Boolean(task.favorite)));
  favoriteButton.title = task.favorite ? "Remove from favorites" : "Add to favorites";

  const pillPinButton = document.createElement("button");
  pillPinButton.className = `task-pill-pin task-state-toggle-tab${task.pinned ? " active" : " inactive"}`;
  pillPinButton.type = "button";
  pillPinButton.dataset.action = "toggle-pin";
  pillPinButton.dataset.pillKind = "pin";
  pillPinButton.setAttribute("aria-label", task.pinned ? "Unpin task" : "Pin task");
  pillPinButton.setAttribute("aria-pressed", String(Boolean(task.pinned)));
  pillPinButton.title = task.pinned ? "Unpin task" : "Pin task";
  pillPinButton.innerHTML = iconSvg("pin");

  const childTasks = task.subtasks || [];
  const shouldRenderChildTree = Boolean(task.childrenOpen);

  let subtaskForm = null;
  let subtaskList = null;

  if (shouldRenderChildTree) {
    subtaskForm = document.createElement("form");
    subtaskForm.className = "subtask-form";
    subtaskForm.classList.toggle(
      "subtask-input-focused",
      focusedElement.type === "subtaskInput" && focusedElement.taskId === task.id
    );
    subtaskForm.innerHTML = `
      <label class="sr-only">New sub-task</label>
      <input type="text" placeholder="new sub-task" maxlength="240" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" data-lpignore="true" data-form-type="other">
      <button type="submit" aria-label="Add sub-task">
        ${iconSvg("enter", "enter-glyph")}
      </button>
    `;
    subtaskForm.classList.add("notes-panel-main");
  }

  if (shouldRenderChildTree) {
    subtaskList = document.createElement("ul");
    subtaskList.className = "subtask-list";
    renderTaskStack(subtaskList, childTasks, category, depth + 1, task.id);
    subtaskList.classList.add("notes-panel-main");
  }

  const exportJsonButton = document.createElement("button");
  exportJsonButton.className = "icon-button export-json";
  exportJsonButton.type = "button";
  exportJsonButton.dataset.action = "export-json";
  exportJsonButton.textContent = "{}";
  exportJsonButton.setAttribute("aria-label", `Export ${task.title} as JSON`);
  exportJsonButton.title = "Export as JSON";

  const deleteButton = document.createElement("button");
  deleteButton.className = "icon-button delete";
  deleteButton.type = "button";
  deleteButton.innerHTML = iconSvg("trash");
  deleteButton.dataset.action = "delete";
  deleteButton.setAttribute("aria-label", `Delete ${task.title}`);

  const contextButton = document.createElement("button");
  contextButton.className = "task-context-toggle context-menu-button";
  contextButton.type = "button";
  contextButton.dataset.action = "open-task-context";
  contextButton.innerHTML = contextMenuDotsMarkup();
  contextButton.setAttribute("aria-label", `Actions for ${task.title || "task"}`);
  contextButton.setAttribute("aria-haspopup", "menu");
  contextButton.setAttribute("aria-expanded", "false");

  const mobileCardToggle = document.createElement("button");
  const taskCardState = isTaskMaximized(task.id) ? "maximized" : task.notesOpen ? "open" : "closed";
  mobileCardToggle.className = `mobile-task-card-toggle task-card-state-iws ${taskCardState}`;
  mobileCardToggle.type = "button";
  mobileCardToggle.dataset.action = "task-card-state";
  mobileCardToggle.dataset.taskCardState = taskCardState;
  mobileCardToggle.innerHTML = getTaskCardStateIconMarkup(taskCardState);
  mobileCardToggle.setAttribute("aria-label", `Task display state: ${taskCardState}`);
  mobileCardToggle.setAttribute("aria-expanded", String(Boolean(task.notesOpen)));
  if (taskCardStateWheelReady) attachTaskCardStateWheel(mobileCardToggle, category, task.id);

  const mobileNestToggle = document.createElement("button");
  mobileNestToggle.className = `mobile-task-nest-toggle mobile-task-nest-indicator${
    task.childrenOpen ? " open" : childTasks.length ? " populated" : " empty"
  }`;
  mobileNestToggle.type = "button";
  mobileNestToggle.dataset.action = "toggle-task-children";
  mobileNestToggle.setAttribute(
    "aria-label",
    task.childrenOpen ? "Hide nested tasks" : childTasks.length ? "Show nested tasks" : "Add nested task"
  );
  mobileNestToggle.setAttribute("aria-expanded", String(Boolean(task.childrenOpen)));
  mobileNestToggle.textContent = formatTaskChildCount(childTasks.length);

  const subjectRow = new SubjectRow({
    task,
    category,
    completionPending,
    completionRemainingMs,
    childTasks,
    contextButton,
    mobileNestToggle,
    mobileCardToggle,
    exportJsonButton,
    deleteButton
  }).render();
  cardSurface.append(subjectRow);

  const tabMenu = new TabMenu(task, category, favoriteButton, pillPinButton).render();
  if (tabMenu.region) cardSurface.append(tabMenu.region);
  if (keyboardMoveState?.taskId === task.id) {
    cardSurface.append(createMoveMarqueeElement());
  }
  item.append(cardSurface);
  if (subtaskForm) item.append(subtaskForm);
  if (subtaskList) item.append(subtaskList);

  return item;
}

function createTaskNotesMenuTab(task, section = getTaskNoteSections(task)[0]) {
  const tab = document.createElement("button");
  tab.className = "task-menu-tab task-menu-tab-notes";
  const sectionKind = getNotesMenuKind(section.id);
  if (getTaskActiveMenuKind(task) === sectionKind) tab.classList.add("task-menu-header-front");
  if (
    taskEditModeState?.taskId === task.id &&
    taskEditModeState?.feature === "content" &&
    getTaskActiveMenuKind(task) === sectionKind
  ) {
    tab.classList.add("task-menu-header-front");
    tab.classList.add("task-menu-header-editing");
  }
  tab.type = "button";
  tab.dataset.action = "open-notes-field";
  tab.dataset.pillKind = "notes";
  tab.dataset.noteSectionId = section.id;
  tab.dataset.taskMenuKind = sectionKind;
  tab.setAttribute("aria-label", "Edit document content");
  tab.setAttribute("aria-selected", "true");
  tab.title = section.title || "Doc";
  tab.innerHTML = iconSvg("message");
  const label = document.createElement("span");
  label.textContent = section.title || "doc";
  tab.append(label);
  if (section.content) tab.classList.add("task-menu-tab-populated");
  return tab;
}

function createTaskAddMenuTab(task) {
  const tab = document.createElement("button");
  tab.className = "task-menu-tab task-menu-tab-add";
  if (getTaskActiveMenuKind(task) === "add") tab.classList.add("task-menu-header-front");
  tab.type = "button";
  tab.dataset.action = "open-add-task-menu-member";
  tab.dataset.pillKind = "add";
  tab.dataset.taskMenuKind = "add";
  tab.setAttribute("aria-label", "Add task menu section");
  tab.title = "Add section";
  tab.innerHTML = iconSvg("plus");
  return tab;
}

function shouldShowTaskReorderHandles() {
  if (isReservedCategoryActive()) return false;
  return appState.showTaskReorderHandles !== false;
}

function shouldShowTaskCheckboxes() {
  return true;
}

function formatTaskChildCount(count) {
  if (count > 9) return ">9";
  return `+${Math.max(0, count)}`;
}

function isTimedCompletionStackingActive() {
  return false;
}

function getTimedCompletionSeconds() {
  return normalizeTimedCompletionSeconds(appState.timedCompletionSeconds);
}

function normalizeTimedCompletionSeconds(value) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed)) return defaultTimedCompletionSeconds;
  return Math.min(maxTimedCompletionSeconds, Math.max(minTimedCompletionSeconds, parsed));
}

function normalizeUiScale(value) {
  const scale = Number(value);
  if (!Number.isFinite(scale)) return defaultUiScale;
  return Math.min(maxUiScale, Math.max(minUiScale, Math.round(scale * 20) / 20));
}

function handleTaskCompletionToggle(category, taskId, checked) {
  const taskBeforeToggle = findTask(category.tasks, taskId);
  const shouldAutoArchive = checked && Boolean(category.autoArchiveCompleted);
  const shouldUnarchive = !checked && Boolean(taskBeforeToggle?.archived);
  const focusHandoff = shouldAutoArchive || shouldUnarchive
    ? prepareArchiveBucketFocusHandoff(new Set([taskId]), shouldUnarchive)
    : null;

  updateTask(category, taskId, (task) => {
    if (!checked) {
      task.completed = false;
      task.archived = false;
      delete task.completedAt;
      clearTaskCompletionPending(task);
      touchTask(task);
      return;
    }

    if (isTimedCompletionStackingActive() && !task.completed) {
      const delaySeconds = getTimedCompletionSeconds();
      if (delaySeconds === 0) {
        task.completed = true;
        task.completedAt = Date.now();
        task.archived = Boolean(category.autoArchiveCompleted);
        clearTaskCompletionPending(task);
        touchTask(task);
        return;
      }

      task.completed = false;
      delete task.completedAt;
      task.completionPendingAt = Date.now();
      task.completionDelaySeconds = delaySeconds;
      touchTask(task);
      return;
    }

    task.completed = true;
    task.completedAt = Date.now();
    task.archived = Boolean(category.autoArchiveCompleted);
    clearTaskCompletionPending(task);
    touchTask(task);
  });

  const taskAfterToggle = findTask(category.tasks, taskId);
  if ((shouldAutoArchive && taskAfterToggle?.archived) ||
      (shouldUnarchive && !taskAfterToggle?.archived)) {
    queueArchiveFocusHandoff(focusHandoff);
  }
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

  const focusHandoff = category.autoArchiveCompleted
    ? prepareArchiveBucketFocusHandoff(new Set([taskId]), false)
    : null;
  let didComplete = false;
  updateTask(category, taskId, (task) => {
    if (!isTaskCompletionPending(task) || task.completed) return;
    task.completed = true;
    task.completedAt = Date.now();
    task.archived = Boolean(category.autoArchiveCompleted);
    clearTaskCompletionPending(task);
    touchTask(task);
    didComplete = true;
  });

  if (didComplete) {
    queueArchiveFocusHandoff(focusHandoff);
    saveAndRender();
  }
}

function clearPendingCompletions(categories) {
  categories.forEach((category) => {
    flattenTasks(category.tasks).forEach(clearTaskCompletionPending);
  });
}

function createTagPlaceholderPill() {
  const tagPill = document.createElement("button");
  tagPill.className = "tag-placeholder-pill task-menu-tab";
  tagPill.type = "button";
  tagPill.dataset.action = "open-tag-picker";
  tagPill.dataset.pillKind = "tag-menu";
  tagPill.setAttribute("aria-label", "Add tag");
  tagPill.title = "Add tag";
  tagPill.innerHTML = `
    ${iconSvg("tag", "tag-placeholder-icon")}
  `;
  return tagPill;
}

function shouldRenderCollapsedSubjectPill(task, pillKind) {
  if (task.notesOpen) return false;
  const policy = taskCollapsedLayoutPolicy.subjectRowPills[pillKind];
  if (policy === "always") return true;
  if (policy !== "active") return false;
  if (pillKind === "datetime") return Boolean(task.dueDate);
  if (pillKind === "tags") return getTaskTagNames(task).length > 0;
  return false;
}

function appendCollapsedSubjectPills(container, task, category) {
  if (task.notesOpen) return;

  container.append(createTaskDateTimePillGroup(task, { inline: true }));
  if (task.pinned) container.append(createInlinePinPill(task));
  if (task.favorite) container.append(createInlineFavoritePill(task));
  appendTaskTagPills(container, task, category, { inline: true });
  container.append(createInlineAddTagPill());
}

function createInlinePinPill(task) {
  const pill = document.createElement("button");
  pill.className = "task-pill-pin inline-status-pill active inline-tag-pill";
  pill.type = "button";
  pill.dataset.action = "toggle-pin";
  pill.dataset.pillKind = "pin";
  pill.setAttribute("aria-label", "Unpin task");
  pill.setAttribute("aria-pressed", "true");
  pill.title = "Unpin task";
  pill.innerHTML = iconSvg("pin");
  return pill;
}

function createInlineFavoritePill(task) {
  const pill = document.createElement("button");
  pill.className = "task-favorite-pill inline-status-pill active inline-tag-pill";
  pill.type = "button";
  pill.dataset.action = "toggle-favorite";
  pill.dataset.pillKind = "favorite";
  pill.setAttribute("aria-label", "Remove task from favorites");
  pill.setAttribute("aria-pressed", "true");
  pill.title = "Remove from favorites";
  return pill;
}

function createInlineAddTagPill() {
  const pill = createTagPlaceholderPill();
  pill.classList.add("inline-tag-pill", "inline-add-tag-pill");
  pill.innerHTML = `${iconSvg("plus", "inline-add-tag-plus")}${iconSvg("tag", "tag-placeholder-icon")}`;
  return pill;
}

function mountTaskMenuWidget(slot, widget, taskId, kind, mode = "static") {
  if (!(slot instanceof Element) || !(widget instanceof Element)) return null;
  if (slot.childElementCount > 0) saveTaskWidgetFrameScrollPosition(slot);
  setTaskMenuWidgetMode(widget, mode);
  slot.replaceChildren(widget);
  slot.dataset.taskMenuKind = kind || "";
  if (!slot.dataset.widgetScrollListenerAttached) {
    slot.addEventListener("scroll", () => {
      if (reconcileDsmCaretWidgetScroll(slot)) return;
      saveTaskWidgetFrameScrollPosition(slot);
    }, { passive: true });
    slot.dataset.widgetScrollListenerAttached = "true";
  }
  scheduleTaskWidgetFrameBounds();
  restoreTaskWidgetFrameScrollPosition(slot, taskId, kind);
  return widget;
}

function getTaskMenuWidgetSlot(taskItem) {
  if (!(taskItem instanceof Element)) return null;
  return taskItem.querySelector(":scope > .task-card-surface .task-tab-menu-member.task-menu-member-front .task-menu-widget-slot") ||
    taskItem.querySelector(":scope > .task-card-surface .task-menu-widget-slot") ||
    taskItem.querySelector(":scope > .task-card-surface .task-content");
}

function createTaskNotesWidget(task, section = getTaskNoteSections(task)[0]) {
  const sectionId = section?.id || "notes";
  const sectionContent = section?.content || "";
  const notesPanel = document.createElement("div");
  notesPanel.className = "task-menu-widget task-notes-panel task-notes-widget";
  notesPanel.dataset.noteSectionId = sectionId;
  const notesSummary = document.createElement("div");
  notesSummary.className = "task-note-summary";
  notesSummary.dataset.action = "toggle-notes-field-row";
  const noteLinesVisible = hideTaskNotesFieldToggle || task.notesFieldOpen !== false;
  const firstNoteLine = getFirstNoteLine(sectionContent);

  if (noteLinesVisible) {
    const contentEditor = document.createElement("div");
    contentEditor.className = "content-editor";
    const contentRender = createContentRender(sectionContent, {
      className: "task-content-render",
      emptyText: "add content..."
    });
    contentRender.dataset.action = "open-notes-field";
    contentRender.dataset.noteSectionId = sectionId;
    const notes = document.createElement("div");
    notes.className = "task-notes inline-notes";
    notes.dataset.action = "notes";
    notes.dataset.noteSectionId = sectionId;
    const notesShouldEdit = !isMobileCategoryRail() ||
      (taskEditModeState?.taskId === task.id && taskEditModeState?.feature === "content");
    configureContentEditingSurface(notes, {
      editable: notesShouldEdit,
      multiline: true,
      kind: "notes",
      ariaLabel: "Edit content"
    });
    notes.textContent = sectionContent;
    contentEditor.append(contentRender, notes);
    notesSummary.append(contentEditor);
    requestAnimationFrame(() => resizeNotesField(notes));
  } else if (firstNoteLine) {
    const preview = createContentRender(firstNoteLine, {
      className: "task-content-render note-preview",
      ellipsis: hasHiddenNoteLines(sectionContent),
      action: "open-notes-field"
    });
    preview.dataset.noteSectionId = sectionId;
    notesSummary.append(preview);
  } else {
    const emptyPreview = createContentRender("", {
      className: "task-content-render note-preview empty",
      emptyText: "add content...",
      action: "open-notes-field"
    });
    emptyPreview.dataset.noteSectionId = sectionId;
    notesSummary.append(emptyPreview);
  }

  notesPanel.append(notesSummary);
  return notesPanel;
}

function createTaskAddMenuWidget(task) {
  const panel = document.createElement("div");
  panel.className = "task-menu-widget task-add-menu-widget";
  panel.dataset.taskId = task?.id || "";

  const title = document.createElement("div");
  title.className = "task-add-menu-title";
  title.textContent = "add new...";

  const addNotes = document.createElement("button");
  addNotes.className = "task-add-menu-option";
  addNotes.type = "button";
  addNotes.dataset.action = "add-task-menu-member";
  addNotes.dataset.memberType = "notes";
  addNotes.innerHTML = iconSvg("message");
  const label = document.createElement("span");
  label.textContent = "doc";
  addNotes.append(label);
  addNotes.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const taskItem = addNotes.closest(".task-item");
    const category = getTaskCategoryFromElement(taskItem);
    addTaskMenuMember(category, taskItem?.dataset.id || task?.id || "", "notes");
  });

  panel.append(title, addNotes);
  return panel;
}

function restoreTaskNotesWidget(taskItem) {
  const category = taskItem ? getTaskCategoryFromElement(taskItem) : null;
  const task = findTask(category?.tasks || [], taskItem?.dataset.id);
  const slot = getTaskMenuWidgetSlot(taskItem);
  if (!task || !slot) return false;
  const activeKind = getTaskActiveMenuKind(task);
  const section = getTaskNoteSectionById(task, getNoteSectionIdFromMenuKind(activeKind));
  const widget = createTaskNotesWidget(task, section);
  mountTaskMenuWidget(
    slot,
    widget,
    task.id,
    getNotesMenuKind(section.id),
    taskEditModeState?.taskId === task.id && taskEditModeState?.feature === "content" ? "edit" : "static"
  );
  return true;
}

function getActiveTaskMenuContentElement(taskItem) {
  return taskItem?.querySelector(":scope > .task-card-surface .task-tab-menu-member.task-menu-member-front .task-menu-widget-slot .task-menu-widget") ||
    taskItem?.querySelector(":scope > .task-card-surface .task-tab-menu-member.task-menu-member-front") ||
    taskItem?.querySelector(":scope > .task-card-surface .task-menu-widget-slot > .task-menu-widget") ||
    taskItem;
}

function alignInlinePillEditorToAnchor(editor, anchor) {
  if (!(editor instanceof Element) || !(anchor instanceof Element)) return;
  const subjectRowPill = anchor.closest(".collapsed-subject-pill-meta");
  editor.classList.toggle("subject-row-inline-editor", Boolean(subjectRowPill));
  if (editor.closest(".task-menu-widget-slot")) {
    editor.style.marginLeft = "0px";
    return;
  }
  if (!subjectRowPill) return;

  editor.style.marginLeft = "0px";
  requestAnimationFrame(() => {
    if (!editor.isConnected || !anchor.isConnected) return;
    const baseRect = editor.getBoundingClientRect();
    const anchorRect = anchor.getBoundingClientRect();
    const cardRect = editor.closest(".task-card-surface")?.getBoundingClientRect();
    const maxOffset = Math.max(0, (cardRect?.right || baseRect.right) - baseRect.left - baseRect.width);
    const preferredOffset = isMobileCategoryRail() ? 0 : anchorRect.right - baseRect.left - baseRect.width;
    editor.style.marginLeft = `${Math.max(0, Math.min(maxOffset, preferredOffset))}px`;
  });
}

function createTaskDateTimePillMeta(task, options = {}) {
  const dueMeta = document.createElement("div");
  dueMeta.className = options.className || "task-due-meta";
  dueMeta.append(createTaskDateTimePillGroup(task));
  return dueMeta;
}

function createTaskDateTimePillGroup(task, options = {}) {
  const dueDateGroup = document.createElement("span");
  dueDateGroup.className = `due-pill-group${options.inline ? " inline-date-pill-group" : " task-menu-tab-group"}`;
  if (!options.inline && getTaskActiveMenuKind(task) === "datetime") {
    dueDateGroup.classList.add("task-menu-header-front", "task-menu-header-datetime");
  }

  const dueDate = document.createElement("button");
  dueDate.className = `due-date-pill${options.inline ? " inline-date-pill" : ""}`;
  dueDate.type = "button";
  dueDate.dataset.pillKind = "datetime";
  dueDate.title = "Edit due date and time";
  if (options.inline) {
    renderInlineDateTimePillContent(dueDate, task.dueDate, task.dueTime, task.endDate, task.endTime);
  } else {
    renderTaskDateTimePillContent(dueDate, task.dueDate, task.dueTime, task.endDate, task.endTime);
  }
  dueDate.dataset.action = "open-due-date";

  dueDateGroup.append(dueDate);
  return dueDateGroup;
}

function appendTaskTagPills(container, task, category, options = {}) {
  const taskTags = normalizeTaskTags(task.tags);
  ["local", "global"].forEach((scope) => taskTags[scope].forEach((tagName) => {
    const tag = getTagDefinition(scope, tagName, category);
    const pill = document.createElement("button");
    pill.className = `task-tag-pill${options.inline ? " inline-tag-pill" : " task-menu-tab"}`;
    pill.type = "button";
    pill.dataset.action = "open-tag-picker";
    pill.dataset.pillKind = "custom-tag";
    pill.dataset.tagName = tagName;
    pill.dataset.tagScope = scope;
    const icon = document.createElement("span");
    icon.className = "task-tag-pill-icon";
    renderTagDefinitionIcon(icon, tag || { name: tagName, icon: "tag" });
    const label = document.createElement("span");
    label.textContent = options.inline ? abbreviateInlineTagName(tagName) : tagName;
    pill.append(icon, label);
    pill.title = tagName;
    pill.style.setProperty("--task-tag-color", tag?.color || getTagColor(tagName, category));
    container.append(pill);
  }));
}

function appendTaskTagMenuPills(container, task, category) {
  const taskTags = normalizeTaskTags(task.tags);
  const selectedTags = ["local", "global"].flatMap((scope) =>
    taskTags[scope].map((tagName) => ({ scope, tagName }))
  );

  if (!selectedTags.length) {
    const placeholder = createTagPlaceholderPill();
    if (getTaskActiveMenuKind(task) === "tag") {
      placeholder.classList.add("task-menu-header-front", "task-menu-header-tag");
    }
    container.append(placeholder);
    return;
  }

  selectedTags.forEach(({ scope, tagName }, index) => {
    const tag = getTagDefinition(scope, tagName, category);
    const pill = document.createElement("button");
    pill.className = `task-tag-pill task-menu-tab${index === 0 ? " tag-menu-header-tab" : ""}`;
    if (index === 0 && getTaskActiveMenuKind(task) === "tag") {
      pill.classList.add("task-menu-header-front", "task-menu-header-tag");
    }
    pill.type = "button";
    pill.dataset.action = "open-tag-picker";
    pill.dataset.pillKind = index === 0 ? "tag-menu" : "custom-tag";
    pill.dataset.tagName = tagName;
    pill.dataset.tagScope = scope;
    const icon = document.createElement("span");
    icon.className = "task-tag-pill-icon";
    renderTagDefinitionIcon(icon, tag || { name: tagName, icon: "tag" });
    const label = document.createElement("span");
    label.textContent = tagName;
    pill.append(icon, label);
    pill.title = index === 0 ? `Tags: ${tagName}` : tagName;
    pill.style.setProperty("--task-tag-color", tag?.color || getTagColor(tagName, category));
    container.append(pill);
  });
}

function toggleTaskPin(category, taskId) {
  let shouldPromoteUnpinned = false;
  updateTask(category, taskId, (task) => {
    shouldPromoteUnpinned = Boolean(task.pinned);
    task.pinned = !task.pinned;
    touchTask(task);
  });
  if (shouldPromoteUnpinned) {
    moveTaskToTopOfUnpinnedSiblings(category, taskId);
  }
  taskPinAnimationId = taskId;
  saveAndRender();
}

function moveTaskToTopOfUnpinnedSiblings(category, taskId) {
  const parentId = getTaskParentId(category.tasks || [], taskId) || "";
  const siblingTasks = getTaskListForParent(category, parentId);
  if (!siblingTasks) return false;

  const taskIndex = siblingTasks.findIndex((task) => task.id === taskId);
  if (taskIndex < 0) return false;

  const [task] = siblingTasks.splice(taskIndex, 1);
  const insertIndex = siblingTasks.findIndex((sibling) => !sibling.pinned);
  siblingTasks.splice(insertIndex < 0 ? siblingTasks.length : insertIndex, 0, task);
  return true;
}

function toggleFocusedTaskPin() {
  if (isReservedCategoryActive()) return false;

  const category = getActiveCategory();
  const taskId = getFocusedTaskId();
  if (!category || !taskId || !findTask(category.tasks || [], taskId)) return false;

  toggleTaskPin(category, taskId);
  return true;
}

function toggleFocusedTaskFavorite() {
  if (isReservedCategoryActive()) return false;

  const category = getActiveCategory();
  const taskId = getFocusedTaskId();
  if (!category || !taskId || !findTask(category.tasks || [], taskId)) return false;

  toggleTaskFavorite(category, taskId);
  return true;
}

function toggleFocusedTaskNotesField() {
  if (isReservedCategoryActive()) return false;

  const category = getActiveCategory();
  const taskId = getFocusedTaskId();
  const task = findTask(category?.tasks || [], taskId);
  if (!category || !task || !task.notesOpen) return false;

  toggleTaskNotesField(category, taskId);
  return true;
}

function toggleTaskFavorite(category, taskId) {
  updateTask(category, taskId, (task) => {
    task.favorite = !task.favorite;
    touchTask(task);
  });
  saveState();
  render();
  if (isMobileCategoryRail()) {
    alignMobileTaskCamera(taskId, "auto");
  }
}

async function exportTaskJson(category, taskId, trigger = null) {
  const task = findTask(category.tasks, taskId);
  if (!task) return false;

  let text = task.title || "";
  const notes = getTaskAllNotesContent(task).trim();
  if (notes) {
    text = `${text}\n\n${notes}`;
  }

  try {
    await copyTextToClipboard(text);
    flashExportJsonButton(trigger, "copied");
    return true;
  } catch (error) {
    console.error("Failed to copy task JSON:", error);
    flashExportJsonButton(trigger, "failed");
    return false;
  }
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-1000px";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  const didCopy = document.execCommand("copy");
  textarea.remove();
  if (!didCopy) throw new Error("Clipboard copy was rejected.");
}

function flashExportJsonButton(button, state) {
  if (!button) return;
  const originalText = button.textContent;
  button.classList.add(state === "copied" ? "copied" : "copy-failed");
  button.textContent = state === "copied" ? "ok" : "!";
  window.setTimeout(() => {
    button.classList.remove("copied", "copy-failed");
    button.textContent = originalText;
  }, 900);
}

function handleFocusedElementCopyHotkey(event) {
  const action = getHotkeyActionForEvent(event);
  if (action?.id !== "copyFocusedElement") return false;

  const copyRequest = getFocusedElementCopyRequest();
  if (!copyRequest) return false;

  event.preventDefault();
  event.stopPropagation();
  performFocusedElementCopy(copyRequest);
  return true;
}

function copyFocusedElement() {
  const copyRequest = getFocusedElementCopyRequest();
  if (!copyRequest) return false;

  performFocusedElementCopy(copyRequest);
  return true;
}

function getFocusedElementCopyRequest() {
  const activeElement = document.activeElement;
  if (
    activeElement?.closest?.(".hotkeys-window, .find-window, .settings-menu") ||
    (
      activeElement?.matches?.("input, textarea, [contenteditable='true'], [contenteditable='plaintext-only']") &&
      !activeElement.matches("[data-action='notes']")
    )
  ) {
    return null;
  }

  const selectedContent = getSelectedContentAreaCopyRequest();
  if (selectedContent) {
    return selectedContent;
  }

  const contentField = getFocusedContentField();
  if (contentField) {
    const selectedText = getSelectedContentFieldText(contentField);
    return {
      text: selectedText || getContentFieldValue(contentField),
      trigger: contentField.closest(".task-item")?.querySelector(".icon-button.export-json") || null,
      flashRects: selectedText ? getSelectionClientRects() : [],
      flashElement: selectedText ? null : contentField.closest(".content-editor") || contentField
    };
  }

  const focusedElement = normalizeFocusedElement(appState.focusedElement, appState.activeTaskId);
  if (focusedElement.type !== "task" || !focusedElement.taskId) return null;

  const item = list.querySelector(`.task-item[data-id="${CSS.escape(focusedElement.taskId)}"]`);
  const category = item ? getTaskCategoryFromElement(item) : getActiveCategory();
  const task = findTask(category?.tasks || [], focusedElement.taskId);
  if (!task) return null;

  return {
    category,
    taskId: focusedElement.taskId,
    trigger: item?.querySelector(".icon-button.export-json") || null,
    flashElement: item?.querySelector(":scope > .task-card-surface") || item
  };
}

function getSelectedContentAreaCopyRequest() {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return null;

  const range = selection.getRangeAt(0);
  const commonAncestor = range.commonAncestorContainer instanceof Element
    ? range.commonAncestorContainer
    : range.commonAncestorContainer.parentElement;
  if (!commonAncestor?.closest?.(".content-editor, .task-content-render")) return null;
  return {
    text: range.toString(),
    trigger: null,
    flashRects: getSelectionClientRects()
  };
}

function getSelectionClientRects() {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return [];
  return [...selection.getRangeAt(0).getClientRects()]
    .filter((rect) => rect.width > 0 && rect.height > 0)
    .map((rect) => ({
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height
    }));
}

function getFocusedContentField() {
  const activeElement = document.activeElement;
  const activeContentField = activeElement?.matches?.("[data-action='notes']")
    ? activeElement
    : activeElement?.closest?.(".content-editor")?.querySelector("[data-action='notes']");
  if (activeContentField) return activeContentField;

  if (taskEditModeState?.feature !== "content") return null;
  return getActiveTaskNotesEditor(getTaskEditModeTaskItem()) || null;
}

function getSelectedContentFieldText(field) {
  if (field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) {
    const start = field.selectionStart ?? 0;
    const end = field.selectionEnd ?? start;
    return start === end ? "" : field.value.slice(Math.min(start, end), Math.max(start, end));
  }

  if (!(field instanceof Element)) return "";
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return "";
  const range = selection.getRangeAt(0);
  if (!field.contains(range.commonAncestorContainer)) return "";
  return range.toString();
}

async function performFocusedElementCopy(copyRequest) {
  if (copyRequest.category && copyRequest.taskId) {
    const didCopy = await exportTaskJson(copyRequest.category, copyRequest.taskId, copyRequest.trigger);
    if (didCopy) flashCopiedContent(copyRequest);
    return;
  }

  try {
    await copyTextToClipboard(copyRequest.text || "");
    flashExportJsonButton(copyRequest.trigger, "copied");
    flashCopiedContent(copyRequest);
  } catch (error) {
    console.error("Failed to copy focused content:", error);
    flashExportJsonButton(copyRequest.trigger, "failed");
  }
}

function flashCopiedContent(copyRequest) {
  if (copyRequest.flashRects?.length) {
    const overlay = document.createElement("div");
    overlay.className = "copy-selection-flash-layer";
    copyRequest.flashRects.forEach((rect) => {
      const fragment = document.createElement("span");
      fragment.className = "copy-selection-flash";
      fragment.style.top = `${rect.top}px`;
      fragment.style.left = `${rect.left}px`;
      fragment.style.width = `${rect.width}px`;
      fragment.style.height = `${rect.height}px`;
      overlay.append(fragment);
    });
    document.body.append(overlay);
    window.setTimeout(() => overlay.remove(), 520);
    return;
  }

  const element = copyRequest.flashElement;
  flashElement(element);
}

function flashElement(element) {
  if (!(element instanceof Element)) return;
  element.classList.remove("copy-content-flash");
  void element.offsetWidth;
  element.classList.add("copy-content-flash");
  window.setTimeout(() => element.classList.remove("copy-content-flash"), 520);
}

function getTaskTagNames(task) {
  const tags = normalizeTaskTags(task.tags);
  return [...tags.local, ...tags.global];
}

function getTagColor(tagName, category) {
  const localTag = (category.localTags || []).find((tag) => tag.name === tagName);
  if (localTag?.color) return localTag.color;

  const globalTag = (appState.globalTags || []).find((tag) => tag.name === tagName);
  return globalTag?.color || category.color || "#42c8bd";
}

function getTagDefinition(scope, tagName, category) {
  const collection = scope === "global" ? appState.globalTags : category?.localTags;
  return (collection || []).find((tag) => tag.name === tagName) || null;
}

function renderTagDefinitionIcon(element, tag) {
  const icon = categoryIconOptions.includes(tag?.icon) ? tag.icon : "tag";
  if (icon === "letter") {
    element.textContent = getCategoryInitial(tag?.name);
    return;
  }
  element.innerHTML = getCategoryIconSvg(icon);
}

function openTagPicker(category, taskId, anchor, options = {}) {
  let task = findTask(category.tasks, taskId);
  if (!task || !anchor) return;

  if (activeTagPicker?.anchor === anchor) {
    rememberInlineTagRowMetricsForTask(taskId);
    suppressImmediateTaskClick();
    if (options.staticMode) {
      setTaskMenuFrontHeader(anchor.closest(".task-item"), anchor, "static");
      setTaskMenuWidgetMode(activeTagPicker, "static");
      return;
    }
    closeTagPicker();
    return;
  }

  rememberInlineTagRowMetricsForTask(taskId);
  const requestedSession = {
    pillKind: anchor.dataset.pillKind || "tag-menu",
    tagName: anchor.dataset.tagName || ""
  };
  closeCompetingInlineTabWidget("tag");
  anchor = findTagPickerAnchor(taskId, requestedSession);
  category = anchor ? getTaskCategoryFromElement(anchor) : category;
  task = findTask(category?.tasks || [], taskId);
  if (!task || !anchor) return;
  if (!activeTagPickerSession || activeTagPickerSession.taskId !== taskId || activeTagPickerSession.categoryId !== category.id) {
    closeTagPicker({ restoreFocus: false });
    activeTagPickerSession = {
      categoryId: category.id,
      taskId,
      tags: normalizeTaskTags(task.tags),
      pillKind: anchor.dataset.pillKind || "tag-menu",
      tagName: anchor.dataset.tagName || ""
    };
  } else {
    activeTagPicker?.anchor?.classList.remove("task-menu-header-tag", "task-menu-header-front");
    activeTagPicker?.anchor?.removeAttribute("aria-expanded");
    activeTagPicker?.remove();
    activeTagPicker = null;
  }
  const picker = document.createElement("div");
  picker.className = "task-menu-widget tag-picker-popover inline-pill-editor inline-tag-picker";
  picker.dataset.taskId = taskId;
  picker.dataset.categoryId = category.id;
  picker.anchor = anchor;

  const grid = document.createElement("div");
  grid.className = "inline-pill-editor-grid tag-picker-grid";
  grid.append(
    createTagPickerSection("Local", "local", category.localTags || [], task, category),
    createTagPickerSection("Global", "global", appState.globalTags || [], task, category)
  );
  picker.append(grid);

  const taskItem = anchor.closest(".task-item");
  setTaskMenuFrontHeader(taskItem, anchor, options.staticMode ? "static" : "edit");
  const inlineHost = getTaskMenuWidgetSlot(taskItem);
  if (!inlineHost) return;
  anchor.classList.add("task-menu-header-tag", "task-menu-header-front");
  if (!options.staticMode && taskEditModeState?.taskId === taskId) {
    anchor.classList.add("task-menu-header-editing");
  }
  anchor.setAttribute("aria-expanded", "true");
  mountTaskMenuWidget(inlineHost, picker, taskId, "tag", options.staticMode ? "static" : "edit");
  alignInlinePillEditorToAnchor(picker, anchor);
  activeTagPicker = picker;
  syncTaskMenuSwapLayoutBeforeReveal(taskItem);
  if (activeTagCustomization?.taskId === taskId) {
    requestAnimationFrame(() => {
      const customize = picker.querySelector(
        `.tag-picker-option-row[data-tag-scope="${CSS.escape(activeTagCustomization.scope)}"][data-tag-id="${CSS.escape(activeTagCustomization.tagId)}"] .tag-picker-option`
      );
      customize?.click();
    });
  }
  requestAnimationFrame(() => {
    if (!options.staticMode && options.focus !== false) focusFirstTaskMenuWidgetControl(anchor.closest(".task-item"));
    if (options.reveal !== false) queueTaskMenuFrameReveal(anchor.closest(".task-item"), picker, { revealTarget: "task" });
  });
  picker.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      if (taskEditModeState?.taskId === taskId) {
        exitTaskEditMode();
      }
      return;
    }
    if (event.key === "Enter" && !event.target.closest("input, button, .color-icon-picker")) {
      event.preventDefault();
      event.stopPropagation();
      closeTagPicker();
    }
  });
}

function createTagPickerSection(label, scope, tags, task, category) {
  const section = document.createElement("section");
  section.className = "tag-picker-section";

  const heading = document.createElement("h3");
  heading.textContent = label;

  const listElement = document.createElement("div");
  listElement.className = "tag-picker-list";
  tags.forEach((tag) => {
    listElement.append(createTagPickerOption(scope, tag, task, category));
  });

  const form = document.createElement("form");
  form.className = "tag-picker-form";
  form.dataset.scope = scope;
  form.innerHTML = `
    <label class="sr-only">New ${label.toLowerCase()} tag</label>
    <input type="text" placeholder="new ${label.toLowerCase()} tag" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false">
    <button type="submit" aria-label="Add ${label.toLowerCase()} tag">${iconSvg("plus")}</button>
  `;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = form.querySelector("input");
    const tagName = normalizeTagName(input.value);
    if (!tagName) {
      input.focus();
      return;
    }

    const tag = ensureTagDefinition(scope, tagName, category);
    toggleTaskTag(task, scope, tag.name, true);
    input.value = "";
    rememberInlineTagRowMetricsForTask(task.id);
    saveAndRender();
    autosaveWidgetMutation();
    requestAnimationFrame(() => {
      growInlineTagRowToContent(task.id);
      const anchor = findTagPickerAnchor(task.id, activeTagPickerSession);
      if (anchor) openTagPicker(getTaskCategoryFromElement(anchor), task.id, anchor);
    });
  });

  section.append(heading, listElement, form);
  return section;
}

function createTagPickerOption(scope, tag, task, category) {
  const tags = normalizeTaskTags(task.tags);
  const selected = tags[scope].includes(tag.name);
  const row = document.createElement("div");
  row.className = `tag-picker-option-row${selected ? " selected" : ""}`;
  row.dataset.tagScope = scope;
  row.dataset.tagId = tag.id;
  row.style.setProperty("--tag-color", tag.color || category.color);

  const checkWrap = document.createElement("button");
  checkWrap.className = `tag-picker-check${selected ? " selected" : ""}`;
  checkWrap.type = "button";
  checkWrap.setAttribute("aria-label", `${selected ? "Remove" : "Add"} ${tag.name}`);
  checkWrap.setAttribute("aria-pressed", String(selected));
  const check = document.createElement("span");
  check.className = "tag-picker-check-box";
  check.setAttribute("aria-hidden", "true");
  check.innerHTML = iconSvg("check");
  checkWrap.append(check);
  checkWrap.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleTaskTag(task, scope, tag.name, !selected);
    rememberInlineTagRowMetricsForTask(task.id);
    saveAndRender();
    autosaveWidgetMutation();
    requestAnimationFrame(() => {
      growInlineTagRowToContent(task.id);
      const anchor = findTagPickerAnchor(task.id, activeTagPickerSession);
      if (anchor) openTagPicker(getTaskCategoryFromElement(anchor), task.id, anchor);
    });
  });

  const button = document.createElement("button");
  button.className = `tag-picker-option${selected ? " selected" : ""}`;
  button.type = "button";
  button.setAttribute("aria-label", `Customize ${tag.name}`);
  button.setAttribute("aria-expanded", "false");
  const tagIcon = document.createElement("span");
  tagIcon.className = "tag-picker-option-icon";
  renderTagDefinitionIcon(tagIcon, tag);
  const tagLabel = document.createElement("span");
  tagLabel.className = "tag-picker-option-label";
  tagLabel.textContent = tag.name;
  button.append(tagIcon, tagLabel);
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleTagCustomizationPopover(scope, tag, task, category, button);
  });
  row.append(checkWrap, button);
  return row;
}

function toggleTagCustomizationPopover(scope, tag, task, category, anchor) {
  const existing = getOpenTagColorIconPicker();
  if (
    existing &&
    activeTagCustomization?.taskId === task.id &&
    activeTagCustomization?.scope === scope &&
    activeTagCustomization?.tagId === tag.id
  ) {
    closeOpenColorIconPicker({ restoreFocus: true });
    return;
  }

  closeOpenColorIconPicker({ restoreFocus: false });
  activeTagCustomization = {
    ...(activeTagCustomization?.taskId === task.id && activeTagCustomization?.scope === scope && activeTagCustomization?.tagId === tag.id
      ? activeTagCustomization
      : {}),
    taskId: task.id,
    scope,
    tagId: tag.id
  };

  const wrapper = document.createElement("div");
  wrapper.className = "tag-color-icon-picker tag-customization-popover context-popover";
  wrapper.cipwAnchor = anchor;
  wrapper.dataset.taskId = task.id;
  wrapper.dataset.tagScope = scope;
  wrapper.dataset.tagId = tag.id;

  const titleInput = document.createElement("input");
  titleInput.className = "tag-customization-title";
  titleInput.type = "text";
  titleInput.value = tag.name;
  titleInput.maxLength = 40;
  titleInput.autocomplete = "off";
  titleInput.setAttribute("aria-label", "Tag title");
  titleInput.addEventListener("input", () => {
    const nextName = normalizeTagName(titleInput.value);
    if (!nextName || nextName === tag.name) return;
    Object.assign(activeTagCustomization, { focusKind: "title", focusValue: nextName });
    updateTagDefinition(scope, tag.id, { name: nextName }, category, task.id, {
      reopen: false,
      oldName: tag.name
    });
    tag.name = nextName;
    const label = anchor.querySelector(".tag-picker-option-label");
    if (label) label.textContent = nextName;
  });
  titleInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape" || event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      closeOpenColorIconPicker();
    }
  });

  const colorIconPicker = createColorIconPicker({
    color: tag.color || category.color,
    icon: tag.icon || "tag",
    letterText: getCategoryInitial(tag.name),
    onColor: (color) => {
      Object.assign(activeTagCustomization, { focusKind: "color", focusValue: color });
      updateTagDefinition(scope, tag.id, { color }, category, task.id, { reopen: false });
      anchor.closest(".tag-picker-option-row")?.style.setProperty("--tag-color", color);
    },
    onClearColor: () => {
      Object.assign(activeTagCustomization, { focusKind: "color", focusValue: "" });
      updateTagDefinition(scope, tag.id, { color: "" }, category, task.id, { reopen: false });
      anchor.closest(".tag-picker-option-row")?.style.setProperty("--tag-color", category.color);
    },
    onColorCommit: flushCloudSave,
    onIcon: (icon) => {
      Object.assign(activeTagCustomization, { focusKind: "icon", focusValue: icon });
      updateTagDefinition(scope, tag.id, { icon }, category, task.id, { reopen: false });
      renderTagDefinitionIcon(anchor.querySelector(".tag-picker-option-icon"), { ...tag, icon });
    }
  });
  wrapper.append(titleInput, colorIconPicker);
  document.body.append(wrapper);
  anchor.setAttribute("aria-expanded", "true");
  alignFloatingTagCustomizationPopover(wrapper, anchor);
  requestAnimationFrame(() => {
    focusWithoutScrolling(titleInput);
    titleInput.select();
  });
}

function getOpenTagColorIconPicker() {
  return document.querySelector(".tag-customization-popover");
}

function alignFloatingTagCustomizationPopover(popover, anchor) {
  if (!popover || !anchor) return;
  const rect = anchor.getBoundingClientRect();
  const popoverRect = popover.getBoundingClientRect();
  const viewportBottom = getVisualViewportBottom();
  const left = Math.max(8, Math.min(window.innerWidth - popoverRect.width - 8, rect.left));
  const top = Math.max(8, Math.min(viewportBottom - popoverRect.height - 8, rect.bottom + 6));
  popover.style.left = `${left}px`;
  popover.style.top = `${top}px`;
}

function realignOpenTagCustomizationPopover() {
  const picker = getOpenTagColorIconPicker();
  const anchor = picker?.cipwAnchor;
  if (!picker || !anchor?.isConnected) return;
  alignFloatingTagCustomizationPopover(picker, anchor);
}

function ensureTagDefinition(scope, tagName, category) {
  appState.globalTags = normalizeTagDefinitions(appState.globalTags);
  category.localTags = normalizeTagDefinitions(category.localTags);
  const collection = scope === "global" ? appState.globalTags : category.localTags;
  const existing = collection.find((tag) => tag.name.toLowerCase() === tagName.toLowerCase());
  if (existing) return existing;

  const tag = {
    id: createId(),
    name: tagName,
    color: scope === "global" ? "#9aa9a4" : category.color,
    icon: "tag"
  };
  collection.push(tag);
  if (scope === "local") touchCategory(category);
  return tag;
}

function updateTagDefinition(scope, tagId, changes, category, taskId, options = {}) {
  appState.globalTags = normalizeTagDefinitions(appState.globalTags);
  category.localTags = normalizeTagDefinitions(category.localTags);
  const collection = scope === "global" ? appState.globalTags : category.localTags;
  const tag = collection.find((item) => item.id === tagId);
  if (!tag) return;
  const oldName = options.oldName || tag.name;
  if (Object.prototype.hasOwnProperty.call(changes, "name")) {
    const nextName = normalizeTagName(changes.name);
    if (nextName) {
      tag.name = nextName;
      renameTagReferences(scope, oldName, nextName);
    }
  }
  if (Object.prototype.hasOwnProperty.call(changes, "color")) {
    if (changes.color) tag.color = changes.color;
    else delete tag.color;
  }
  if (categoryIconOptions.includes(changes.icon)) tag.icon = changes.icon;
  if (scope === "local") touchCategory(category);
  if (options.reopen === false) {
    autosaveWidgetMutation();
    return;
  }
  saveAndRender();
  autosaveWidgetMutation();
  requestAnimationFrame(() => {
    const anchor = findTagPickerAnchor(taskId, activeTagPickerSession);
    if (anchor) openTagPicker(getTaskCategoryFromElement(anchor), taskId, anchor);
  });
}

function renameTagReferences(scope, oldName, nextName) {
  if (!oldName || !nextName || oldName === nextName) return;
  appState.categories.forEach((category) => {
    flattenTasks(category.tasks || []).forEach((task) => {
      task.tags = normalizeTaskTags(task.tags);
      if (!task.tags[scope].includes(oldName)) return;
      task.tags[scope] = [...new Set(task.tags[scope].map((name) => name === oldName ? nextName : name))];
      touchTask(task);
    });
  });
}

function toggleTaskTag(task, scope, tagName, selected) {
  task.tags = normalizeTaskTags(task.tags);
  const tags = task.tags[scope];
  task.tags[scope] = selected
    ? [...new Set([...tags, tagName])]
    : tags.filter((name) => name !== tagName);
  touchTask(task);
}

function findTagPickerAnchor(taskId, session = activeTagPickerSession) {
  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  if (!taskItem) return null;

  if (session?.tagName) {
    const tagPill = taskItem.querySelector(
      `[data-action="open-tag-picker"][data-tag-name="${CSS.escape(session.tagName)}"]`
    );
    if (tagPill) return tagPill;
  }
  if (session?.pillKind) {
    const kindPill = taskItem.querySelector(
      `[data-action="open-tag-picker"][data-pill-kind="${CSS.escape(session.pillKind)}"]`
    );
    if (kindPill) return kindPill;
  }
  return taskItem.querySelector('[data-action="open-tag-picker"]');
}

function closeTagPicker(options = {}) {
  const session = activeTagPickerSession;
  if (session?.taskId) rememberInlineTagRowMetricsForTask(session.taskId);
  closeOpenColorIconPicker({ restoreFocus: false });
  const preserveWidget = options.remove !== true && shouldPreserveInlineTaskMenuWidget(session?.taskId, "tag");
  activeTagPicker?.anchor?.classList.remove("task-menu-header-editing");
  if (preserveWidget) {
    activeTagPicker?.anchor?.classList.add("task-menu-header-tag", "task-menu-header-front");
    activeTagPicker?.anchor?.setAttribute("aria-expanded", "true");
  } else {
    activeTagPicker?.anchor?.classList.remove("task-menu-header-tag", "task-menu-header-front");
    activeTagPicker?.anchor?.removeAttribute("aria-expanded");
    activeTagPicker?.remove();
  }
  activeTagPicker = null;
  activeTagPickerSession = null;
  activeTagCustomization = null;
  if (!session) return;
  autosaveWidgetMutation();
  if (options.restoreFocus !== false) {
    requestAnimationFrame(() => focusTaskPill(session.taskId, session.pillKind, session.tagName));
  }
}

function autosaveWidgetMutation() {
  saveState();
  flushCloudSave();
}

function closeCompetingInlineTabWidget(nextWidget) {
  if (nextWidget !== "tag" && activeTagPicker) {
    if (activeTagPickerSession?.taskId) rememberInlineTagRowMetricsForTask(activeTagPickerSession.taskId);
    closeTagPicker({ restoreFocus: false });
  }
  if (nextWidget !== "datetime" && activeDateTimePicker) {
    if (activeDateTimePicker.dataset.taskId) rememberInlineTagRowMetricsForTask(activeDateTimePicker.dataset.taskId);
    if (activeDateTimePicker.save) {
      activeDateTimePicker.save({ restoreFocus: false });
    } else {
      closeDateTimePicker();
    }
  }
}

function focusTaskPill(taskId, pillKind, tagName = "") {
  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  const selector = tagName
    ? `[data-pill-kind="${CSS.escape(pillKind)}"][data-tag-name="${CSS.escape(tagName)}"]`
    : `[data-pill-kind="${CSS.escape(pillKind)}"]`;
  const pill = taskItem?.querySelector(selector) || getTaskEditModePillControls(getTaskEditModePillRow())[0];
  if (!pill) return false;
  focusWithoutScrolling(pill);
  scrollFocusedElementIntoView(pill);
  return true;
}

function toggleTaskNotes(category, taskId, anchorElement = null) {
  const activePickerBelongsToTask = activeDateTimePicker?.dataset.taskId === taskId;
  const activePickerIsConnected = activeDateTimePicker?.isConnected;
  if (activePickerBelongsToTask && activePickerIsConnected) {
    activeDateTimePicker.save?.({ restoreFocus: false });
  } else if (activePickerBelongsToTask) {
    activeDateTimePicker = null;
  }
  const taskBeforeToggle = findTask(category?.tasks || [], taskId);
  const shouldExpand = !taskBeforeToggle?.notesOpen;
  rebaseTopRootedTaskForStructuralChange(taskId);
  updateTask(category, taskId, (task) => {
    pendingMobileTaskCameraBehavior = "auto";
    if (task.notesOpen) {
    }
    task.notesOpen = !task.notesOpen;
    if (task.notesOpen && task.notesFieldOpen === undefined) {
      task.notesFieldOpen = Boolean(task.notes);
    }
    if (task.notesOpen && !task.notes) {
      task.notesFieldOpen = false;
    }
    if (!task.notesOpen) {
      resetTaskActiveMenuOnCollapse(task);
    }
  });
  saveViewAndRender();
}

function toggleTaskChildren(category, taskId) {
  let rememberedChildTaskId = "";
  rebaseTopRootedTaskForStructuralChange(taskId);
  updateTask(category, taskId, (task) => {
    pendingMobileTaskCameraBehavior = "auto";
    if (task.childrenOpen) {
    }
    const shouldOpen = !task.childrenOpen;
    task.childrenOpen = shouldOpen;
    if (shouldOpen) {
      rememberedChildTaskId = openRememberedChildTaskPath(task);
    }
  });
  saveViewAndRender();
  if (rememberedChildTaskId) {
    requestAnimationFrame(() => focusRememberedChildTask(category.id, rememberedChildTaskId));
  }
}

function openRememberedChildTaskPath(parentTask) {
  const rememberedTaskId = parentTask?.lastFocusedChildTaskId || "";
  if (!rememberedTaskId) return "";

  const rememberedPath = getTaskPath(parentTask.subtasks || [], rememberedTaskId);
  if (!rememberedPath.length) {
    parentTask.lastFocusedChildTaskId = "";
    return "";
  }

  rememberedPath.slice(0, -1).forEach((ancestor) => {
    ancestor.childrenOpen = true;
  });
  return rememberedTaskId;
}

function focusRememberedChildTask(categoryId, taskId) {
  const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  if (!taskItem || taskItem.offsetParent === null) return;

  setFocusedTask(categoryId, taskId, { snapCamera: true });
  createTaskArrowNavigableElement(taskItem).focus();
}

function collapseTaskTree(tasks) {
  tasks.forEach((task) => {
    task.notesOpen = false;
    task.notesFieldOpen = false;
    task.childrenOpen = false;
    resetTaskActiveMenuOnCollapse(task);
    collapseTaskTree(task.subtasks || []);
  });
}

function hasExpandedTask(tasks) {
  return tasks.some((task) => Boolean(task.notesOpen || task.childrenOpen) || hasExpandedTask(task.subtasks || []));
}

function startTaskDrag(event, dragHandle) {
  if (isReservedCategoryActive()) return;
  if (event.button !== 0 && event.pointerType !== "touch") return;

  let taskItem = dragHandle.closest(".task-item");
  let container = taskItem?.parentElement;
  let activeDragHandle = dragHandle;
  if (!taskItem || !container) return;
  if (taskItem.classList.contains("archived")) return;

  event.preventDefault();
  event.stopPropagation();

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

  taskDragState.scrollSpeed = 0;
  updateTaskDragScrollAffordance();
  stopTaskDragAutoScrollFrame();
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
  if (!isValidNestDropTarget(targetItem)) {
    clearTaskNestHover();
    return false;
  }

  const targetParentId = targetItem.dataset.parentId || "";
  if (targetParentId !== getActiveFocusContextId()) {
    clearTaskNestHover();
    setTaskFocusContext(targetParentId, false);
    taskDragState.nestedDropTaskId = null;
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
  if (hoveredItem && !hoveredItem.classList.contains("archived")) return hoveredItem;

  const verticallyAlignedItems = [...list.querySelectorAll(".task-item")]
    .filter((item) => {
      if (item.dataset.id === taskDragState.taskId) return false;
      if (item.classList.contains("archived")) return false;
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

  const titleLine = targetItem.querySelector(":scope > .task-card-surface .task-content > .task-title-line, :scope .task-title-line");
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
  if (!contextId) return getRootTaskListElement();

  const contextItem = list.querySelector(`.task-item[data-id="${CSS.escape(contextId)}"]`);
  return contextItem ? getTaskChildListElement(contextItem) : null;
}

function isUnlockedNestedDropArea(event, targetItem) {
  if (!targetItem) return false;

  const titleLine = targetItem.querySelector(":scope > .task-card-surface .task-content > .task-title-line, :scope .task-title-line");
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
  const handle = targetItem.querySelector(":scope > .task-card-surface .task-controls > .task-handle");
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

  return list.querySelector(`.task-item[data-id="${CSS.escape(contextId)}"] > .task-card-surface .task-controls > .task-handle`);
}

function placeTaskDropIndicator(container, parentId, clientY) {
  if (!taskDragState) return undefined;

  const insertionTarget = getTaskDropInsertionTarget(container, parentId, clientY);
  if (insertionTarget === undefined) return;

  placeTaskDropIndicatorAt(container, parentId, insertionTarget);
}

function placeTaskDropIndicatorAt(container, parentId, insertionTarget) {
  if (!taskDragState) return;

  container.insertBefore(taskDragState.indicator, insertionTarget || container.querySelector(":scope > .archive-bar"));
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
    !targetItem.classList.contains("archived") &&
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
  if (targetItem.classList.contains("archived")) return false;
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
    task.notesFieldOpen = false;
    task.childrenOpen = false;
    resetTaskActiveMenuOnCollapse(task);
  });
  setTaskFocusContext(taskDragState.parentId || "", true);
  taskDragState.autoOpenedNestTaskId = null;
  taskDragState.nestedDropTaskId = null;
}

function mutateTaskOpenStateForDrag(taskId, mutator) {
  const anchor = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  const anchorTop = anchor?.getBoundingClientRect().top;

  mutator();
  saveViewState();
  renderTasks();
  refreshTaskDragElements();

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
  return taskItem.querySelector(":scope > .subtask-list");
}

function finishTaskDrag() {
  if (!taskDragState) return;

  window.removeEventListener("pointermove", handleTaskDragMove);
  const { categoryId, taskId, taskItem, dropContainer, dropParentId, indicator, moved, autoOpenedNestTaskId } = taskDragState;
  clearTaskNestHover();
  clearInitialTaskDropIndicators();
  stopTaskDragAutoScroll();
  clearTaskFocusContext();
  taskItem.classList.remove("drag-grabbed", "dragging");
  document.body.classList.remove("task-drag-active");
  taskDragState = null;

  if (!moved || !indicator.isConnected) {
    const category = appState.categories.find((item) => item.id === categoryId);
    restoreTemporaryNestedDropState(category, autoOpenedNestTaskId);
    indicator.remove();
    suppressImmediateTaskClick();
    saveViewAndRender();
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
  restoreTemporaryNestedDropState(category, autoOpenedNestTaskId);
  taskMoveFadeId = taskId;
  rememberFocusedTaskForCategory(category.id, taskId);
  suppressImmediateTaskClick();
  saveAndRender();
}

function restoreTemporaryNestedDropState(category, taskId) {
  if (!category || !taskId) return;

  const task = findTask(category.tasks, taskId);
  if (!task) return;
  task.notesOpen = false;
  task.notesFieldOpen = false;
  task.childrenOpen = false;
  resetTaskActiveMenuOnCollapse(task);
}

function cancelTaskDrag() {
  if (!taskDragState) return;

  window.removeEventListener("pointermove", handleTaskDragMove);
  const { categoryId, autoOpenedNestTaskId } = taskDragState;
  clearTaskNestHover();
  clearInitialTaskDropIndicators();
  stopTaskDragAutoScroll();
  clearTaskFocusContext();
  taskDragState.taskItem.classList.remove("drag-grabbed", "dragging");
  taskDragState.indicator.remove();
  document.body.classList.remove("task-drag-active");
  taskDragState = null;
  restoreTemporaryNestedDropState(
    appState.categories.find((item) => item.id === categoryId),
    autoOpenedNestTaskId
  );
  suppressImmediateTaskClick();
  saveViewAndRender();
}

function createTaskDropIndicator(taskItem, fallbackColor = "") {
  const indicator = document.createElement("li");
  indicator.className = "task-drop-indicator";
  indicator.setAttribute("aria-hidden", "true");
  const reorderColor = taskItem
    ? getComputedStyle(taskItem).getPropertyValue("--task-reorder-color").trim()
    : hexToRgb(fallbackColor || "#42c8bd", 0.78);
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

function moveTaskToTaskList(rootTasks, taskId, targetParentId, orderedIds) {
  const movedTask = takeTaskById(rootTasks, taskId);
  if (!movedTask) return;

  const targetList = getTargetTaskList(rootTasks, targetParentId);
  if (!targetList) {
    rootTasks.push(movedTask);
    return;
  }

  const uniqueOrderedIds = [...new Set((orderedIds || []).filter(Boolean))];
  const taskById = new Map(targetList.map((task) => [task.id, task]));
  taskById.set(movedTask.id, movedTask);

  const seenTaskIds = new Set();
  const reordered = uniqueOrderedIds
    .map((id) => taskById.get(id))
    .filter((task) => {
      if (!task || seenTaskIds.has(task.id)) return false;
      seenTaskIds.add(task.id);
      return true;
    });

  targetList.forEach((task) => {
    if (!seenTaskIds.has(task.id)) {
      seenTaskIds.add(task.id);
      reordered.push(task);
    }
  });

  if (!seenTaskIds.has(movedTask.id)) {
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
  return takeTasksById(tasks, taskId)[0] || null;
}

function takeTasksById(tasks, taskId, removedTasks = []) {
  for (let index = tasks.length - 1; index >= 0; index -= 1) {
    const task = tasks[index];
    if (task.id === taskId) {
      removedTasks.unshift(tasks.splice(index, 1)[0]);
      continue;
    }
    takeTasksById(task.subtasks || [], taskId, removedTasks);
  }

  return removedTasks;
}

function isDesktopTaskBodyToggleTarget(target) {
  if (window.matchMedia("(max-width: 720px)").matches) return false;
  return isTaskBodyToggleTarget(target);
}

function isTaskBodyToggleTarget(target) {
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
    .task-content-render,
    .due-pill-group,
    .detail-tools,
    .subtask-form
  `);
}

function getTextFocusTarget(target) {
  return target?.closest?.(`
    .task-title,
    .task-form input,
    .subtask-form input,
    [data-action='notes'],
    [data-action='open-notes-field'],
    .task-content-render,
    .inline-editor
  `) || null;
}

function shouldDelayNativeTextFocus(target) {
  if (!target?.matches?.("input, textarea, .inline-editor")) return false;
  if (document.activeElement === target) return false;

  return Boolean(
    target.closest(".task-form") ||
    target.closest(".subtask-form") ||
    target.matches("[data-action='notes'], [data-action='open-notes-field'], .inline-editor")
  );
}

function toggleTaskNotesField(category, taskId) {
  rebaseTopRootedTaskForStructuralChange(taskId);
  updateTask(category, taskId, (task) => {
    if (task.notesFieldOpen !== false) {
    }
    task.notesFieldOpen = task.notesFieldOpen === false;
  });
  saveViewAndRender();
}

function openTaskNotesField(category, taskId, event = null) {
  rebaseTopRootedTaskForStructuralChange(taskId);
  taskEditModeState = { categoryId: category.id, taskId, feature: "content" };
  const requestedSectionId = event?.target?.closest?.("[data-note-section-id]")?.dataset.noteSectionId || "";
  updateTask(category, taskId, (task) => {
    task.notesOpen = true;
    task.notesFieldOpen = true;
    task.lastEditedContent = "content";
    if (requestedSectionId) task.activeTaskMenu = getNotesMenuKind(requestedSectionId);
  });
  saveViewAndRender();
  requestAnimationFrame(() => {
    const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
    const task = findTask(category.tasks || [], taskId);
    const notes = getActiveTaskNotesEditor(taskItem, task);
    if (!notes) return;

    notes.contentEditable = "plaintext-only";
    notes.removeAttribute("tabindex");
    focusWithoutScrolling(notes);
    if (Number.isFinite(event?.clientX) && Number.isFinite(event?.clientY)) {
      setContentEditableCaretFromPoint(notes, event.clientX, event.clientY);
    } else {
      setContentFieldCaret(notes, getContentFieldValue(notes).length);
    }
    resizeNotesField(notes);
    queueTaskMenuFrameReveal(notes.closest(".task-item"), notes);
    queueMobileNotesCaretReveal(notes, "mobile-notes-tap");
  });
}

function startTaskEdit(taskId, titleElement, event) {
  if (!titleElement) return;
  if (titleElement.classList.contains("title-editing")) return;

  const category = getTaskCategoryFromElement(titleElement);
  const task = findTask(category.tasks, taskId);
  if (!task) return;

  startTaskTitleEdit(titleElement, task.title, (value) => {
    task.title = value;
    touchTask(task);
    saveState();
  }, {
    allowEmpty: true,
    emptyText: "task name...",
    caretClientX: event?.clientX,
    caretClientY: event?.clientY,
    holdFocusWhenDebugging: true,
    onFinish: () => {
      if (taskEditModeState?.taskId === taskId && taskEditModeState.feature === "subject") {
        taskEditModeState = null;
        clearTaskEditModeFeatureMarkers();
        list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`)?.classList.remove("task-edit-mode-active");
      }
    }
  });
}

function focusCurrentCategoryTitle() {
  if (isReservedCategoryActive()) return false;

  startCategoryEdit(appState.activeCategoryId, activeCategoryTitle, { returnFocus: "lastTask" });
  return true;
}

function startCategoryEdit(categoryId, nameElement, options = {}) {
  const category = appState.categories.find((item) => item.id === categoryId);
  if (!category) return;

  startInlineEdit(nameElement, category.name, (value) => {
    category.name = value;
    saveState();
  }, {
    maxLength: 80,
    onInput: (value) => refreshCategoryLetterBadges(category, value),
    onFinish: ({ reason }) => {
      if (reason !== "enter") return;
      if (options.returnFocus === "taskInput") {
        focusTaskInput();
        return;
      }
      if (options.returnFocus === "lastTask") {
        focusRememberedCategoryTask();
      }
    }
  });
}

function startDueTimeEdit(taskItem) {
  openDateTimePicker(taskItem, "time");
}

function startDueDateEdit(taskItem) {
  openDateTimePicker(taskItem, "date");
}

function openDateTimePicker(taskItem, initialFocus = "date", options = {}) {
  const taskId = taskItem?.dataset.id;
  const category = taskItem ? getTaskCategoryFromElement(taskItem) : null;
  const task = findTask(category?.tasks || [], taskId);
  if (!task) return;
  if (activeDateTimePicker && !activeDateTimePicker.isConnected) {
    activeDateTimePicker = null;
  }
  const activePickerMember = activeDateTimePicker?.closest?.(".task-tab-menu-member");
  const activePickerIsFrontDateTime = Boolean(
    activePickerMember?.dataset.taskMenuKind === "datetime" &&
    activePickerMember.classList.contains("task-menu-member-front")
  );
  if (activeDateTimePicker?.dataset.taskId === taskId && activePickerIsFrontDateTime) {
    rememberInlineTagRowMetricsForTask(taskId);
    suppressImmediateTaskClick();
    if (options.staticMode) {
      const slot = getTaskMenuWidgetSlot(taskItem);
      if (!slot?.contains(activeDateTimePicker)) {
        activeDateTimePicker = null;
      } else {
        const duePillGroup = taskItem.querySelector(":scope > .task-card-surface .task-menu-tabs .due-pill-group");
        if (duePillGroup) {
          setTaskMenuFrontHeader(taskItem, duePillGroup, "static");
          duePillGroup.classList.add("task-menu-header-datetime", "task-menu-header-front");
          const duePill = duePillGroup.querySelector(".due-date-pill[data-pill-kind='datetime']");
          duePill?.classList.add("datetime-pill-active");
          duePill?.setAttribute("aria-expanded", "true");
        }
        setTaskMenuWidgetMode(activeDateTimePicker, "static");
        if (options.reveal !== false) queueTaskMenuFrameReveal(taskItem, activeDateTimePicker, { revealTarget: "task" });
        return;
      }
    } else if (options.editMode) {
      setTaskMenuWidgetMode(activeDateTimePicker, "edit");
      return;
    }
  }
  if (activeDateTimePicker?.dataset.taskId === taskId && activePickerIsFrontDateTime) {
    activeDateTimePicker.save?.({ restoreFocus: false });
    return;
  }

  rememberInlineTagRowMetricsForTask(taskId);
  closeCompetingInlineTabWidget("datetime");
  closeDateTimePicker();
  const originalDate = task.dueDate || "";
  const originalTime = task.dueTime || "";
  const originalEndDate = task.endDate || "";
  const originalEndTime = task.endTime || "";
  const parentTaskId = taskItem.dataset.parentId || "";
  const defaultStartDateTime = getNestDateTimeDefault(category.id, parentTaskId);
  const originalEndAutoAdjust = task.endAutoAdjust !== false;
  let endAutoAdjust = originalEndAutoAdjust;
  let selectedDate = parseDateValue(originalDate || defaultStartDateTime.date);
  let selectedTime = parseTimeValue(originalTime || defaultStartDateTime.time);
  let period = selectedTime.hour >= 12 ? "PM" : "AM";
  const defaultEndDateTime = offsetDateTimeParts(selectedDate, selectedTime, 1);
  let selectedEndDate = parseDateValue(originalEndDate || defaultEndDateTime.date);
  let selectedEndTime = parseTimeValue(originalEndTime || defaultEndDateTime.time);
  let endPeriod = selectedEndTime.hour >= 12 ? "PM" : "AM";
  const use24HourTime = Boolean(appState.use24HourTime);

  const picker = document.createElement("div");
  picker.className = "task-menu-widget date-time-picker";
  picker.dataset.taskId = taskId;
  picker.taskModel = task;
  picker.setAttribute("role", "dialog");
  picker.setAttribute("aria-label", "Choose due date and time");

  const topRow = document.createElement("div");
  topRow.className = "date-time-picker-row";
  const startEnabledToggle = document.createElement("input");
  startEnabledToggle.className = "date-time-enabled-toggle date-time-start-enabled-toggle";
  startEnabledToggle.type = "checkbox";
  startEnabledToggle.checked = true;
  startEnabledToggle.tabIndex = -1;
  startEnabledToggle.setAttribute("aria-label", "Enable start date and time");
  const startLabel = document.createElement("span");
  startLabel.className = "date-time-row-label date-time-start-label";
  const dateSection = document.createElement("div");
  dateSection.className = "date-time-picker-section date-time-date-section";
  const timeSection = document.createElement("div");
  timeSection.className = "date-time-picker-section date-time-time-section";
  const monthInput = createDateSegmentInput("month", monthNames[selectedDate.month - 1], 12);
  const dayInput = createDateSegmentInput("day", selectedDate.day, 31);
  const yearInput = createDateSegmentInput("year", selectedDate.year, 99, 2);
  yearInput.value = toTwoDigits(selectedDate.year % 100);
  const hourInput = createTimeSegmentInput("hour", use24HourTime ? selectedTime.hour : selectedTime.hour % 12 || 12, use24HourTime ? 23 : 12, use24HourTime ? 0 : 1);
  const minuteInput = createTimeSegmentInput("minute", selectedTime.minute, 59);
  const periodSwitch = use24HourTime ? null : createTimePeriodSwitch(period);
  const timeTwelveIndicator = document.createElement("span");
  timeTwelveIndicator.className = "date-time-twelve-indicator";
  timeTwelveIndicator.hidden = true;
  const timeEnabledToggle = document.createElement("input");
  timeEnabledToggle.className = "date-time-enabled-toggle";
  timeEnabledToggle.type = "checkbox";
  timeEnabledToggle.checked = Boolean(originalTime);
  timeEnabledToggle.tabIndex = -1;
  timeEnabledToggle.setAttribute("aria-label", "Enable due time");
  const timeDivider = document.createElement("span");
  timeDivider.textContent = ":";
  dateSection.append(startEnabledToggle, dayInput, monthInput, yearInput);
  timeSection.append(timeEnabledToggle, hourInput, timeDivider, minuteInput);
  if (periodSwitch) timeSection.append(periodSwitch);
  timeSection.append(timeTwelveIndicator);
  const startCalendarTapToggle = document.createElement("button");
  startCalendarTapToggle.className = "date-time-calendar-tap-toggle";
  startCalendarTapToggle.type = "button";
  startCalendarTapToggle.tabIndex = -1;
  startCalendarTapToggle.setAttribute("aria-label", "Use calendar taps to set start date");
  startCalendarTapToggle.setAttribute("aria-pressed", "false");
  startCalendarTapToggle.innerHTML = iconSvg("finger-tap");
  const startResetButton = document.createElement("button");
  startResetButton.className = "date-time-reset";
  startResetButton.type = "button";
  startResetButton.tabIndex = -1;
  startResetButton.setAttribute("aria-label", "Reset start date and time");
  startResetButton.innerHTML = iconSvg("reset");
  const actions = createPickerActions(() => finish(true), () => finish(false));
  actions.classList.add("date-time-picker-actions");
  actions.querySelector(".cancel")?.remove();
  topRow.append(dateSection, timeSection, startCalendarTapToggle, startResetButton, actions);

  const weekHeader = document.createElement("div");
  weekHeader.className = "date-time-week-header";
  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((name) => {
    const label = document.createElement("span");
    label.textContent = name;
    weekHeader.append(label);
  });

  const grid = document.createElement("div");
  grid.className = "date-time-calendar-grid";
  grid.tabIndex = -1;
  grid.setAttribute("role", "grid");
  grid.setAttribute("aria-label", "Calendar days");
  const calendarSection = document.createElement("div");
  calendarSection.className = "date-time-picker-section date-time-calendar-section";
  calendarSection.append(weekHeader, grid);

  const endSection = document.createElement("div");
  endSection.className = "date-time-end-section";
  const endToggleRow = document.createElement("div");
  endToggleRow.className = "date-time-end-toggle-row";
  const endInvalidWarning = document.createElement("span");
  endInvalidWarning.className = "date-time-end-invalid-warning";
  endInvalidWarning.textContent = "!";
  endInvalidWarning.setAttribute("aria-label", "End date and time is before start date and time");
  const endEnabledToggle = document.createElement("input");
  endEnabledToggle.className = "date-time-enabled-toggle date-time-end-enabled-toggle";
  endEnabledToggle.type = "checkbox";
  endEnabledToggle.checked = Boolean(originalEndDate);
  endEnabledToggle.tabIndex = -1;
  endEnabledToggle.setAttribute("aria-label", "Enable end date and time");
  const endLabel = document.createElement("span");
  endLabel.className = "date-time-end-label";
  endLabel.textContent = "\u2192|";
  const endDateSection = document.createElement("div");
  endDateSection.className = "date-time-picker-section date-time-end-date-section";
  const endTimeSection = document.createElement("div");
  endTimeSection.className = "date-time-picker-section date-time-end-time-section";
  const endMonthInput = createDateSegmentInput("month", monthNames[selectedEndDate.month - 1], 12);
  const endDayInput = createDateSegmentInput("day", selectedEndDate.day, 31);
  const endYearInput = createDateSegmentInput("year", selectedEndDate.year, 99, 2);
  endYearInput.value = toTwoDigits(selectedEndDate.year % 100);
  const endHourInput = createTimeSegmentInput("hour", use24HourTime ? selectedEndTime.hour : selectedEndTime.hour % 12 || 12, use24HourTime ? 23 : 12, use24HourTime ? 0 : 1);
  const endMinuteInput = createTimeSegmentInput("minute", selectedEndTime.minute, 59);
  const endPeriodSwitch = use24HourTime ? null : createTimePeriodSwitch(endPeriod);
  const endTimeTwelveIndicator = document.createElement("span");
  endTimeTwelveIndicator.className = "date-time-twelve-indicator";
  endTimeTwelveIndicator.hidden = true;
  const endTimeEnabledToggle = document.createElement("input");
  endTimeEnabledToggle.className = "date-time-enabled-toggle date-time-end-time-enabled-toggle";
  endTimeEnabledToggle.type = "checkbox";
  endTimeEnabledToggle.checked = Boolean(originalEndTime);
  endTimeEnabledToggle.tabIndex = -1;
  endTimeEnabledToggle.setAttribute("aria-label", "Enable end time");
  const endTimeDivider = document.createElement("span");
  endTimeDivider.textContent = ":";
  endDateSection.append(endEnabledToggle, endDayInput, endMonthInput, endYearInput);
  endTimeSection.append(endTimeEnabledToggle, endHourInput, endTimeDivider, endMinuteInput);
  if (endPeriodSwitch) endTimeSection.append(endPeriodSwitch);
  endTimeSection.append(endTimeTwelveIndicator);
  const endCalendarTapToggle = document.createElement("button");
  endCalendarTapToggle.className = "date-time-calendar-tap-toggle";
  endCalendarTapToggle.type = "button";
  endCalendarTapToggle.tabIndex = -1;
  endCalendarTapToggle.setAttribute("aria-label", "Use calendar taps to set end date");
  endCalendarTapToggle.setAttribute("aria-pressed", "false");
  endCalendarTapToggle.innerHTML = iconSvg("finger-tap");
  const endResetButton = document.createElement("button");
  endResetButton.className = "date-time-reset";
  endResetButton.type = "button";
  endResetButton.tabIndex = -1;
  endResetButton.setAttribute("aria-label", "Reset end date and time");
  endResetButton.innerHTML = iconSvg("reset");
  endToggleRow.append(endDateSection, endTimeSection, endInvalidWarning, endCalendarTapToggle, endResetButton);
  endSection.append(endToggleRow);

  picker.append(topRow, calendarSection, endSection);
  const dueMeta = taskItem.querySelector(":scope > .task-card-surface .task-due-meta");
  const duePillGroup = dueMeta?.querySelector(".due-pill-group");
  const duePill = duePillGroup?.querySelector(".due-date-pill[data-pill-kind='datetime']");
  if (duePillGroup && duePill) {
    setTaskMenuFrontHeader(taskItem, duePillGroup, options.staticMode ? "static" : "edit");
  }
  const inlineHost = getTaskMenuWidgetSlot(taskItem);
  if (inlineHost) {
    picker.classList.add("mobile-inline-date-time-picker");
    if (duePillGroup && duePill) {
      duePillGroup.classList.add("task-menu-header-datetime", "task-menu-header-front");
      if (!options.staticMode && taskEditModeState?.taskId === taskId) {
        duePillGroup.classList.add("task-menu-header-editing");
      }
      duePill.classList.add("datetime-pill-active");
      duePill.setAttribute("aria-expanded", "true");
      picker.mobilePill = duePill;
      picker.mobilePillGroup = duePillGroup;
    }
    mountTaskMenuWidget(inlineHost, picker, taskId, "datetime", options.staticMode ? "static" : "edit");
    alignInlinePillEditorToAnchor(picker, duePill || duePillGroup);
    if (options.reveal !== false) queueTaskMenuFrameReveal(taskItem, picker, { revealTarget: "task" });
  } else {
    document.body.append(picker);
  }
  activeDateTimePicker = picker;
  picker.dataset.clearTime = String(!originalTime);
  picker.dataset.datetimeCommitEnabled = String(!options.staticMode);
  picker.dataset.startEnabled = "true";
  picker.dataset.endEnabled = String(Boolean(originalEndDate));
  picker.dataset.clearEndTime = String(!originalEndTime);
  picker.dataset.endAutoAdjust = String(endAutoAdjust);
  picker.dataset.calendarMode = "start";
  picker.dataset.calendarTapTarget = "";
  picker.dataset.focusSection = initialFocus === "time" ? "time" : "date";
  let calendarViewDate = null;
  let calendarGesture = null;
  let suppressCalendarClickUntil = 0;
  let calendarGesturePreview = null;
  let dateTimePickerAutosaveReady = false;
  topRow.classList.toggle("time-cleared", picker.dataset.clearTime === "true");
  const dateSegments = [dayInput, monthInput, yearInput];
  const timeSegments = [hourInput, minuteInput, ...(periodSwitch ? [periodSwitch] : [])];
  const endDateSegments = [endDayInput, endMonthInput, endYearInput];
  const endTimeSegments = [endHourInput, endMinuteInput, ...(endPeriodSwitch ? [endPeriodSwitch] : [])];
  let sectionOrder = [];
  dateSegments.forEach((segment, index) => {
    segment.tabIndex = index === 0 ? 0 : -1;
  });
  timeSegments.forEach((segment, index) => {
    segment.tabIndex = index === 0 ? 0 : -1;
  });
  endDateSegments.forEach((segment, index) => {
    segment.tabIndex = index === 0 ? 0 : -1;
  });
  endTimeSegments.forEach((segment, index) => {
    segment.tabIndex = index === 0 ? 0 : -1;
  });
  actions.querySelectorAll("button").forEach((button) => {
    button.tabIndex = -1;
  });

  const setCalendarTapTarget = (target = "", toggle = true, render = true) => {
    const nextTarget = toggle && picker.dataset.calendarTapTarget === target ? "" : target;
    picker.dataset.calendarTapTarget = nextTarget;
    startCalendarTapToggle.classList.toggle("active", nextTarget === "start");
    endCalendarTapToggle.classList.toggle("active", nextTarget === "end");
    startCalendarTapToggle.setAttribute("aria-pressed", String(nextTarget === "start"));
    endCalendarTapToggle.setAttribute("aria-pressed", String(nextTarget === "end"));
    if (nextTarget) {
      const modeChanged = picker.dataset.calendarMode !== nextTarget;
      if (modeChanged) calendarViewDate = null;
      picker.dataset.calendarMode = nextTarget;
      if (modeChanged && render) renderGrid();
    }
  };

  const setTimeEnabled = (enabled) => {
    if (enabled && !startEnabledToggle.checked) setStartEnabled(true);
    timeEnabledToggle.checked = enabled;
    picker.dataset.clearTime = String(!enabled);
    topRow.classList.toggle("time-cleared", !enabled);
    updateMobileDateTimePillPreview();
  };

  const markTimeEdited = () => {
    markStartEdited();
    setTimeEnabled(true);
    renderGrid();
  };

  const updateSectionTargets = () => {
    const startEnabled = startEnabledToggle.checked;
    const endEnabled = endEnabledToggle.checked;
    sectionOrder = [
      "date",
      "time",
      "end-date",
      "end-time"
    ];
    endDateSegments.forEach((segment, index) => {
      segment.tabIndex = index === 0 ? 0 : -1;
    });
    endTimeSegments.forEach((segment, index) => {
      segment.tabIndex = index === 0 ? 0 : -1;
    });
    picker.dataset.startEnabled = String(startEnabled);
    picker.dataset.endEnabled = String(endEnabled);
  };

  const setStartEnabled = (enabled) => {
    startEnabledToggle.checked = enabled;
    updateSectionTargets();
    renderGrid();
  };

  const setEndAutoAdjust = (enabled) => {
    endAutoAdjust = Boolean(enabled);
    picker.dataset.endAutoAdjust = String(endAutoAdjust);
  };

  const autoAdjustEndFromStart = () => {
    if (!endAutoAdjust) return;
    syncModelFromSegments();
    const nextEnd = offsetDateTimeParts(selectedDate, selectedTime, 1);
    selectedEndDate = parseDateValue(nextEnd.date);
    selectedEndTime = parseTimeValue(nextEnd.time);
    syncEndSegmentsFromModel();
  };

  const markStartEdited = () => {
    calendarViewDate = null;
    startEnabledToggle.checked = true;
    updateSectionTargets();
    autoAdjustEndFromStart();
  };

  const markStartDateEdited = () => {
    setCalendarTapTarget("start", false);
    markStartEdited();
  };

  const setEndEnabled = (enabled, render = true) => {
    endEnabledToggle.checked = enabled;
    updateSectionTargets();
    if (render) renderGrid();
  };

  const markEndEdited = (render = true, options = {}) => {
    calendarViewDate = null;
    if (options.autoAdjust !== true) setEndAutoAdjust(false);
    setEndEnabled(true, render);
  };

  const markEndDateEdited = (render = true, options = {}) => {
    setCalendarTapTarget("end", false, render);
    markEndEdited(render, options);
  };

  const setEndTimeEnabled = (enabled) => {
    endTimeEnabledToggle.checked = enabled;
    picker.dataset.clearEndTime = String(!enabled);
    endTimeSection.classList.toggle("time-cleared", !enabled);
    updateMobileDateTimePillPreview();
  };

  const markEndTimeEdited = () => {
    markEndEdited();
    setEndTimeEnabled(true);
    renderGrid();
  };

  const syncModelFromSegments = () => {
    selectedDate = {
      year: normalizeYear(yearInput.value),
      month: parseMonthName(monthInput.value),
      day: Number(dayInput.value) || 1
    };
    selectedDate.day = clampDay(selectedDate.year, selectedDate.month, selectedDate.day);
    let hour = Number(hourInput.value) || 0;
    if (!use24HourTime) {
      hour = wrapValue(hour || 12, 12, 1) % 12;
      if (period === "PM") hour += 12;
    }
    selectedTime = { hour: wrapValue(hour, 23), minute: wrapMinute(Number(minuteInput.value) || 0) };
  };

  const syncEndModelFromSegments = () => {
    selectedEndDate = {
      year: normalizeYear(endYearInput.value),
      month: parseMonthName(endMonthInput.value),
      day: Number(endDayInput.value) || 1
    };
    selectedEndDate.day = clampDay(selectedEndDate.year, selectedEndDate.month, selectedEndDate.day);
    let hour = Number(endHourInput.value) || 0;
    if (!use24HourTime) {
      hour = wrapValue(hour || 12, 12, 1) % 12;
      if (endPeriod === "PM") hour += 12;
    }
    selectedEndTime = { hour: wrapValue(hour, 23), minute: wrapMinute(Number(endMinuteInput.value) || 0) };
  };

  const updateTwelveIndicator = (indicator, selected) => {
    const isTwelveHour = !use24HourTime && (selected.hour % 12 || 12) === 12;
    indicator.hidden = !isTwelveHour;
    indicator.innerHTML = isTwelveHour ? iconSvg(selected.hour >= 12 ? "sun" : "moon") : "";
    indicator.setAttribute("aria-label", selected.hour >= 12 ? "Noon hour" : "Midnight hour");
  };

  const syncSegmentsFromModel = () => {
    monthInput.value = monthNames[selectedDate.month - 1];
    dayInput.value = toTwoDigits(selectedDate.day);
    yearInput.value = toTwoDigits(selectedDate.year % 100);
    hourInput.value = toTwoDigits(use24HourTime ? selectedTime.hour : selectedTime.hour % 12 || 12);
    minuteInput.value = toTwoDigits(selectedTime.minute);
    if (periodSwitch) {
      period = selectedTime.hour >= 12 ? "PM" : "AM";
      periodSwitch.dataset.period = period;
      periodSwitch.textContent = period;
    }
    updateTwelveIndicator(timeTwelveIndicator, selectedTime);
  };

  const syncEndSegmentsFromModel = () => {
    endMonthInput.value = monthNames[selectedEndDate.month - 1];
    endDayInput.value = toTwoDigits(selectedEndDate.day);
    endYearInput.value = toTwoDigits(selectedEndDate.year % 100);
    endHourInput.value = toTwoDigits(use24HourTime ? selectedEndTime.hour : selectedEndTime.hour % 12 || 12);
    endMinuteInput.value = toTwoDigits(selectedEndTime.minute);
    if (endPeriodSwitch) {
      endPeriod = selectedEndTime.hour >= 12 ? "PM" : "AM";
      endPeriodSwitch.dataset.period = endPeriod;
      endPeriodSwitch.textContent = endPeriod;
    }
    updateTwelveIndicator(endTimeTwelveIndicator, selectedEndTime);
  };

  const resetDateTime = (target) => {
    const nowDate = parseDateValue(getTodayDateValue());
    const nextHour = parseTimeValue(getNextWholeHourTimeValue());
    if (target === "end") {
      setEndAutoAdjust(true);
      syncModelFromSegments();
      const defaultEnd = offsetDateTimeParts(selectedDate, selectedTime, 1);
      selectedEndDate = parseDateValue(defaultEnd.date);
      selectedEndTime = parseTimeValue(defaultEnd.time);
      endEnabledToggle.checked = true;
      endTimeEnabledToggle.checked = true;
      picker.dataset.clearEndTime = "false";
      syncEndSegmentsFromModel();
      markEndDateEdited(true, { autoAdjust: true });
      setEndTimeEnabled(true);
    } else {
      selectedDate = nowDate;
      selectedTime = nextHour;
      startEnabledToggle.checked = true;
      timeEnabledToggle.checked = true;
      picker.dataset.clearTime = "false";
      syncSegmentsFromModel();
      markStartDateEdited();
      setTimeEnabled(true);
    }
    renderGrid();
  };

  const isSelectedEndDateTimeValid = () => {
    if (endEnabledToggle.checked && !startEnabledToggle.checked) return false;
    if (endTimeEnabledToggle.checked && !endEnabledToggle.checked) return false;
    if (!endEnabledToggle.checked) return true;
    const startDateValue = `${selectedDate.year}-${toTwoDigits(selectedDate.month)}-${toTwoDigits(selectedDate.day)}`;
    const endDateValue = `${selectedEndDate.year}-${toTwoDigits(selectedEndDate.month)}-${toTwoDigits(selectedEndDate.day)}`;
    const startTimeValue = picker.dataset.clearTime === "true"
      ? ""
      : `${toTwoDigits(selectedTime.hour)}:${toTwoDigits(selectedTime.minute)}`;
    const endTimeValue = picker.dataset.clearEndTime === "true"
      ? ""
      : `${toTwoDigits(selectedEndTime.hour)}:${toTwoDigits(selectedEndTime.minute)}`;
    return isEndDateTimeValid(startDateValue, startTimeValue, endDateValue, endTimeValue);
  };

  const renderGrid = () => {
    syncModelFromSegments();
    syncSegmentsFromModel();
    syncEndModelFromSegments();
    syncEndSegmentsFromModel();
    grid.replaceChildren();
    const validEndDateTime = isSelectedEndDateTimeValid();
    endToggleRow.classList.toggle("invalid-end-datetime", !validEndDateTime);
    const modeDate =
      picker.dataset.calendarMode === "end" && endEnabledToggle.checked && validEndDateTime
        ? selectedEndDate
        : selectedDate;
    const displayDate = calendarViewDate || modeDate;
    const first = new Date(displayDate.year, displayDate.month - 1, 1);
    const start = new Date(displayDate.year, displayDate.month - 1, 1 - first.getDay());
    const daysInMonth = new Date(displayDate.year, displayDate.month, 0).getDate();
    const totalCells = Math.max(35, Math.ceil((first.getDay() + daysInMonth) / 7) * 7);
    const selectedValue = `${selectedDate.year}-${toTwoDigits(selectedDate.month)}-${toTwoDigits(selectedDate.day)}`;
    const endValue = `${selectedEndDate.year}-${toTwoDigits(selectedEndDate.month)}-${toTwoDigits(selectedEndDate.day)}`;
    const activeSelectedValue =
      picker.dataset.calendarMode === "end" && endEnabledToggle.checked && validEndDateTime
        ? endValue
        : selectedValue;
    const rangeStart = startEnabledToggle.checked && endEnabledToggle.checked && validEndDateTime ? selectedValue : "";
    const rangeEnd = rangeStart ? endValue : "";
    const todayValue = getTodayDateValue();
    for (let index = 0; index < totalCells; index += 1) {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      const value = formatDateValueFromDate(date);
      const button = document.createElement("button");
      button.type = "button";
      button.tabIndex = -1;
      button.setAttribute("role", "gridcell");
      button.setAttribute("aria-selected", String(value === activeSelectedValue));
      button.dataset.dateValue = value;
      const inRange = rangeStart && value >= rangeStart && value <= rangeEnd;
      const hasRangeLeft = inRange && index % 7 !== 0 && value > rangeStart;
      const hasRangeRight = inRange && index % 7 !== 6 && value < rangeEnd;
      const upDate = new Date(date);
      upDate.setDate(date.getDate() - 7);
      const downDate = new Date(date);
      downDate.setDate(date.getDate() + 7);
      const hasRangeUp = inRange && index >= 7 && formatDateValueFromDate(upDate) >= rangeStart;
      const hasRangeDown = inRange && index + 7 < totalCells && formatDateValueFromDate(downDate) <= rangeEnd;
      button.className = `date-time-calendar-day${date.getMonth() === displayDate.month - 1 ? " current-month" : " rollover-month"}${value === todayValue ? " today" : ""}${value === activeSelectedValue ? " selected" : ""}${inRange ? " in-range" : ""}${hasRangeLeft ? " range-connected-left" : ""}${hasRangeRight ? " range-connected-right" : ""}${hasRangeUp ? " range-connected-up" : ""}${hasRangeDown ? " range-connected-down" : ""}`;
      const dayNumber = document.createElement("span");
      dayNumber.className = "date-time-calendar-day-number";
      dayNumber.textContent = String(date.getDate());
      button.append(dayNumber);
      if (date.getDate() === 1) {
        const monthMarker = document.createElement("span");
        monthMarker.className = "date-time-calendar-month-marker";
        monthMarker.textContent = monthNames[date.getMonth()];
        button.append(monthMarker);
      }
      button.addEventListener("click", () => {
        if (performance.now() < suppressCalendarClickUntil) {
          return;
        }
        selectCalendarDate(value);
      });
      grid.append(button);
    }
    updateMobileDateTimePillPreview();
  };

  const getSelectedDateTimeValues = () => {
    syncModelFromSegments();
    syncEndModelFromSegments();
    const startDateValue = startEnabledToggle.checked
      ? `${selectedDate.year}-${toTwoDigits(selectedDate.month)}-${toTwoDigits(selectedDate.day)}`
      : "";
    const startTimeValue = startEnabledToggle.checked && picker.dataset.clearTime !== "true"
      ? `${toTwoDigits(selectedTime.hour)}:${toTwoDigits(selectedTime.minute)}`
      : "";
    const endDateValue = startEnabledToggle.checked && endEnabledToggle.checked
      ? `${selectedEndDate.year}-${toTwoDigits(selectedEndDate.month)}-${toTwoDigits(selectedEndDate.day)}`
      : "";
    const endTimeValue = startEnabledToggle.checked && endEnabledToggle.checked && picker.dataset.clearEndTime !== "true"
      ? `${toTwoDigits(selectedEndTime.hour)}:${toTwoDigits(selectedEndTime.minute)}`
      : "";
    return { startDateValue, startTimeValue, endDateValue, endTimeValue };
  };

  const commitDateTimeSelection = () => {
    if (!dateTimePickerAutosaveReady || picker.dataset.datetimeCommitEnabled !== "true") return;
    const { startDateValue, startTimeValue, endDateValue, endTimeValue } = getSelectedDateTimeValues();
    if (
      task.dueDate === startDateValue &&
      task.dueTime === startTimeValue &&
      task.endDate === endDateValue &&
      task.endTime === endTimeValue &&
      task.endAutoAdjust === endAutoAdjust
    ) {
      return;
    }
    task.dueDate = startDateValue;
    task.dueTime = startTimeValue;
    task.endDate = endDateValue;
    task.endTime = endTimeValue;
    task.endAutoAdjust = endAutoAdjust;
    rememberNestDateTimeDefault(category.id, parentTaskId, {
      startDate: startDateValue,
      startTime: startTimeValue,
      endDate: isEndDateTimeValid(startDateValue, startTimeValue, endDateValue, endTimeValue) ? endDateValue : "",
      endTime: isEndDateTimeValid(startDateValue, startTimeValue, endDateValue, endTimeValue) ? endTimeValue : ""
    });
    touchTask(task);
    autosaveWidgetMutation();
  };

  const updateMobileDateTimePillPreview = () => {
    const { startDateValue, startTimeValue, endDateValue, endTimeValue } = getSelectedDateTimeValues();
    commitDateTimeSelection();
    if (!picker.mobilePill) return;
    renderDateTimePillContentForAnchor(
      picker.mobilePill,
      startDateValue,
      startTimeValue,
      endDateValue,
      endTimeValue
    );
    refreshInlineTagRowMinimum(taskItem, task);
  };

  const selectCalendarDate = (value) => {
    const tapTarget = picker.dataset.calendarTapTarget;
    if (isMobileCategoryRail() && !tapTarget) return false;
    const target = isMobileCategoryRail() ? tapTarget : picker.dataset.calendarMode;
    const date = parseDateValue(value);
    if (target === "end") {
      selectedEndDate = date;
      syncEndSegmentsFromModel();
      markEndDateEdited();
    } else {
      selectedDate = date;
      syncSegmentsFromModel();
      markStartDateEdited();
    }
    renderGrid();
    if (!isMobileCategoryRail()) focusPickerControl(grid, target === "end" ? "end-calendar" : "calendar");
    return true;
  };

  const getCalendarModeDate = () => {
    const validEndDateTime = isSelectedEndDateTimeValid();
    return picker.dataset.calendarMode === "end" && endEnabledToggle.checked && validEndDateTime
      ? selectedEndDate
      : selectedDate;
  };

  const offsetCalendarMonth = (source, offset) => {
    const date = new Date(source.year, source.month - 1 + offset, 1);
    return { year: date.getFullYear(), month: date.getMonth() + 1, day: 1 };
  };

  const createCalendarGridClone = (viewDate) => {
    const previousViewDate = calendarViewDate;
    calendarViewDate = viewDate;
    renderGrid();
    const clone = grid.cloneNode(true);
    calendarViewDate = previousViewDate;
    renderGrid();
    clone.removeAttribute("id");
    clone.classList.add("date-time-calendar-grid-preview");
    clone.setAttribute("aria-hidden", "true");
    return clone;
  };

  const prepareCalendarGesturePreview = () => {
    const source = calendarViewDate || getCalendarModeDate();
    const previousGrid = createCalendarGridClone(offsetCalendarMonth(source, -1));
    const nextGrid = createCalendarGridClone(offsetCalendarMonth(source, 1));
    calendarSection.append(previousGrid, nextGrid);
    const gridRect = grid.getBoundingClientRect();
    [previousGrid, nextGrid].forEach((previewGrid) => {
      previewGrid.style.top = `${grid.offsetTop}px`;
      previewGrid.style.height = `${gridRect.height}px`;
    });
    calendarGesturePreview = { previousGrid, nextGrid };
    updateCalendarGesturePreview(0, false);
  };

  const updateCalendarGesturePreview = (offset, animate) => {
    if (!calendarGesturePreview) return;
    const width = grid.getBoundingClientRect().width;
    const previousWidth = calendarGesturePreview.previousGrid.getBoundingClientRect().width;
    [grid, calendarGesturePreview.previousGrid, calendarGesturePreview.nextGrid].forEach((target) => {
      target.classList.toggle("gliding", animate);
    });
    grid.style.transform = `translateX(${offset}px)`;
    calendarGesturePreview.previousGrid.style.transform = `translateX(${offset - previousWidth}px)`;
    calendarGesturePreview.nextGrid.style.transform = `translateX(${offset + width}px)`;
  };

  const clearCalendarGesturePreview = () => {
    grid.classList.remove("gliding");
    grid.style.transform = "";
    calendarGesturePreview?.previousGrid.remove();
    calendarGesturePreview?.nextGrid.remove();
    calendarGesturePreview = null;
  };

  const settleCalendarGesturePreview = (direction) => {
    if (!calendarGesturePreview) return;
    const currentWidth = grid.getBoundingClientRect().width;
    const previousWidth = calendarGesturePreview.previousGrid.getBoundingClientRect().width;
    [grid, calendarGesturePreview.previousGrid, calendarGesturePreview.nextGrid].forEach((target) => {
      target.classList.add("gliding");
    });
    grid.style.transform = `translateX(${direction === 1 ? -currentWidth : direction === -1 ? currentWidth : 0}px)`;
    calendarGesturePreview.previousGrid.style.transform = `translateX(${direction === -1 ? 0 : -previousWidth}px)`;
    calendarGesturePreview.nextGrid.style.transform = `translateX(${direction === 1 ? 0 : currentWidth}px)`;
  };

  const getFocusSection = (target = document.activeElement) => {
    if (target === startEnabledToggle) return "date";
    if (target === timeEnabledToggle) return "time";
    if (target === endEnabledToggle) return "end-date";
    if (target === endTimeEnabledToggle) return "end-time";
    if (endDateSegments.includes(target)) return "end-date";
    if (endTimeSegments.includes(target)) return "end-time";
    if (target === grid || grid.contains(target)) return picker.dataset.calendarMode === "end" ? "end-calendar" : "calendar";
    if (dateSegments.includes(target)) return "date";
    if (timeSegments.includes(target)) return "time";
    return picker.dataset.focusSection || "date";
  };

  const focusPickerControl = (control, sectionOverride = "") => {
    const inferredSection =
      control === endEnabledToggle ? "end-date" :
        control === endTimeEnabledToggle ? "end-time" :
          control === timeEnabledToggle ? "time" :
        endDateSegments.includes(control) ? "end-date" :
          endTimeSegments.includes(control) ? "end-time" :
            control === grid ? "calendar" :
              dateSegments.includes(control) ? "date" : "time";
    const section = sectionOverride || inferredSection;
    picker.dataset.focusSection = section;
    const previousCalendarMode = picker.dataset.calendarMode;
    if (["date", "calendar"].includes(section)) picker.dataset.calendarMode = "start";
    if (["end-date", "end-time", "end-calendar"].includes(section)) picker.dataset.calendarMode = "end";
    if (previousCalendarMode !== picker.dataset.calendarMode) {
      calendarViewDate = null;
      renderGrid();
    }
    control.focus({ preventScroll: true });
    if (control instanceof HTMLInputElement && control.type === "text" && !control.readOnly) control.select();
  };

  const dismissMobileIndexedWheel = () => {
    if (!isMobileCategoryRail()) return false;
    const activeSelector = IndexedWheelSelector.activeInstance;
    activeSelector?.element.blur();
    activeSelector?.destroyOverlay();
    return true;
  };

  const moveStringFocus = (segments, index, direction) => {
    const nextIndex = index + direction;
    if (nextIndex >= 0 && nextIndex < segments.length) {
      focusPickerControl(segments[nextIndex]);
      return;
    }
    if (segments === dateSegments && direction > 0) focusPickerControl(timeEnabledToggle, "time");
    if (segments === dateSegments && direction < 0) focusPickerControl(startEnabledToggle, "date");
    if (segments === timeSegments && direction < 0) focusPickerControl(timeEnabledToggle, "time");
    if (segments === endDateSegments && direction < 0) focusPickerControl(endEnabledToggle);
    if (segments === endDateSegments && direction > 0) focusPickerControl(endTimeEnabledToggle, "end-time");
    if (segments === endTimeSegments && direction < 0) focusPickerControl(endTimeEnabledToggle, "end-time");
  };

  const handleStringSpaceToggle = (event, toggle) => {
    if (event.key !== " ") return false;
    event.preventDefault();
    toggle();
    return true;
  };

  const moveCalendarSelection = (dayOffset) => {
    const movingEnd = picker.dataset.calendarMode === "end";
    if (movingEnd) syncEndModelFromSegments();
    else syncModelFromSegments();
    const sourceDate = movingEnd ? selectedEndDate : selectedDate;
    const nextDate = new Date(sourceDate.year, sourceDate.month - 1, sourceDate.day);
    nextDate.setDate(nextDate.getDate() + dayOffset);
    const nextValue = {
      year: nextDate.getFullYear(),
      month: nextDate.getMonth() + 1,
      day: nextDate.getDate()
    };
    if (movingEnd) {
      selectedEndDate = nextValue;
      syncEndSegmentsFromModel();
      markEndDateEdited();
    } else {
      selectedDate = nextValue;
      syncSegmentsFromModel();
      markStartDateEdited();
    }
    renderGrid();
    focusPickerControl(grid, movingEnd ? "end-calendar" : "calendar");
  };

  const finish = (save, options = {}) => {
    if (!document.body.contains(picker)) return;
    rememberInlineTagRowMetricsForTask(taskId);
    if (save) {
      dateTimePickerAutosaveReady = true;
      commitDateTimeSelection();
    } else {
      task.dueDate = originalDate;
      task.dueTime = originalTime;
      task.endDate = originalEndDate;
      task.endTime = originalEndTime;
      task.endAutoAdjust = originalEndAutoAdjust;
      touchTask(task);
      autosaveWidgetMutation();
    }
    closeDateTimePicker();
    render();
    scheduleMobileTaskCamera(taskId, "auto");
    requestAnimationFrame(() => growInlineTagRowToContent(taskId));
    if (options.restoreFocus !== false) {
      requestAnimationFrame(() => focusTaskPill(taskId, "datetime"));
    }
  };
  picker.save = (options) => finish(true, options);
  picker.cancel = (options) => finish(false, options);
  const handlePickerEscape = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (taskEditModeState?.taskId === taskId) {
      exitTaskEditMode();
    }
  };

  picker.addEventListener("keydown", (event) => {
    if (isMobileCategoryRail() || event.key !== "Enter") return;

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    const activeSelector = IndexedWheelSelector.activeInstance;
    if (activeSelector?.overlay && picker.contains(activeSelector.element)) {
      activeSelector.stopAnimation();
      activeSelector.position = activeSelector.clampPosition(Math.round(activeSelector.position));
      activeSelector.commitNearest();
      activeSelector.render();
      activeSelector.onSettle?.();
      activeSelector.destroyOverlay();
      focusPickerControl(activeSelector.element);
      return;
    }

    finish(true);
  }, true);

  dateSegments.forEach((input, index) => {
    input.addEventListener("input", markStartDateEdited);
    input.addEventListener("change", () => {
      markStartDateEdited();
      renderGrid();
    });
    input.addEventListener("wheel", (event) => {
      event.preventDefault();
      stepDateSegment(input, event.deltaY < 0 ? 1 : -1);
      markStartDateEdited();
      renderGrid();
    }, { passive: false });
    input.addEventListener("keydown", (event) => {
      if (handleStringSpaceToggle(event, () => setStartEnabled(!startEnabledToggle.checked))) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        moveStringFocus(dateSegments, index, event.key === "ArrowRight" ? 1 : -1);
      }
      if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault();
        stepDateSegment(input, event.key === "ArrowUp" ? 1 : -1);
        markStartDateEdited();
        renderGrid();
        focusPickerControl(input);
      }
      if (event.key === "Enter") finish(true);
      if (event.key === "Escape") handlePickerEscape(event);
    });
  });
  [hourInput, minuteInput].forEach((input, index) => {
    input.addEventListener("input", () => {
      markTimeEdited();
    });
    input.addEventListener("wheel", (event) => {
      event.preventDefault();
      stepTimeSegment(input, event.deltaY < 0 ? 1 : -1);
      markTimeEdited();
    }, { passive: false });
    input.addEventListener("keydown", (event) => {
      if (handleStringSpaceToggle(event, () => setTimeEnabled(!timeEnabledToggle.checked))) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        moveStringFocus(timeSegments, index, event.key === "ArrowRight" ? 1 : -1);
      }
      if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault();
        stepTimeSegment(input, event.key === "ArrowUp" ? 1 : -1, 5);
        markTimeEdited();
        focusPickerControl(input);
      }
      if (event.key === "Enter") finish(true);
      if (event.key === "Escape") handlePickerEscape(event);
    });
  });
  periodSwitch?.addEventListener("click", () => {
    period = stepTimePeriod(periodSwitch, period);
    markTimeEdited();
  });
  periodSwitch?.addEventListener("keydown", (event) => {
    if (handleStringSpaceToggle(event, () => setTimeEnabled(!timeEnabledToggle.checked))) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      moveStringFocus(timeSegments, timeSegments.indexOf(periodSwitch), event.key === "ArrowRight" ? 1 : -1);
    }
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      period = stepTimePeriod(periodSwitch, period);
      markTimeEdited();
      focusPickerControl(periodSwitch);
    }
    if (event.key === "Enter") finish(true);
    if (event.key === "Escape") handlePickerEscape(event);
  });
  grid.addEventListener("keydown", (event) => {
    const offsets = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7
    };
    if (offsets[event.key]) {
      event.preventDefault();
      moveCalendarSelection(offsets[event.key]);
    }
    if (event.key === "Enter") finish(true);
  });
  calendarSection.addEventListener("pointerdown", (event) => {
    if (calendarGesturePreview) return;
    dismissMobileIndexedWheel();
    calendarGesture = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      offset: 0,
      dragging: false,
      moved: false
    };
  });
  calendarSection.addEventListener("pointermove", (event) => {
    if (!calendarGesture || calendarGesture.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - calendarGesture.startX;
    const deltaY = event.clientY - calendarGesture.startY;
    if (Math.hypot(deltaX, deltaY) >= mobileTapGestureThreshold) {
      calendarGesture.moved = true;
    }
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 8) {
      event.preventDefault();
      if (!calendarGesture.dragging) {
        calendarGesture.dragging = true;
        prepareCalendarGesturePreview();
        calendarSection.setPointerCapture?.(event.pointerId);
      }
      calendarGesture.offset = deltaX;
      updateCalendarGesturePreview(deltaX, false);
    }
  });
  const finishCalendarGesture = (event) => {
    if (!calendarGesture || calendarGesture.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - calendarGesture.startX;
    const deltaY = event.clientY - calendarGesture.startY;
    const wasDragging = calendarGesture.dragging;
    const wasScrollGesture = calendarGesture.moved ||
      Math.hypot(deltaX, deltaY) >= mobileTapGestureThreshold;
    calendarGesture = null;
    if (!wasDragging && !wasScrollGesture) {
      const day = document.elementFromPoint(event.clientX, event.clientY)?.closest?.(".date-time-calendar-day");
      if (day?.dataset.dateValue && selectCalendarDate(day.dataset.dateValue)) {
        suppressCalendarClickUntil = performance.now() + 400;
      }
      return;
    }
    if (!wasDragging) {
      suppressCalendarClickUntil = performance.now() + 400;
      return;
    }
    const changesMonth = Math.abs(deltaX) >= 32 && Math.abs(deltaX) > Math.abs(deltaY);
    const direction = changesMonth ? (deltaX < 0 ? 1 : -1) : 0;
    settleCalendarGesturePreview(direction);
    if (changesMonth) suppressCalendarClickUntil = performance.now() + 400;
    window.setTimeout(() => {
      if (!document.body.contains(picker)) return;
      if (direction) calendarViewDate = offsetCalendarMonth(calendarViewDate || getCalendarModeDate(), direction);
      clearCalendarGesturePreview();
      renderGrid();
    }, 220);
  };
  calendarSection.addEventListener("pointerup", finishCalendarGesture);
  calendarSection.addEventListener("pointercancel", () => {
    calendarGesture = null;
    updateCalendarGesturePreview(0, true);
    window.setTimeout(clearCalendarGesturePreview, 220);
  });
  startCalendarTapToggle.addEventListener("click", () => setCalendarTapTarget("start"));
  endCalendarTapToggle.addEventListener("click", () => setCalendarTapTarget("end"));
  startResetButton.addEventListener("click", () => resetDateTime("start"));
  endResetButton.addEventListener("click", () => resetDateTime("end"));
  timeEnabledToggle.addEventListener("change", () => {
    if (timeEnabledToggle.checked) markStartEdited();
    setTimeEnabled(timeEnabledToggle.checked);
    renderGrid();
  });
  timeEnabledToggle.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusPickerControl(yearInput);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusPickerControl(hourInput);
    }
  });
  endDateSegments.forEach((input, index) => {
    input.addEventListener("input", markEndDateEdited);
    input.addEventListener("change", () => {
      markEndDateEdited();
      renderGrid();
    });
    input.addEventListener("wheel", (event) => {
      event.preventDefault();
      stepDateSegment(input, event.deltaY < 0 ? 1 : -1);
      markEndDateEdited();
      renderGrid();
    }, { passive: false });
    input.addEventListener("keydown", (event) => {
      if (handleStringSpaceToggle(event, () => setEndEnabled(!endEnabledToggle.checked))) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        moveStringFocus(endDateSegments, index, event.key === "ArrowRight" ? 1 : -1);
      }
      if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault();
        stepDateSegment(input, event.key === "ArrowUp" ? 1 : -1);
        markEndDateEdited();
        renderGrid();
        focusPickerControl(input);
      }
      if (event.key === "Enter") finish(true);
      if (event.key === "Escape") handlePickerEscape(event);
    });
  });
  [endHourInput, endMinuteInput].forEach((input, index) => {
    input.addEventListener("input", markEndTimeEdited);
    input.addEventListener("wheel", (event) => {
      event.preventDefault();
      stepTimeSegment(input, event.deltaY < 0 ? 1 : -1);
      markEndTimeEdited();
    }, { passive: false });
    input.addEventListener("keydown", (event) => {
      if (handleStringSpaceToggle(event, () => setEndTimeEnabled(!endTimeEnabledToggle.checked))) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        moveStringFocus(endTimeSegments, index, event.key === "ArrowRight" ? 1 : -1);
      }
      if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault();
        stepTimeSegment(input, event.key === "ArrowUp" ? 1 : -1, 5);
        markEndTimeEdited();
        focusPickerControl(input);
      }
      if (event.key === "Enter") finish(true);
      if (event.key === "Escape") handlePickerEscape(event);
    });
  });
  endPeriodSwitch?.addEventListener("click", () => {
    endPeriod = stepTimePeriod(endPeriodSwitch, endPeriod);
    markEndTimeEdited();
  });
  endPeriodSwitch?.addEventListener("keydown", (event) => {
    if (handleStringSpaceToggle(event, () => setEndTimeEnabled(!endTimeEnabledToggle.checked))) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      moveStringFocus(endTimeSegments, endTimeSegments.indexOf(endPeriodSwitch), event.key === "ArrowRight" ? 1 : -1);
    }
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      endPeriod = stepTimePeriod(endPeriodSwitch, endPeriod);
      markEndTimeEdited();
      focusPickerControl(endPeriodSwitch);
    }
    if (event.key === "Enter") finish(true);
    if (event.key === "Escape") handlePickerEscape(event);
  });
  endEnabledToggle.addEventListener("change", () => {
    setEndAutoAdjust(false);
    setEndEnabled(endEnabledToggle.checked);
  });
  endEnabledToggle.addEventListener("keydown", (event) => {
    if (event.key === " ") {
      event.preventDefault();
      setEndAutoAdjust(false);
      setEndEnabled(!endEnabledToggle.checked);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusPickerControl(endDayInput);
    }
  });
  startEnabledToggle.addEventListener("change", () => setStartEnabled(startEnabledToggle.checked));
  startEnabledToggle.addEventListener("keydown", (event) => {
    if (event.key === " ") {
      event.preventDefault();
      setStartEnabled(!startEnabledToggle.checked);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusPickerControl(dayInput);
    }
  });
  endTimeEnabledToggle.addEventListener("change", () => {
    setEndAutoAdjust(false);
    if (endTimeEnabledToggle.checked) markEndEdited();
    setEndTimeEnabled(endTimeEnabledToggle.checked);
    renderGrid();
  });
  endTimeEnabledToggle.addEventListener("keydown", (event) => {
    if (event.key === " ") {
      event.preventDefault();
      const enabled = !endTimeEnabledToggle.checked;
      setEndAutoAdjust(false);
      if (enabled) markEndEdited();
      setEndTimeEnabled(enabled);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusPickerControl(endYearInput);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusPickerControl(endHourInput);
    }
  });
  const getSectionControl = (section) => ({
    date: dayInput,
    time: hourInput,
    "end-date": endDayInput,
    "end-time": endHourInput
  })[section];
  const revealTabCycledSection = (control) => {
    requestAnimationFrame(() => {
      if (!document.body.contains(picker) || !control?.isConnected) return;
      const taskItemForPicker = picker.closest(".task-item");
      if (taskItemForPicker) {
        scrollTaskMenuFrameIntoView(taskItemForPicker, picker);
      }
    });
  };
  picker.addEventListener("keydown", (event) => {
    if (["Tab", "Escape", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
      event.stopPropagation();
    }
    if (event.key === "Tab") {
      event.preventDefault();
      const currentSection = getFocusSection(event.target);
      const currentTargetIndex = sectionOrder.indexOf(currentSection);
      const direction = event.shiftKey ? -1 : 1;
      const nextSection = sectionOrder[(currentTargetIndex + direction + sectionOrder.length) % sectionOrder.length];
      const nextControl = getSectionControl(nextSection);
      focusPickerControl(nextControl, nextSection);
      revealTabCycledSection(nextControl);
    }
    if (event.key === "Enter" && event.target === timeEnabledToggle) finish(true);
    if (event.key === "Escape") handlePickerEscape(event);
  });
  picker.addEventListener("focusin", (event) => {
    const section = getFocusSection(event.target);
    const previousCalendarMode = picker.dataset.calendarMode;
    picker.dataset.focusSection = section;
    if (["date", "calendar"].includes(section)) picker.dataset.calendarMode = "start";
    if (["end-date", "end-time", "end-calendar"].includes(section)) picker.dataset.calendarMode = "end";
    if (previousCalendarMode !== picker.dataset.calendarMode) {
      calendarViewDate = null;
      renderGrid();
    }
  });

  const indexedWheelSelectors = [];
  const attachIndexedWheel = (input, values, getIndex, setIndex, options = {}) => {
    const isMobile = isMobileCategoryRail();
    if (isMobile) {
      input.readOnly = true;
      input.inputMode = "none";
    }
    input.classList.add("indexed-wheel-segment");
    if (isMobile) input.classList.add("mobile-iws-segment");
    input.addEventListener("selectstart", (event) => event.preventDefault());
    const selector = new IndexedWheelSelector(input, {
      values,
      getValues: options.getValues,
      getIndex,
      setIndex,
      onWrap: options.onWrap,
      onStart: options.onStart,
      onSettle: options.onSettle,
      loop: options.loop,
      openOnDrag: !isMobile,
      autoDismissAfterSettle: !isMobile,
      autoDismissDelay: isMobile ? 360 : 2000,
      wheelThreshold: isMobile ? 72 : 118,
      canManipulate: () => picker.dataset.taskMenuMode === "edit"
    });
    input.indexedWheelSelector = selector;
    input.addEventListener("focus", () => {
      if (IndexedWheelSelector.activeInstance && IndexedWheelSelector.activeInstance.element !== input) {
        IndexedWheelSelector.activeInstance.destroyOverlay();
      }
    });
    input.addEventListener("wheel", (event) => {
      if (!selector.isManipulationEnabled()) return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      selector.stepFromWheelEvent(event);
    }, { capture: true, passive: false });
    input.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      if (!selector.isManipulationEnabled()) return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      const direction = event.key === "ArrowUp"
        ? (isMobile ? -1 : 1)
        : (isMobile ? 1 : -1);
      selector.stepBy(direction, {
        duration: 128,
        dismissAfterSettle: true
      });
      focusPickerControl(input);
    }, true);
    indexedWheelSelectors.push(selector);
  };
  const twoDigitValues = (minimum, maximum) =>
    Array.from({ length: maximum - minimum + 1 }, (_, index) => toTwoDigits(minimum + index));
  const getDateSegmentParts = (daySegment, monthSegment, yearSegment) => ({
    day: Number(daySegment.value) || 1,
    month: parseMonthName(monthSegment.value),
    year: normalizeYear(yearSegment.value)
  });
  const getDayValuesForSegments = (daySegment, monthSegment, yearSegment) => {
    const parts = getDateSegmentParts(daySegment, monthSegment, yearSegment);
    return twoDigitValues(1, new Date(parts.year, parts.month, 0).getDate());
  };
  const setDateSegmentParts = (daySegment, monthSegment, yearSegment, parts) => {
    const year = normalizeYear(parts.year);
    const month = wrapValue(parts.month, 12, 1);
    const day = clampDay(year, month, Number(parts.day) || 1);
    yearSegment.value = toTwoDigits(year % 100);
    monthSegment.value = monthNames[month - 1];
    daySegment.value = toTwoDigits(day);
  };
  const shiftDateSegmentMonth = (daySegment, monthSegment, yearSegment, direction) => {
    const parts = getDateSegmentParts(daySegment, monthSegment, yearSegment);
    const nextMonth = parts.month + direction;
    const yearDirection = nextMonth > 12 ? 1 : nextMonth < 1 ? -1 : 0;
    setDateSegmentParts(daySegment, monthSegment, yearSegment, {
      year: parts.year + yearDirection,
      month: nextMonth,
      day: parts.day
    });
  };
  const shiftDateSegmentYear = (daySegment, monthSegment, yearSegment, direction) => {
    const parts = getDateSegmentParts(daySegment, monthSegment, yearSegment);
    setDateSegmentParts(daySegment, monthSegment, yearSegment, {
      ...parts,
      year: parts.year + direction
    });
  };
  const attachDateWheels = (segments, markEdited, options = {}) => {
    const [daySegment, monthSegment, yearSegment] = segments;
    attachIndexedWheel(
      daySegment,
      getDayValuesForSegments(daySegment, monthSegment, yearSegment),
      () => Math.max(0, (Number(daySegment.value) || 1) - 1),
      (index, value) => {
        daySegment.value = value;
        markEdited();
        renderGrid();
      },
      {
        getValues: () => getDayValuesForSegments(daySegment, monthSegment, yearSegment),
        onWrap: (direction) => shiftDateSegmentMonth(daySegment, monthSegment, yearSegment, direction),
        loop: true
      }
    );
    attachIndexedWheel(
      monthSegment,
      monthNames,
      () => Math.max(0, parseMonthName(monthSegment.value) - 1),
      (index, value) => {
        monthSegment.value = value;
        setDateSegmentParts(daySegment, monthSegment, yearSegment, getDateSegmentParts(daySegment, monthSegment, yearSegment));
        markEdited(!options.deferMonthRender);
        if (!options.deferMonthRender) renderGrid();
      },
      {
        onStart: options.onMonthStart,
        onSettle: options.onMonthSettle,
        onWrap: (direction) => shiftDateSegmentYear(daySegment, monthSegment, yearSegment, direction),
        loop: true
      }
    );
    const years = twoDigitValues(0, 99);
    attachIndexedWheel(
      yearSegment,
      years,
      () => wrapValue(Number(yearSegment.value) || 0, 99),
      (index, value) => {
        yearSegment.value = value;
        setDateSegmentParts(daySegment, monthSegment, yearSegment, getDateSegmentParts(daySegment, monthSegment, yearSegment));
        markEdited();
        renderGrid();
      },
      { loop: true }
    );
  };
  const attachTimeWheels = (segments, markEdited) => {
    const [hourSegment, minuteSegment] = segments;
    const minimumHour = Number(hourSegment.min) || 0;
    const maximumHour = Number(hourSegment.max) || 23;
    attachIndexedWheel(
      hourSegment,
      twoDigitValues(minimumHour, maximumHour),
      () => Math.max(0, (Number(hourSegment.value) || minimumHour) - minimumHour),
      (index, value) => {
        hourSegment.value = value;
        markEdited();
      },
      { loop: true }
    );
    attachIndexedWheel(
      minuteSegment,
      Array.from({ length: 12 }, (_, index) => toTwoDigits(index * 5)),
      () => Math.round(wrapMinute(Number(minuteSegment.value) || 0) / 5) % 12,
      (index, value) => {
        minuteSegment.value = value;
        markEdited();
      },
      { loop: true }
    );
  };

  attachDateWheels(dateSegments, markStartDateEdited);
  attachTimeWheels(timeSegments, markTimeEdited);
  attachDateWheels(endDateSegments, markEndDateEdited, {
    deferMonthRender: true,
    onMonthStart: () => setCalendarTapTarget("end", false, false),
    onMonthSettle: () => renderGrid()
  });
  attachTimeWheels(endTimeSegments, markEndTimeEdited);
  picker.indexedWheelSelectors = indexedWheelSelectors;

  syncSegmentsFromModel();
  syncEndSegmentsFromModel();
  setTimeEnabled(Boolean(originalTime));
  setEndTimeEnabled(Boolean(originalEndTime));
  renderGrid();
  updateSectionTargets();
  setTaskMenuWidgetMode(picker, options.staticMode ? "static" : "edit");
  if (inlineHost) {
    syncTaskMenuSwapLayoutBeforeReveal(taskItem);
    queueTaskMenuFrameReveal(taskItem, picker, { revealTarget: "task" });
  } else {
    positionDateTimePicker(picker, taskItem);
  }
  if (options.staticMode) {
    const tabFocus = picker.mobilePill || taskItem.querySelector(".task-menu-tabs .due-date-pill[data-pill-kind='datetime']");
    picker.dataset.focusSection = "";
    if (tabFocus && options.focus !== false) focusWithoutScrolling(tabFocus);
  } else if (!inlineHost) {
    const focusTarget = initialFocus === "time" ? hourInput : dayInput;
    focusPickerControl(focusTarget);
  } else if (!isMobileCategoryRail()) {
    const focusTarget = initialFocus === "time" ? hourInput : dayInput;
    focusPickerControl(focusTarget);
  } else {
    picker.dataset.focusSection = "";
    focusWithoutScrolling(picker.mobilePill);
  }
  setCalendarTapTarget("start", false);
  dateTimePickerAutosaveReady = true;
}

function closeDateTimePicker() {
  const closedTaskId = activeDateTimePicker?.dataset.taskId || "";
  const preserveWidget = shouldPreserveInlineTaskMenuWidget(closedTaskId, "datetime");
  if (activeDateTimePicker?.classList.contains("mobile-inline-date-time-picker")) {
  }
  if (!preserveWidget) {
    activeDateTimePicker?.indexedWheelSelectors?.forEach((selector) => selector.destroy());
  }
  if (activeDateTimePicker?.mobilePill && activeDateTimePicker?.taskModel) {
    const task = activeDateTimePicker.taskModel;
    renderDateTimePillContentForAnchor(
      activeDateTimePicker.mobilePill,
      task.dueDate,
      task.dueTime,
      task.endDate,
      task.endTime
    );
  }
  activeDateTimePicker?.mobilePillGroup?.classList.remove("task-menu-header-editing");
  if (preserveWidget) {
    activeDateTimePicker?.mobilePillGroup?.classList.add("task-menu-header-datetime", "task-menu-header-front");
    activeDateTimePicker?.mobilePill?.classList.add("datetime-pill-active");
    activeDateTimePicker?.mobilePill?.setAttribute("aria-expanded", "true");
  } else {
    activeDateTimePicker?.mobilePillGroup?.classList.remove("task-menu-header-datetime", "task-menu-header-front");
    activeDateTimePicker?.mobilePill?.classList.remove("datetime-pill-active");
    activeDateTimePicker?.mobilePill?.removeAttribute("aria-expanded");
    activeDateTimePicker?.remove();
  }
  activeDateTimePicker = null;
}

function positionDateTimePicker(picker, anchor) {
  const anchorRect = anchor.getBoundingClientRect();
  const pickerRect = picker.getBoundingClientRect();
  const left = Math.max(8, Math.min(window.innerWidth - pickerRect.width - 8, anchorRect.left));
  const preferredTop = anchorRect.bottom + 8;
  const top = preferredTop + pickerRect.height <= window.innerHeight - 8
    ? preferredTop
    : Math.max(8, anchorRect.top - pickerRect.height - 8);
  picker.style.left = `${left}px`;
  picker.style.top = `${top}px`;
}

function formatTimeValueFromDate(date) {
  return `${toTwoDigits(date.getHours())}:${toTwoDigits(date.getMinutes())}`;
}

function getNextWholeHourTimeValue() {
  const nextHour = new Date();
  nextHour.setHours(nextHour.getHours() + 1, 0, 0, 0);
  return formatTimeValueFromDate(nextHour);
}

function offsetDateTimeParts(dateParts, timeParts, hours) {
  const date = new Date(
    dateParts.year,
    dateParts.month - 1,
    dateParts.day,
    timeParts.hour,
    timeParts.minute
  );
  date.setHours(date.getHours() + hours);
  return {
    date: formatDateValueFromDate(date),
    time: formatTimeValueFromDate(date)
  };
}

function createNestDateTimeMemoryKey(categoryId, parentTaskId = "") {
  return `${categoryId || ""}::${parentTaskId || ""}`;
}

function normalizeNestDateTimeMemory(memory, categories = appState.categories) {
  if (!memory || typeof memory !== "object" || Array.isArray(memory)) return {};
  const categoryMap = new Map((categories || []).map((category) => [category.id, category]));
  return Object.fromEntries(
    Object.entries(memory)
      .map(([key, value]) => {
        const [categoryId = "", parentTaskId = ""] = key.split("::");
        const category = categoryMap.get(categoryId);
        if (!category || (parentTaskId && !findTask(category.tasks || [], parentTaskId))) return null;
        const startDate = isDateValue(value?.startDate) ? value.startDate : "";
        const startTime = isTimeValue(value?.startTime) ? value.startTime : "";
        const endDate = isDateValue(value?.endDate) ? value.endDate : "";
        const endTime = isTimeValue(value?.endTime) ? value.endTime : "";
        if (!startDate && !endDate) return null;
        return [createNestDateTimeMemoryKey(categoryId, parentTaskId), { startDate, startTime, endDate, endTime }];
      })
      .filter(Boolean)
  );
}

function getNestDateTimeDefault(categoryId, parentTaskId = "") {
  appState.nestDateTimeMemory = normalizeNestDateTimeMemory(appState.nestDateTimeMemory, appState.categories);
  const memory = appState.nestDateTimeMemory[createNestDateTimeMemoryKey(categoryId, parentTaskId)] || {};
  const date = memory.endDate || memory.startDate || getTodayDateValue();
  const time = memory.endTime || memory.startTime || getNextWholeHourTimeValue();
  return { date, time };
}

function rememberNestDateTimeDefault(categoryId, parentTaskId = "", values = {}) {
  const startDate = isDateValue(values.startDate) ? values.startDate : "";
  const startTime = isTimeValue(values.startTime) ? values.startTime : "";
  const endDate = isDateValue(values.endDate) ? values.endDate : "";
  const endTime = isTimeValue(values.endTime) ? values.endTime : "";
  if (!startDate && !endDate) return;
  appState.nestDateTimeMemory = normalizeNestDateTimeMemory(appState.nestDateTimeMemory, appState.categories);
  appState.nestDateTimeMemory[createNestDateTimeMemoryKey(categoryId, parentTaskId)] = {
    startDate,
    startTime,
    endDate,
    endTime
  };
  saveViewState();
}

function startLegacyDueTimeEdit(taskItem) {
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
    touchTask(task);
    saveState();
  };

  const finish = (shouldSave) => {
    if (!document.body.contains(editor)) return;

    if (shouldSave) {
      saveTime();
    } else {
      task.dueTime = originalTime;
      touchTask(task);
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

function startLegacyDueDateEdit(taskItem) {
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
    touchTask(task);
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
      touchTask(task);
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

function stepTimeSegment(input, direction, minuteIncrement = 5) {
  const increment = input.dataset.part === "hour" ? 1 : minuteIncrement;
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

class IndexedWheelSelector {
  constructor(element, options) {
    this.element = element;
    this.values = options.values || [];
    this.getValues = options.getValues;
    this.getIndex = options.getIndex;
    this.setIndex = options.setIndex;
    this.onWrap = options.onWrap;
    this.onStart = options.onStart;
    this.onSettle = options.onSettle;
    this.onTap = options.onTap;
    this.onDragEnd = options.onDragEnd;
    this.renderValue = options.renderValue;
    this.canManipulate = options.canManipulate;
    this.loop = Boolean(options.loop);
    this.boundedDisplay = Boolean(options.boundedDisplay);
    this.openOnDrag = Boolean(options.openOnDrag);
    this.syncItemHeightToElement = Boolean(options.syncItemHeightToElement);
    this.slideWholeSelector = Boolean(options.slideWholeSelector);
    this.dismissAfterPointerSettle = Boolean(options.dismissAfterPointerSettle);
    this.mobileTapPins = options.mobileTapPins !== false;
    this.openThreshold = options.openThreshold || 6;
    this.autoDismissAfterSettle = Boolean(options.autoDismissAfterSettle);
    this.autoDismissDelay = options.autoDismissDelay ?? 360;
    this.wheelThreshold = options.wheelThreshold || 72;
    this.wheelCarry = 0;
    this.dismissTimer = null;
    this.itemHeight = options.itemHeight || 32;
    this.maxVelocity = options.maxVelocity || 0.04;
    this.inertiaDecayMs = options.inertiaDecayMs || 150;
    this.position = 0;
    this.selectedIndex = -1;
    this.pointerId = null;
    this.pointerStartY = 0;
    this.pointerMoved = false;
    this.closeOnTap = false;
    this.pinnedOpen = false;
    this.dismissAfterSettle = true;
    this.lastClientY = 0;
    this.lastMoveAt = 0;
    this.velocity = 0;
    this.animationFrame = null;
    this.overlay = null;
    this.overlayBaseAnchorY = 0;
    this.items = [];
    this.handlePointerDown = this.handlePointerDown.bind(this);
    this.handlePointerMove = this.handlePointerMove.bind(this);
    this.handlePointerUp = this.handlePointerUp.bind(this);
    this.handleBlur = this.handleBlur.bind(this);
    element.addEventListener("pointerdown", this.handlePointerDown);
    element.addEventListener("blur", this.handleBlur);
    element.classList.add("indexed-wheel-trigger");
  }

  handlePointerDown(event) {
    if (event.button !== 0 && event.pointerType !== "touch") return;
    if (!this.values.length) return;
    if (!this.isManipulationEnabled(event)) return;
    if (IndexedWheelSelector.activeInstance?.pinnedOpen && IndexedWheelSelector.activeInstance !== this) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    this.stopAnimation();
    this.element.focus?.({ preventScroll: true });
    this.position = this.clampPosition(this.getIndex());
    this.selectedIndex = Math.round(this.position);
    this.pointerId = event.pointerId;
    this.pointerType = event.pointerType;
    this.pointerStartY = event.clientY;
    this.pointerMoved = false;
    this.closeOnTap = Boolean(this.pinnedOpen && event.currentTarget === this.overlay);
    this.lastClientY = event.clientY;
    this.lastMoveAt = performance.now();
    this.velocity = 0;
    this.element.setPointerCapture?.(event.pointerId);
    if (!this.openOnDrag) this.openForPointer(event);
    document.addEventListener("pointermove", this.handlePointerMove, { passive: false });
    document.addEventListener("pointerup", this.handlePointerUp, { once: true });
    document.addEventListener("pointercancel", this.handlePointerUp, { once: true });
  }

  isManipulationEnabled(event = null) {
    return this.canManipulate ? this.canManipulate(event, this) !== false : true;
  }

  handlePointerMove(event) {
    if (this.pointerId === null || (event.pointerId !== this.pointerId && document.pointerLockElement !== this.element)) return;
    event.preventDefault();
    if (this.openOnDrag && !this.overlay) {
      const dragDistance = Math.abs(event.clientY - this.pointerStartY);
      if (dragDistance < this.openThreshold) return;
      this.pointerMoved = true;
      this.lastClientY = this.pointerStartY;
      this.lastMoveAt = performance.now();
      this.openForPointer(event, { pointerLock: false });
    }
    const now = performance.now();
    const elapsed = Math.max(8, now - this.lastMoveAt);
    const deltaY = document.pointerLockElement === this.element
      ? event.movementY
      : event.clientY - this.lastClientY;
    const positionDelta = -deltaY / this.itemHeight;
    if (Math.abs(event.clientY - this.pointerStartY) > 5 || document.pointerLockElement === this.element) {
      this.pointerMoved = true;
    }
    this.position = this.clampPosition(this.position + positionDelta);
    const instantVelocity = positionDelta / elapsed;
    this.velocity = (this.velocity * 0.42) + (instantVelocity * 0.58);
    this.velocity = Math.max(-this.maxVelocity, Math.min(this.maxVelocity, this.velocity));
    this.lastClientY = event.clientY;
    this.lastMoveAt = now;
    this.commitNearest();
    this.render();
  }

  handlePointerUp() {
    if (this.pointerId === null) return;
    this.pointerId = null;
    document.removeEventListener("pointermove", this.handlePointerMove);
    document.body.classList.remove("indexed-wheel-mouse-active");
    if (document.pointerLockElement === this.element) document.exitPointerLock?.();
    if (this.openOnDrag && !this.overlay) {
      if (this.onTap) this.onTap();
      return;
    }
    if (isMobileCategoryRail() && this.mobileTapPins && !this.pointerMoved) {
      if (this.closeOnTap) {
        this.destroyOverlay();
        this.restoreFocusAfterMobileDismiss();
        return;
      }
      this.pinnedOpen = true;
      this.dismissAfterSettle = false;
      this.settle();
      return;
    }
    if (!this.pointerMoved && this.onTap) {
      this.destroyOverlay();
      this.onTap();
      return;
    }
    if (this.pointerMoved) this.onDragEnd?.();
    const releasePause = performance.now() - this.lastMoveAt;
    if (releasePause > 45) {
      this.velocity *= Math.max(0, 1 - ((releasePause - 45) / 95));
    }
    this.dismissAfterSettle = !this.pinnedOpen;
    if (this.pointerMoved && this.dismissAfterPointerSettle) {
      this.autoDismissAfterSettle = true;
      this.autoDismissDelay = 0;
      this.dismissAfterSettle = true;
    }
    this.startInertia();
  }

  stepBy(direction, options = {}) {
    this.refreshValues();
    if (!direction || !this.values.length) return false;
    this.stopAnimation();
    clearTimeout(this.dismissTimer);
    const current = this.overlay ? this.position : this.clampPosition(this.getIndex());
    const target = this.clampPosition(current + direction);
    if (!this.loop && Math.round(target) === Math.round(current)) {
      this.position = target;
      this.selectedIndex = Math.round(target);
      this.show();
      this.render();
      this.scheduleAutoDismiss();
      return false;
    }
    this.position = current;
    this.selectedIndex = Math.round(current);
    this.show();
    this.onStart?.();
    this.animateTo(target, {
      duration: options.duration || 76,
      autoDismissAfterSettle: Boolean(options.autoDismissAfterSettle),
      autoDismissDelay: options.autoDismissDelay,
      dismissAfterSettle: options.dismissAfterSettle !== false
    });
    return true;
  }

  previewIndex(targetIndex, options = {}) {
    this.refreshValues();
    if (!this.values.length) return false;
    this.stopAnimation();
    clearTimeout(this.dismissTimer);
    const fromIndex = Number.isFinite(options.fromIndex)
      ? this.clampPosition(options.fromIndex)
      : this.clampPosition(this.getIndex());
    const target = this.clampPosition(targetIndex);
    this.position = fromIndex;
    this.selectedIndex = Math.round(fromIndex);
    this.show();
    this.animateTo(target, {
      duration: options.duration || 120,
      previewOnly: true,
      autoDismissAfterSettle: Boolean(options.autoDismissAfterSettle),
      autoDismissDelay: options.autoDismissDelay,
      dismissAfterSettle: options.dismissAfterSettle !== false
    });
    return true;
  }

  stepFromWheelEvent(event, options = {}) {
    this.refreshValues();
    const deltaScale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 96 : 1;
    this.wheelCarry += event.deltaY * deltaScale;
    const threshold = options.threshold || this.wheelThreshold;
    const steps = Math.trunc(this.wheelCarry / threshold);
    if (steps === 0) return false;
    this.wheelCarry -= steps * threshold;
    return this.stepBy(steps < 0 ? 1 : -1, {
      duration: 148,
      dismissAfterSettle: true
    });
  }

  openForPointer(event, options = {}) {
    this.show();
    this.onStart?.();
    const shouldLockPointer = options.pointerLock !== false && event.pointerType === "mouse";
    document.body.classList.toggle("indexed-wheel-mouse-active", shouldLockPointer);
    if (shouldLockPointer) {
      this.element.requestPointerLock?.();
    }
  }

  clampPosition(position) {
    if (this.loop) return Number(position) || 0;
    return Math.max(0, Math.min(this.values.length - 1, Number(position) || 0));
  }

  commitNearest() {
    this.refreshValues();
    const rawIndex = Math.round(this.position);
    if (rawIndex === this.selectedIndex) return false;
    this.selectedIndex = rawIndex;
    let wrappedDirection = 0;
    if (this.loop && this.values.length) {
      if (rawIndex > this.values.length - 1) wrappedDirection = 1;
      if (rawIndex < 0) wrappedDirection = -1;
      if (wrappedDirection) {
        this.onWrap?.(wrappedDirection);
        this.refreshValues();
      }
    }
    const nextIndex = wrappedDirection > 0
      ? 0
      : wrappedDirection < 0
        ? this.values.length - 1
        : this.loop
      ? ((rawIndex % this.values.length) + this.values.length) % this.values.length
      : rawIndex;
    if (wrappedDirection) {
      this.position = nextIndex;
      this.selectedIndex = nextIndex;
    }
    this.setIndex(nextIndex, this.values[nextIndex]);
    return Boolean(wrappedDirection);
  }

  show() {
    this.refreshValues();
    if (IndexedWheelSelector.activeInstance && IndexedWheelSelector.activeInstance !== this) {
      IndexedWheelSelector.activeInstance.destroyOverlay();
    }
    IndexedWheelSelector.activeInstance = this;
    if (!this.overlay) {
      this.overlay = document.createElement("div");
      this.overlay.className = "indexed-wheel-selector";
      this.overlay.classList.toggle("bounded-wheel-selector", this.boundedDisplay);
      this.overlay.classList.toggle("finite-wheel-selector", !this.loop);
      this.overlay.classList.toggle("new-task-enter-wheel-selector", this.element.dataset.enterMode !== undefined);
      this.overlay.setAttribute("aria-hidden", "true");
      this.rebuildItems();
      document.body.append(this.overlay);
      this.overlay.addEventListener("pointerdown", this.handlePointerDown);
    }
    const rect = this.element.getBoundingClientRect();
    const sectionRect = this.element.closest(".date-time-picker-section")?.getBoundingClientRect() || rect;
    if (this.syncItemHeightToElement) {
      this.itemHeight = Math.max(1, sectionRect.height);
    }
    this.overlayBaseAnchorY = sectionRect.top + sectionRect.height / 2;
    this.overlay.style.setProperty("--iws-anchor-x", `${rect.left + rect.width / 2}px`);
    this.updateOverlayAnchor();
    const registerHeight = this.syncItemHeightToElement ? sectionRect.height : sectionRect.height - 2;
    this.overlay.style.setProperty("--iws-register-height", `${Math.max(0, registerHeight)}px`);
    const maximumTextLength = Math.max(...this.values.map((value) => String(value).length), 1);
    const width = this.slideWholeSelector ? rect.width : Math.max(rect.width + 4, maximumTextLength * 9 + 14);
    this.overlay.style.setProperty("--iws-width", `${width}px`);
    this.overlay.classList.toggle("trigger-focused", document.activeElement === this.element);
    if (this.element.dataset.enterMode !== undefined) {
      const shapeSource = this.element.closest(".task-input-wrap, .subtask-form") || this.element;
      const shapeStyle = getComputedStyle(shapeSource);
      const parseRadius = (value) => Number.parseFloat(String(value).split(" ")[0]) || 0;
      const topLeftRadius = Math.min(parseRadius(shapeStyle.borderTopLeftRadius), sectionRect.height / 2);
      const bottomLeftRadius = Math.min(parseRadius(shapeStyle.borderBottomLeftRadius), sectionRect.height / 2);
      this.overlay.style.setProperty("--iws-enter-top-left-radius", `${topLeftRadius}px`);
      this.overlay.style.setProperty("--iws-enter-bottom-left-radius", `${bottomLeftRadius}px`);
    }
    this.overlay.classList.add("active");
    if (isMobileCategoryRail()) this.element.closest(".date-time-picker")?.classList.add("mobile-iws-active");
    this.render();
  }

  refreshValues() {
    if (!this.getValues) return;
    const nextValues = this.getValues() || [];
    const changed = nextValues.length !== this.values.length
      || nextValues.some((value, index) => value !== this.values[index]);
    if (!changed) return;
    this.values = nextValues;
    if (this.overlay) this.rebuildItems();
  }

  rebuildItems() {
    if (!this.overlay) return;
    this.overlay.replaceChildren();
    this.items = this.values.map((value, index) => {
      const item = document.createElement("span");
      item.className = "indexed-wheel-item";
      const renderedValue = this.renderValue?.(value, index);
      if (renderedValue instanceof Node) item.append(renderedValue);
      else if (typeof renderedValue === "string") item.innerHTML = renderedValue;
      else item.textContent = value;
      this.overlay.append(item);
      return item;
    });
  }

  render() {
    if (!this.overlay) return;
    this.updateOverlayAnchor();
    const fadeDistance = 86;
    const roundedPosition = Math.round(this.clampPosition(this.position));
    this.overlay.classList.toggle("finite-at-start", !this.loop && roundedPosition <= 0);
    this.overlay.classList.toggle("finite-at-end", !this.loop && roundedPosition >= this.values.length - 1);
    this.items.forEach((item, index) => {
      let indexOffset = index - this.position;
      if (this.loop) {
        const cycle = this.values.length;
        indexOffset -= Math.round(indexOffset / cycle) * cycle;
      }
      if (this.slideWholeSelector) {
        indexOffset = index - ((this.values.length - 1) / 2);
      }
      const offset = indexOffset * this.itemHeight;
      const opacity = this.slideWholeSelector ? 1 : Math.max(0, 1 - Math.abs(offset) / fadeDistance);
      const scale = 0.86 + (opacity * 0.14);
      item.style.transform = `translate(-50%, calc(-50% + ${offset}px)) scale(${scale})`;
      item.style.opacity = String(opacity);
    });
  }

  updateOverlayAnchor() {
    if (!this.overlay) return;
    const middleIndex = (this.values.length - 1) / 2;
    const yOffset = this.slideWholeSelector ? (middleIndex - this.position) * this.itemHeight : 0;
    this.overlay.style.setProperty("--iws-anchor-y", `${this.overlayBaseAnchorY + yOffset}px`);
  }

  startInertia() {
    const startedAt = performance.now();
    let previousAt = startedAt;
    const initialVelocity = this.velocity;
    const tick = (now) => {
      const elapsed = now - previousAt;
      previousAt = now;
      const decay = Math.exp(-(now - startedAt) / this.inertiaDecayMs);
      const velocity = initialVelocity * decay;
      this.position = this.clampPosition(this.position + velocity * elapsed);
      this.commitNearest();
      this.render();
      if (decay > 0.09 && Math.abs(velocity) > 0.00045) {
        this.animationFrame = requestAnimationFrame(tick);
        return;
      }
      this.settle();
    };
    this.animationFrame = requestAnimationFrame(tick);
  }

  animateTo(target, options = {}) {
    const start = this.position;
    const startedAt = performance.now();
    const duration = options.duration || 90;
    const previewOnly = Boolean(options.previewOnly);
    const previousAutoDismissAfterSettle = this.autoDismissAfterSettle;
    const previousAutoDismissDelay = this.autoDismissDelay;
    if (options.autoDismissAfterSettle !== undefined) {
      this.autoDismissAfterSettle = Boolean(options.autoDismissAfterSettle);
    }
    if (options.autoDismissDelay !== undefined) {
      this.autoDismissDelay = options.autoDismissDelay;
    }
    this.dismissAfterSettle = options.dismissAfterSettle !== false;
    const tick = (now) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.position = start + ((target - start) * eased);
      const wrapped = previewOnly ? false : this.commitNearest();
      this.render();
      if (wrapped) {
        this.animationFrame = null;
        this.onSettle?.();
        this.scheduleAutoDismiss();
        return;
      }
      if (progress < 1) {
        this.animationFrame = requestAnimationFrame(tick);
        return;
      }
      this.position = target;
      if (previewOnly) {
        this.selectedIndex = Math.round(this.clampPosition(target));
      } else {
        this.commitNearest();
      }
      this.render();
      this.animationFrame = null;
      this.onSettle?.();
      this.scheduleAutoDismiss();
      if (options.autoDismissAfterSettle !== undefined) {
        window.setTimeout(() => {
          this.autoDismissAfterSettle = previousAutoDismissAfterSettle;
          this.autoDismissDelay = previousAutoDismissDelay;
        }, this.autoDismissDelay + 20);
      }
    };
    this.animationFrame = requestAnimationFrame(tick);
  }

  settle() {
    const start = this.position;
    const target = Math.round(start);
    const startedAt = performance.now();
    const duration = 90;
    const tick = (now) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.position = start + ((target - start) * eased);
      const wrapped = this.commitNearest();
      this.render();
      if (wrapped) {
        this.animationFrame = null;
        this.onSettle?.();
        if (isMobileCategoryRail() && this.dismissAfterSettle) {
          this.destroyOverlay();
          this.restoreFocusAfterMobileDismiss();
        } else {
          this.scheduleAutoDismiss();
        }
        return;
      }
      if (progress < 1) {
        this.animationFrame = requestAnimationFrame(tick);
        return;
      }
      this.position = target;
      this.commitNearest();
      this.render();
      this.animationFrame = null;
      this.onSettle?.();
      if (isMobileCategoryRail() && this.dismissAfterSettle) {
        this.destroyOverlay();
        this.restoreFocusAfterMobileDismiss();
      } else {
        this.scheduleAutoDismiss();
      }
    };
    this.animationFrame = requestAnimationFrame(tick);
  }

  scheduleAutoDismiss() {
    clearTimeout(this.dismissTimer);
    if (!this.autoDismissAfterSettle || !this.dismissAfterSettle || this.pinnedOpen) return;
    this.dismissTimer = window.setTimeout(() => {
      this.destroyOverlay();
    }, this.autoDismissDelay);
  }

  handleBlur() {
    window.setTimeout(() => {
      if (document.activeElement !== this.element) this.destroyOverlay();
    }, 0);
  }

  restoreFocusAfterMobileDismiss() {
    if (this.element.dataset.enterMode !== undefined && focusNewTaskTextboxForEnterControl(this.element)) {
      return;
    }
    this.element.blur();
    const picker = this.element.closest(".date-time-picker");
    if (picker) picker.dataset.focusSection = "";
  }

  stopAnimation() {
    if (this.animationFrame !== null) {
      cancelAnimationFrame(this.animationFrame);
      clearTimeout(this.animationFrame);
      this.animationFrame = null;
    }
  }

  destroyOverlay() {
    clearTimeout(this.dismissTimer);
    this.pinnedOpen = false;
    this.element.closest(".date-time-picker")?.classList.remove("mobile-iws-active");
    this.overlay?.removeEventListener("pointerdown", this.handlePointerDown);
    this.overlay?.remove();
    this.overlay = null;
    this.items = [];
    this.animationFrame = null;
    if (IndexedWheelSelector.activeInstance === this) {
      IndexedWheelSelector.activeInstance = null;
    }
  }

  destroy() {
    this.stopAnimation();
    this.element.removeEventListener("pointerdown", this.handlePointerDown);
    this.element.removeEventListener("blur", this.handleBlur);
    this.element.classList.remove("indexed-wheel-trigger");
    document.removeEventListener("pointermove", this.handlePointerMove);
    document.removeEventListener("pointerup", this.handlePointerUp);
    document.removeEventListener("pointercancel", this.handlePointerUp);
    document.body.classList.remove("indexed-wheel-mouse-active");
    this.destroyOverlay();
  }
}

newTaskEnterWheelReady = true;
refreshNewTaskEnterControls();
categorySortingWheelReady = true;
renderCategorySortingPanel();
taskCardStateWheelReady = true;
attachTaskCardStateWheels();
window.addEventListener("resize", () => {
  const openPanel = categoryTitlePilltabs?.querySelector("[data-category-pilltab-panel]:not([hidden])");
  if (openPanel) alignCategoryPilltabPanel(openPanel);
});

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
  input.maxLength = part === "month" ? 3 : length;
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
  const originalRect = target.getBoundingClientRect();
  const editor = document.createElement(options.multiline ? "textarea" : "input");
  editor.className = `inline-editor${options.autosize ? " autosize" : ""}`;
  if (editor instanceof HTMLInputElement) {
    editor.type = "text";
  }
  disableMobileAutofill(editor);
  editor.spellcheck = false;
  editor.value = currentValue;
  if (Number.isFinite(options.maxLength)) {
    editor.maxLength = options.maxLength;
  }
  if (editor instanceof HTMLTextAreaElement) {
    editor.rows = 1;
  }
  if (options.autosize) {
    const hostWidth = Number.isFinite(options.editorHostWidth)
      ? options.editorHostWidth
      : originalRect.width;
    editor.dataset.autosizeBuffer = String(options.autosizeBuffer ?? 8);
    editor.dataset.emptyText = options.emptyText || "";
    target.style.setProperty("--editor-host-width", `${hostWidth}px`);
    target.style.setProperty("--editor-host-min-height", `${Math.max(0, originalRect.height)}px`);
  }

  target.replaceChildren(editor);
  if (options.autosize) {
    updateInlineEditorWidth(editor);
    editor.addEventListener("input", () => updateInlineEditorWidth(editor));
  }
  if (editor instanceof HTMLTextAreaElement && options.autosize) {
    editor.addEventListener(
      "wheel",
      (event) => {
        if (editor.scrollHeight <= editor.clientHeight + 1) {
          event.preventDefault();
          editor.scrollTop = 0;
        }
      },
      { passive: false }
    );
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
    target.style.removeProperty("--editor-host-width");
    target.style.removeProperty("--editor-host-min-height");
    target.style.removeProperty("--editor-text-width");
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
        activeElement?.closest?.(".due-picker-editor, [data-edit-mode-feature]");

      const notifyFinished = () => options.onFinish?.({
        reason: optionsForFinish.reason || "",
        saved: Boolean(shouldKeepValue),
        value: shouldKeepValue ? value : currentValue
      });

      if (generation === inlineEditGeneration && !focusMovedToEditor) {
        render();
        notifyFinished();
        return;
      }

      restoreTargetText(shouldKeepValue ? value : currentValue);
      notifyFinished();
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
      finish(true, { reason: "enter" });
    }

    if (event.key === "Escape") {
      event.preventDefault();
      finish(false, { reason: "escape" });
    }
  });

  editor.addEventListener("blur", () => {
    if (options.holdFocusWhenDebugging && isTitleFocusHoldActive()) return;
    finish(true, { deferRender: true, reason: "blur" });
  });
}

function startTaskTitleEdit(target, currentValue, onSave, options = {}) {
  if (!target || target.classList.contains("title-editing")) return;

  inlineEditGeneration += 1;
  const generation = inlineEditGeneration;
  let finished = false;
  const originalText = currentValue || "";
  const layoutTaskId = target.closest(".task-item")?.dataset.id || "";
  if (layoutTaskId) recordSubjectLayoutDebugFrame("subject-edit-before", layoutTaskId);

  target.textContent = originalText;
  configureContentEditingSurface(target, {
    multiline: false,
    kind: "subject",
    ariaLabel: "Edit task subject"
  });
  target.classList.add("title-editing");
  target.classList.toggle("empty", false);

  let saveButton = null;
  if (isMobileCategoryRail() && target.classList.contains("task-title")) {
    saveButton = document.createElement("button");
    saveButton.className = "task-title-edit-save";
    saveButton.type = "button";
    saveButton.setAttribute("aria-label", "Save task subject");
    saveButton.innerHTML = iconSvg("check");
    target.after(saveButton);
  }
  if (layoutTaskId) recordSubjectLayoutDebugFrame("subject-edit-dom-installed", layoutTaskId);

  const finish = (shouldSave, finishOptions = {}) => {
    if (finished) return;
    if (layoutTaskId) recordSubjectLayoutDebugFrame(`subject-edit-finish-${finishOptions.reason || "unspecified"}`, layoutTaskId);
    finished = true;

    const value = target.textContent.trim();
    const shouldKeepValue = shouldSave && (value || options.allowEmpty);
    if (shouldKeepValue) {
      onSave(value);
    }
    flushCloudSave();

    const completeRender = () => {
      if (layoutTaskId) recordSubjectLayoutDebugFrame("subject-edit-before-restore", layoutTaskId);
      saveButton?.remove();
      const activeElement = document.activeElement;
      const focusMovedToEditor =
        activeElement?.matches?.("input, textarea, select, [contenteditable='true'], [contenteditable='plaintext-only']") ||
        activeElement?.closest?.(".due-picker-editor, [data-edit-mode-feature]");

      const notifyFinished = () => options.onFinish?.({
        reason: finishOptions.reason || "",
        saved: Boolean(shouldKeepValue),
        value: shouldKeepValue ? value : originalText
      });

      if (generation === inlineEditGeneration && !focusMovedToEditor) {
        render();
        requestAnimationFrame(() => recordSubjectLayoutDebugFrame("subject-edit-after-render", layoutTaskId));
        notifyFinished();
        return;
      }

      restoreTaskTitleText(target, shouldKeepValue ? value : originalText, options);
      requestAnimationFrame(() => recordSubjectLayoutDebugFrame("subject-edit-after-restore", layoutTaskId));
      notifyFinished();
    };

    if (finishOptions.deferRender) {
      window.setTimeout(completeRender, 0);
      return;
    }
    completeRender();
  };

  saveButton?.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    event.stopPropagation();
  });

  saveButton?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    finish(true, { reason: "button" });
  });

  target.addEventListener("keydown", function handleKeydown(event) {
    if (event.defaultPrevented || event.inlineCommandPaletteHandled) return;
    if (event.key === "Enter") {
      event.preventDefault();
      finish(true, { reason: "enter" });
    }

    if (event.key === "Escape") {
      event.preventDefault();
      finish(false, { reason: "escape" });
    }
  });

  target.addEventListener("beforeinput", (event) => {
    if (event.inputType === "insertParagraph" || event.inputType === "insertLineBreak") {
      event.preventDefault();
      finish(true);
    }
  });

  target.addEventListener("paste", (event) => {
    event.preventDefault();
    const text = event.clipboardData?.getData("text/plain") || "";
    document.execCommand("insertText", false, text.replace(/\s+/g, " "));
  });

  const handleTitleBlur = () => {
    if (options.holdFocusWhenDebugging && isTitleFocusHoldActive()) return;
    if (activeTaskContextMenu?.insertionField === target) {
      window.setTimeout(() => target.addEventListener("blur", handleTitleBlur, { once: true }), 0);
      return;
    }
    if (activeContentLinkEditor?.field === target) {
      window.setTimeout(() => target.addEventListener("blur", handleTitleBlur, { once: true }), 0);
      return;
    }
    finish(true, { deferRender: true, reason: "blur" });
  };
  target.addEventListener("blur", handleTitleBlur, { once: true });

  focusWithoutScrolling(target);
  if (Number.isFinite(options.caretClientX)) {
    setContentEditableCaretFromPoint(target, options.caretClientX, options.caretClientY);
  } else {
    selectContentEditableText(target);
  }
  if (layoutTaskId) {
    recordSubjectLayoutDebugFrame("subject-edit-focused", layoutTaskId);
    requestAnimationFrame(() => recordSubjectLayoutDebugFrame("subject-edit-layout-settled", layoutTaskId));
  }
}

function restoreTaskTitleText(target, value, options = {}) {
  target.removeAttribute("contenteditable");
  target.removeAttribute("role");
  target.removeAttribute("aria-label");
  target.removeAttribute("aria-multiline");
  delete target.dataset.editContentEditable;
  delete target.dataset.contentEditingSurface;
  delete target.dataset.contentKind;
  target.classList.remove("title-editing");
  target.textContent = "";
  if (value) appendFormattedInline(target, value);
  else target.textContent = options.emptyText || "";
  target.classList.toggle("empty", Boolean(options.emptyText && !value));
}

function selectContentEditableText(element) {
  const range = document.createRange();
  range.selectNodeContents(element);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

function setContentEditableCaretFromPoint(element, clientX, clientY = null) {
  const rect = element.getBoundingClientRect();
  const caretClientY = Number.isFinite(clientY) ? clientY : rect.top + rect.height / 2;
  let range =
    document.caretRangeFromPoint?.(clientX, caretClientY) ||
    (() => {
      const position = document.caretPositionFromPoint?.(clientX, caretClientY);
      if (!position) return null;
      const nextRange = document.createRange();
      nextRange.setStart(position.offsetNode, position.offset);
      return nextRange;
    })();

  if (!range || !element.contains(range.startContainer)) {
    const textNode = [...element.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
    if (!textNode) {
      selectContentEditableText(element);
      return;
    }
    let nearestOffset = textNode.textContent?.length || 0;
    let nearestDistance = Number.POSITIVE_INFINITY;
    const textLength = textNode.textContent?.length || 0;
    for (let offset = 0; offset <= textLength; offset += 1) {
      const probe = document.createRange();
      if (offset < textLength) {
        probe.setStart(textNode, offset);
        probe.setEnd(textNode, offset + 1);
      } else {
        probe.setStart(textNode, Math.max(0, textLength - 1));
        probe.setEnd(textNode, textLength);
      }
      const probeRect = probe.getBoundingClientRect();
      const probeX = offset < textLength ? probeRect.left : probeRect.right;
      const distance = Math.abs(probeX - clientX);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestOffset = offset;
      }
    }
    range = document.createRange();
    range.setStart(textNode, nearestOffset);
  }

  range.collapse(true);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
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

  const rawBuffer = Number.parseFloat(editor.dataset.autosizeBuffer);
  const buffer = Number.isFinite(rawBuffer) ? rawBuffer : 8;
  const text = editor.value || editor.dataset.emptyText || "";
  const textWidth = Math.ceil(notesMeasureContext.measureText(text).width);
  const width = Math.max(textWidth + buffer, 72);
  editor.parentElement?.style.setProperty("--editor-text-width", `${width}px`);

  if (editor instanceof HTMLTextAreaElement) {
    editor.style.width = "100%";
    editor.style.height = "0px";
    const snappedHeight = getLineSnappedTextareaHeight(editor, styles);
    editor.style.height = `${snappedHeight}px`;
    editor.parentElement?.style.setProperty("--editor-host-min-height", `${snappedHeight}px`);
    editor.scrollTop = 0;
    requestAnimationFrame(() => {
      editor.scrollTop = 0;
    });
  } else {
    editor.style.width = `${width}px`;
  }
}

function getLineSnappedTextareaHeight(editor, styles = window.getComputedStyle(editor)) {
  const lineHeight = Number.parseFloat(styles.lineHeight) || Number.parseFloat(styles.fontSize) || 0;
  if (!lineHeight) return editor.scrollHeight;

  const minHeight = Number.parseFloat(styles.minHeight) || 0;
  const paddingTop = Number.parseFloat(styles.paddingTop) || 0;
  const paddingBottom = Number.parseFloat(styles.paddingBottom) || 0;
  const borderTop = Number.parseFloat(styles.borderTopWidth) || 0;
  const borderBottom = Number.parseFloat(styles.borderBottomWidth) || 0;
  const verticalPadding = paddingTop + paddingBottom;
  const verticalBorder = borderTop + borderBottom;
  const contentHeight = Math.max(editor.scrollHeight - verticalPadding, lineHeight);
  const rows = Math.max(1, Math.round(contentHeight / lineHeight));
  const snappedContentHeight = rows * lineHeight;

  const snappedHeight = styles.boxSizing === "border-box"
    ? snappedContentHeight + verticalPadding + verticalBorder
    : snappedContentHeight;

  return Math.max(snappedHeight, minHeight);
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
  const stableInset = Number.parseFloat(styles.getPropertyValue("--note-stable-inset")) || 0;
  const minVisibleHeight = lineHeight + stableInset;
  const measuredHeight = Math.max(minVisibleHeight, measureNotesContentHeight(notes, styles));
  const lineCount = Math.max(1, Math.round((measuredHeight - stableInset) / lineHeight));
  const visibleHeight = Math.ceil(stableInset + (lineCount * lineHeight));
  if (Math.abs(notes.offsetHeight - visibleHeight) >= 1) {
    notes.style.height = `${visibleHeight}px`;
  }
  notes.closest(".task-item")?.style.setProperty("--ec-tab-height", `${visibleHeight}px`);
  scheduleTaskWidgetFrameBounds();
}

function measureNotesContentHeight(notes, styles = window.getComputedStyle(notes)) {
  const width = notes.getBoundingClientRect().width;
  if (width <= 0) return notes.scrollHeight;

  const measure = notes.cloneNode(true);
  measure.removeAttribute("id");
  measure.removeAttribute("contenteditable");
  measure.removeAttribute("role");
  measure.removeAttribute("aria-label");
  Object.assign(measure.style, {
    position: "fixed",
    top: "0",
    left: "-10000px",
    width: `${width}px`,
    height: "auto",
    minHeight: "0",
    boxSizing: styles.boxSizing,
    padding: styles.padding,
    border: styles.border,
    font: styles.font,
    lineHeight: styles.lineHeight,
    letterSpacing: styles.letterSpacing,
    whiteSpace: styles.whiteSpace,
    overflowWrap: styles.overflowWrap,
    wordBreak: styles.wordBreak,
    visibility: "hidden",
    pointerEvents: "none"
  });
  document.body.append(measure);
  const height = measure.scrollHeight;
  measure.remove();
  return height;
}

function syncContentRenderForNotes(notes) {
  const render = notes.closest(".content-editor")?.querySelector(".task-content-render");
  if (!render) return;

  const nextRender = createContentRender(getContentFieldValue(notes), {
    className: render.className,
    emptyText: "add content...",
    action: render.dataset.action || "open-notes-field"
  });
  render.replaceWith(nextRender);
}

function rememberContentCaretForNotes(notes, options = {}) {
  if (!(notes instanceof Element)) return false;

  const taskItem = notes.closest(".task-item");
  const category = getTaskCategoryFromElement(taskItem);
  const task = findTask(category?.tasks || [], taskItem?.dataset.id);
  if (!task) return false;

  const content = getContentFieldValue(notes);
  const nextCaret = clampContentCaret(getContentFieldCaret(notes), content);
  const noteSectionId = notes.dataset.noteSectionId || "notes";
  if (getTaskNotesCaret(task, noteSectionId) === nextCaret) return false;

  setTaskNotesCaret(task, noteSectionId, nextCaret);
  if (options.save !== false) saveState();
  return true;
}

function clampContentCaret(value, content = "") {
  const caret = Number.isFinite(value) ? value : String(content || "").length;
  return Math.max(0, Math.min(String(content || "").length, caret));
}

function getContentFieldValue(field) {
  if (field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) return field.value;
  return field?.textContent || "";
}

function configureContentEditingSurface(field, options = {}) {
  if (!(field instanceof HTMLElement)) return field;
  const editable = options.editable !== false;
  field.contentEditable = editable ? "plaintext-only" : "false";
  field.dataset.editContentEditable = "plaintext-only";
  field.dataset.contentEditingSurface = options.multiline === false ? "singleline" : "multiline";
  if (options.kind) field.dataset.contentKind = options.kind;
  if (!editable) field.tabIndex = -1;
  else field.removeAttribute("tabindex");
  field.role = "textbox";
  field.setAttribute("aria-multiline", String(options.multiline !== false));
  field.setAttribute("aria-label", options.ariaLabel || "Edit content");
  disableMobileAutofill(field);
  field.spellcheck = false;
  return field;
}

function getContentFieldSelection(field) {
  const content = getContentFieldValue(field);
  if (field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) {
    const start = clampContentCaret(field.selectionStart ?? content.length, content);
    const end = clampContentCaret(field.selectionEnd ?? start, content);
    return { start: Math.min(start, end), end: Math.max(start, end) };
  }
  if (!(field instanceof Element)) return { start: content.length, end: content.length };
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0 || !field.contains(selection.anchorNode)) {
    const caret = getContentFieldCaret(field);
    return { start: caret, end: caret };
  }
  const range = selection.getRangeAt(0);
  const startRange = document.createRange();
  startRange.selectNodeContents(field);
  startRange.setEnd(range.startContainer, range.startOffset);
  const endRange = document.createRange();
  endRange.selectNodeContents(field);
  endRange.setEnd(range.endContainer, range.endOffset);
  const start = clampContentCaret(startRange.toString().length, content);
  const end = clampContentCaret(endRange.toString().length, content);
  return { start: Math.min(start, end), end: Math.max(start, end) };
}

function replaceContentFieldSelection(field, replacement, selection = getContentFieldSelection(field)) {
  if (!(field instanceof Element)) return false;
  const content = getContentFieldValue(field);
  const start = clampContentCaret(selection.start, content);
  const end = clampContentCaret(selection.end, content);
  const nextValue = `${content.slice(0, start)}${replacement}${content.slice(end)}`;
  setContentFieldValue(field, nextValue);
  setContentFieldCaret(field, start + replacement.length);
  field.dispatchEvent(new InputEvent("input", {
    bubbles: true,
    inputType: "insertText",
    data: replacement
  }));
  return true;
}

function normalizeContentLinkHref(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed) return "";
  const candidate = /^[a-z][a-z\d+.-]*:/iu.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(candidate);
    return ["http:", "https:", "mailto:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function insertContentLink(field) {
  if (!(field instanceof HTMLElement)) return false;
  const selection = getContentFieldSelection(field);
  const content = getContentFieldValue(field);
  const selectedText = content.slice(selection.start, selection.end);
  closeContentLinkEditor(false);

  const editor = document.createElement("form");
  editor.className = "app-context-menu content-link-editor";
  editor.innerHTML = `
    <label class="sr-only" for="content-link-url">Link URL</label>
    <input id="content-link-url" type="text" inputmode="url" autocomplete="url" spellcheck="false" value="https://" aria-label="Link URL">
    <button type="submit" aria-label="Insert link">${iconSvg("check")}</button>
  `;
  const input = editor.querySelector("input");
  const finish = (shouldInsert) => {
    if (activeContentLinkEditor?.element !== editor) return false;
    const href = shouldInsert ? normalizeContentLinkHref(input.value) : "";
    activeContentLinkEditor = null;
    editor.remove();
    focusWithoutScrolling(field);
    if (!href) {
      setContentFieldCaret(field, selection.end);
      return false;
    }
    const label = selectedText || href.replace(/^https?:\/\//u, "");
    return replaceContentFieldSelection(field, `[${label}](${href})`, selection);
  };
  editor.addEventListener("submit", (event) => {
    event.preventDefault();
    finish(true);
  });
  editor.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    finish(false);
  });
  editor.addEventListener("pointerdown", (event) => event.stopPropagation());
  document.body.append(editor);
  const fieldRect = field.getBoundingClientRect();
  const editorRect = editor.getBoundingClientRect();
  const viewportBottom = getVisualViewportBottom();
  editor.style.left = `${Math.max(8, Math.min(window.innerWidth - editorRect.width - 8, fieldRect.left))}px`;
  editor.style.top = `${Math.max(8, Math.min(viewportBottom - editorRect.height - 8, fieldRect.bottom + 5))}px`;
  activeContentLinkEditor = { element: editor, field, finish };
  focusWithoutScrolling(input);
  input.setSelectionRange(input.value.length, input.value.length);
  return true;
}

function closeContentLinkEditor(shouldInsert = false) {
  return activeContentLinkEditor?.finish?.(shouldInsert) || false;
}

function preserveDesktopTerminalNotesLine(event) {
  if (isMobileCategoryRail()) return false;
  if (!["deleteContentBackward", "deleteWordBackward"].includes(event.inputType)) return false;

  const notes = event.target;
  const content = getContentFieldValue(notes);
  const caret = getContentFieldCaret(notes);
  const selection = window.getSelection();
  if (!selection?.isCollapsed || caret !== content.length) return false;

  const finalNewlineIndex = content.lastIndexOf("\n");
  if (finalNewlineIndex < 0) return false;
  const finalLine = content.slice(finalNewlineIndex + 1);
  if (!finalLine) return false;

  const remainingLine = event.inputType === "deleteWordBackward"
    ? finalLine.replace(/\s*\S+\s*$/u, "")
    : [...finalLine].slice(0, -1).join("");
  if (remainingLine) return false;

  event.preventDefault();
  const preservedValue = content.slice(0, finalNewlineIndex + 1);
  setContentFieldValue(notes, preservedValue);
  setContentFieldCaret(notes, preservedValue.length);
  notes.dispatchEvent(new InputEvent("input", {
    bubbles: true,
    inputType: event.inputType,
    data: null
  }));
  return true;
}

function setContentFieldValue(field, value) {
  if (field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) {
    field.value = value;
    return;
  }
  if (field instanceof Element) field.textContent = value;
}

function getContentFieldCaret(field) {
  if (field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) {
    return field.selectionStart ?? getContentFieldValue(field).length;
  }
  if (!(field instanceof Element)) return 0;

  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0 || !field.contains(selection.anchorNode)) {
    return getContentFieldValue(field).length;
  }

  const range = selection.getRangeAt(0).cloneRange();
  range.selectNodeContents(field);
  range.setEnd(selection.anchorNode, selection.anchorOffset);
  return range.toString().length;
}

function setContentFieldCaret(field, caret) {
  const content = getContentFieldValue(field);
  const nextCaret = clampContentCaret(caret, content);
  if (field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) {
    field.setSelectionRange(nextCaret, nextCaret);
    return;
  }
  if (!(field instanceof Element)) return;

  const position = getTextNodePositionForOffset(field, nextCaret);
  const range = document.createRange();
  range.setStart(position.node, position.offset);
  range.collapse(true);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

function setContentFieldSelection(field, start, end = start) {
  const content = getContentFieldValue(field);
  const nextStart = clampContentCaret(start, content);
  const nextEnd = clampContentCaret(end, content);
  if (field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) {
    field.setSelectionRange(nextStart, nextEnd);
    return;
  }
  if (!(field instanceof Element)) return;

  const startPosition = getTextNodePositionForOffset(field, nextStart);
  const endPosition = getTextNodePositionForOffset(field, nextEnd);
  const range = document.createRange();
  range.setStart(startPosition.node, startPosition.offset);
  range.setEnd(endPosition.node, endPosition.offset);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

function getTextNodePositionForOffset(container, targetOffset) {
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  let remaining = targetOffset;
  let lastTextNode = null;
  while (walker.nextNode()) {
    const node = walker.currentNode;
    lastTextNode = node;
    if (remaining <= node.textContent.length) {
      return { node, offset: remaining };
    }
    remaining -= node.textContent.length;
  }

  if (lastTextNode) return { node: lastTextNode, offset: lastTextNode.textContent.length };
  return { node: container, offset: 0 };
}

function getNotesLineHeight(styles = null) {
  const targetStyles = styles || window.getComputedStyle(list);
  return Number.parseFloat(targetStyles.lineHeight) || 17;
}

function trimTrailingNotesNewline(notes) {
  const value = getContentFieldValue(notes);
  if (!value.endsWith("\n")) return;

  const cursorPosition = getContentFieldCaret(notes);
  const nextValue = value.replace(/\n+$/u, "");
  setContentFieldValue(notes, nextValue);
  setContentFieldCaret(notes, Math.min(cursorPosition, nextValue.length));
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

function createContentRender(content, options = {}) {
  const element = document.createElement("div");
  element.className = options.className || "task-content-render";
  if (options.action) element.dataset.action = options.action;
  element.setAttribute("role", "textbox");
  element.setAttribute("aria-label", "Edit content");

  const text = String(content || "");
  if (!text) {
    element.classList.add("empty");
    element.textContent = options.emptyText || "";
    return element;
  }

  appendFormattedContent(element, text);
  if (options.ellipsis) {
    const ellipsis = document.createElement("span");
    ellipsis.className = "content-hidden-ellipsis";
    ellipsis.textContent = "...";
    element.append(ellipsis);
  }
  return element;
}

function appendFormattedContent(container, text) {
  const lines = String(text || "").split("\n");
  lines.forEach((line, index) => {
    if (index > 0) container.append(document.createElement("br"));
    appendFormattedInline(container, line);
  });
}

function appendFormattedInline(container, text) {
  let index = 0;
  while (index < text.length) {
    const shortcutMatch = /\/\s*\{([^}\n]+)\}\s*\[shortcut:([^\]\n]+)\]\s*\\/gu.exec(text.slice(index));
    const shortcutIndex = shortcutMatch ? index + shortcutMatch.index : -1;
    const audioMatch = /\/\s*\{([^}\n]+)\}\s*\[audio\]\s*\\/gu.exec(text.slice(index));
    const audioIndex = audioMatch ? index + audioMatch.index : -1;
    const markerIndex = findNextContentMarker(text, index);
    const linkMatch = /\[([^\]\n]+)\]\(([^)\n]+)\)/gu.exec(text.slice(index));
    const linkIndex = linkMatch ? index + linkMatch.index : -1;
    const candidates = [shortcutIndex, audioIndex, markerIndex, linkIndex].filter((value) => value >= 0);
    const nextIndex = candidates.length ? Math.min(...candidates) : -1;
    if (nextIndex === -1) {
      container.append(document.createTextNode(text.slice(index)));
      return;
    }

    if (nextIndex > index) {
      container.append(document.createTextNode(text.slice(index, nextIndex)));
    }

    if (nextIndex === shortcutIndex && shortcutMatch) {
      container.append(createLocationShortcutWidget(shortcutMatch[1].trim(), shortcutMatch[2].trim()));
      index = shortcutIndex + shortcutMatch[0].length;
      continue;
    }

    if (nextIndex === audioIndex && audioMatch) {
      container.append(createAudioRecordingWidget(audioMatch[1].trim()));
      index = audioIndex + audioMatch[0].length;
      continue;
    }

    if (nextIndex === linkIndex && linkMatch) {
      const href = normalizeContentLinkHref(linkMatch[2]);
      if (!href) {
        container.append(document.createTextNode(text.slice(linkIndex, linkIndex + linkMatch[0].length)));
      } else {
        const link = document.createElement("a");
        link.className = "content-inline-link";
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        appendFormattedInline(link, linkMatch[1]);
        container.append(link);
      }
      index = linkIndex + linkMatch[0].length;
      continue;
    }

    const marker = text[nextIndex];
    const closingIndex = text.indexOf(marker, nextIndex + 1);
    if (closingIndex === -1) {
      container.append(document.createTextNode(marker));
      index = nextIndex + 1;
      continue;
    }

    const wrapper = document.createElement(marker === "*" ? "strong" : "em");
    appendFormattedInline(wrapper, text.slice(nextIndex + 1, closingIndex));
    container.append(wrapper);
    index = closingIndex + 1;
  }
}

function createLocationShortcutWidget(name, address) {
  const widget = document.createElement("span");
  widget.className = "content-inline-widget location-shortcut-widget";
  const opening = document.createElement("span");
  opening.className = "inline-widget-delimiter";
  opening.textContent = "/";
  const body = document.createElement("span");
  body.className = "inline-widget-body";
  body.append(document.createTextNode(name));
  const spawn = document.createElement("button");
  spawn.type = "button";
  spawn.className = "location-shortcut-spawn";
  spawn.dataset.locationShortcutAddress = address;
  spawn.dataset.locationShortcutName = name;
  spawn.setAttribute("aria-label", `Spawn shortcut to ${name}`);
  spawn.title = "Spawn shortcut to location";
  spawn.textContent = "↗";
  body.append(spawn);
  const closing = document.createElement("span");
  closing.className = "inline-widget-delimiter";
  closing.textContent = "\\";
  widget.append(opening, body, closing);
  return widget;
}

function createAudioRecordingWidget(name) {
  const widget = document.createElement("span");
  widget.className = "content-inline-widget audio-recording-widget";
  const opening = document.createElement("span");
  opening.className = "inline-widget-delimiter";
  opening.textContent = "/";
  const body = document.createElement("span");
  body.className = "inline-widget-body";
  const record = document.createElement("button");
  record.type = "button";
  record.className = "audio-recording-control";
  record.setAttribute("aria-label", "Audio recording control");
  record.textContent = "●";
  body.append(record, document.createTextNode(name));
  const closing = document.createElement("span");
  closing.className = "inline-widget-delimiter";
  closing.textContent = "\\";
  widget.append(opening, body, closing);
  return widget;
}

function findNextContentMarker(text, startIndex) {
  const italicIndex = text.indexOf("_", startIndex);
  const boldIndex = text.indexOf("*", startIndex);
  if (italicIndex === -1) return boldIndex;
  if (boldIndex === -1) return italicIndex;
  return Math.min(italicIndex, boldIndex);
}

function normalizeTaskTabMenuMembers(task = {}) {
  const sourceMembers = Array.isArray(task.tabMenuMembers) ? task.tabMenuMembers : [];
  const legacyExtraNotes = Array.isArray(task.noteSections) ? task.noteSections : [];
  const members = [];
  const seenIds = new Set();
  const addMember = (member, fallbackId) => {
    const type = ["notes", "datetime", "tag", "add"].includes(member?.type) ? member.type : "notes";
    const rawId = typeof member?.id === "string" && member.id.trim() ? member.id.trim() : fallbackId;
    const id = rawId && !seenIds.has(rawId) ? rawId : createId();
    seenIds.add(id);
    const content = typeof member?.content === "string"
      ? member.content
      : typeof member?.notes === "string"
        ? member.notes
        : "";
    members.push({
      id,
      type,
      title: typeof member?.title === "string" && member.title.trim() ? member.title.trim() : "",
      content,
      lastContentCaret: clampContentCaret(member?.lastContentCaret, content)
    });
  };

  addMember({
    id: "notes",
    type: "notes",
    title: "doc",
    content: task.notes || "",
    lastContentCaret: task.lastContentCaret
  }, "notes");

  sourceMembers
    .filter((member) => member?.id !== "notes")
    .forEach((member, index) => addMember(member, `member-${index + 2}`));

  legacyExtraNotes.forEach((section, index) => addMember({
    id: typeof section?.id === "string" ? section.id : "",
    type: "notes",
    title: section?.title || "",
    content: typeof section?.content === "string" ? section.content : section?.notes || "",
    lastContentCaret: section?.lastContentCaret
  }, `notes-${index + 2}`));

  if (!members.some((member) => member.type === "datetime")) {
    addMember({ id: "datetime", type: "datetime", title: "datetime" }, "datetime");
  }
  if (!members.some((member) => member.type === "tag")) {
    addMember({ id: "tag", type: "tag", title: "tags" }, "tag");
  }
  if (!members.some((member) => member.type === "add")) {
    addMember({ id: "add", type: "add", title: "add" }, "add");
  }

  let notesIndex = 0;
  return members.map((member) => {
    if (member.type !== "notes") return member;
    notesIndex += 1;
    return {
      ...member,
      title: member.title || (notesIndex === 1 ? "doc" : `doc ${notesIndex}`),
      primary: member.id === "notes"
    };
  });
}

function getTaskTabMenuMembers(task) {
  return normalizeTaskTabMenuMembers(task);
}

function getTaskNoteSections(task) {
  return getTaskTabMenuMembers(task).filter((member) => member.type === "notes");
}

function getTaskNoteSectionById(task, sectionId = "notes") {
  return getTaskNoteSections(task).find((section) => section.id === sectionId) || getTaskNoteSections(task)[0];
}

function getNotesMenuKind(sectionId = "notes") {
  return sectionId === "notes" ? "notes" : `notes:${sectionId}`;
}

function isTaskNotesMenuKind(kind) {
  return kind === "notes" || String(kind || "").startsWith("notes:");
}

function getNoteSectionIdFromMenuKind(kind = "notes") {
  return String(kind).startsWith("notes:") ? String(kind).slice(6) : "notes";
}

function getTaskNotesContent(task, sectionId = "notes") {
  if (sectionId === "notes") return task?.notes || "";
  return getTaskNoteSectionById(task, sectionId)?.content || "";
}

function getTaskAllNotesContent(task) {
  return getTaskNoteSections(task)
    .map((section) => section.content || "")
    .filter((content) => content.trim())
    .join("\n\n");
}

function setTaskNotesContent(task, sectionId = "notes", content = "") {
  if (!task) return;
  task.tabMenuMembers = normalizeTaskTabMenuMembers(task);
  const section = task.tabMenuMembers.find((item) => item.type === "notes" && item.id === sectionId);
  if (section) section.content = content;
  if (sectionId === "notes") task.notes = content;
}

function getTaskNotesCaret(task, sectionId = "notes") {
  if (sectionId === "notes") return clampContentCaret(task?.lastContentCaret, task?.notes || "");
  const section = getTaskNoteSectionById(task, sectionId);
  return clampContentCaret(section?.lastContentCaret, section?.content || "");
}

function setTaskNotesCaret(task, sectionId = "notes", caret = 0) {
  if (!task) return;
  task.tabMenuMembers = normalizeTaskTabMenuMembers(task);
  const section = task.tabMenuMembers.find((item) => item.type === "notes" && item.id === sectionId);
  if (section) section.lastContentCaret = clampContentCaret(caret, section.content || "");
  if (sectionId === "notes") task.lastContentCaret = clampContentCaret(caret, task.notes || "");
}

function addTaskNoteSection(task) {
  if (!task) return null;
  task.tabMenuMembers = normalizeTaskTabMenuMembers(task);
  const addIndex = task.tabMenuMembers.findIndex((member) => member.type === "add");
  const notesCount = task.tabMenuMembers.filter((member) => member.type === "notes").length;
  const member = {
    id: createId(),
    type: "notes",
    title: `doc ${notesCount + 1}`,
    content: "",
    lastContentCaret: 0
  };
  if (addIndex >= 0) task.tabMenuMembers.splice(addIndex, 0, member);
  else task.tabMenuMembers.push(member);
  task.activeTaskMenu = getNotesMenuKind(member.id);
  task.notesOpen = true;
  task.notesFieldOpen = true;
  return member;
}

function addTaskMenuMember(category, taskId, memberType = "notes") {
  if (!category || !taskId || memberType !== "notes") return false;
  const task = findTask(category.tasks || [], taskId);
  if (!task) return false;
  const section = addTaskNoteSection(task);
  if (!section) return false;
  touchTask(task);
  appState.focusedElement = { type: "task", taskId };
  rememberFocusedTaskForCategory(category.id, taskId);
  saveAndRender();
  requestAnimationFrame(() => {
    const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
    const header = focusTaskMenuHeader(taskId, getNotesMenuKind(section.id), { reveal: false });
    if (header) openTaskMenuHeaderStatic(header, taskItem);
  });
  return true;
}

function createTask(title) {
  const now = Date.now();
  return {
    id: createId(),
    title,
    dueDate: "",
    dueTime: "",
    endDate: "",
    endTime: "",
    endAutoAdjust: true,
    notes: "",
    tabMenuMembers: normalizeTaskTabMenuMembers({ notes: "" }),
    notesOpen: false,
    notesFieldOpen: true,
    childrenOpen: false,
    lastFocusedChildTaskId: "",
    lastEditedContent: "subject",
    activeTaskMenu: "notes",
    lastContentCaret: 0,
    tags: { local: [], global: [] },
    pinned: false,
    favorite: false,
    completed: false,
    archived: false,
    archiveOpen: false,
    createdAt: now,
    updatedAt: now,
    subtasks: []
  };
}

function updateTask(category, taskId, updater) {
  const task = findTask(category.tasks, taskId);
  if (task) {
    updater(task);
  }
}

function touchTask(task, at = Date.now()) {
  task.updatedAt = at;
}

function touchCategory(category, at = Date.now()) {
  if (!category) return;
  category.updatedAt = at;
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

function requestDeleteFocusedTask() {
  const category = getActiveCategory();
  const taskId = getFocusedTaskId();
  return requestDeleteTask(category, taskId);
}

function requestDeleteTask(category, taskId) {
  if (!category || !taskId) return false;

  const task = findTask(category.tasks || [], taskId);
  if (!task) return false;
  if (shouldConfirmTaskDeletion(task) && !window.confirm(getTaskDeleteConfirmationMessage(task))) return false;

  const nextFocusedElement = getTaskDeletionFallbackFocusedElement(category, task);
  deleteTask(category, taskId);
  appState.focusedElement = nextFocusedElement;
  if (nextFocusedElement.type === "task") {
    rememberFocusedTaskForCategory(category.id, nextFocusedElement.taskId);
  }
  saveAndRender();
  return true;
}

function shouldConfirmTaskDeletion(task) {
  return Boolean(getTaskAllNotesContent(task).trim() || countTasks(task.subtasks || []) > 0);
}

function getTaskDeleteConfirmationMessage(task) {
  const nestedTaskCount = countTasks(task.subtasks || []);
  const warningParts = [];
  if (getTaskAllNotesContent(task).trim()) warningParts.push("content");
  if (nestedTaskCount > 0) warningParts.push(`${nestedTaskCount} nested ${nestedTaskCount === 1 ? "task" : "tasks"}`);

  const title = task.title?.trim() || "this task";
  return `Delete "${title}" and its ${warningParts.join(" and ")}?`;
}

function getTaskDeletionFallbackFocusedElement(category, task) {
  const parentId = getTaskParentId(category.tasks || [], task.id) || "";
  const siblingTasks = getTaskListForParent(category, parentId) || [];
  const currentIndex = siblingTasks.findIndex((siblingTask) => siblingTask.id === task.id);
  const nextTaskId = currentIndex >= 0 ? siblingTasks[currentIndex + 1]?.id || "" : "";

  return nextTaskId
    ? { type: "task", taskId: nextTaskId }
    : parentId
      ? { type: "subtaskInput", taskId: parentId }
      : { type: "taskInput", taskId: category.id };
}

function deleteTask(category, taskId) {
  const task = findTask(category.tasks, taskId);
  if (!task) return;

  flattenTasks([task]).forEach((deletedTask) => {
    markSyncDeleted("deletedTasks", deletedTask.id);
  });
  category.tasks = removeTaskById(category.tasks, taskId);
}

function markCategoryDeleted(category) {
  markSyncDeleted("deletedCategories", category.id);
  flattenTasks(category.tasks || []).forEach((task) => {
    markSyncDeleted("deletedTasks", task.id);
  });
}

function markSyncDeleted(collectionName, id) {
  appState.syncMeta = normalizeSyncMeta(appState.syncMeta);
  appState.syncMeta[collectionName][id] = createSyncMutationRecord();
}

function markCategoryOrderEdited(at = Date.now()) {
  appState.syncMeta = normalizeSyncMeta(appState.syncMeta);
  appState.syncMeta.categoryOrder = createSyncMutationRecord(at);
}

function markTaskContentEdited(taskId, at = Date.now()) {
  if (!taskId) return;

  appState.syncMeta = normalizeSyncMeta(appState.syncMeta);
  appState.syncMeta.contentEdits[taskId] = createSyncMutationRecord(at);
}

function createSyncMutationRecord(at = Date.now()) {
  return {
    at,
    by: syncDeviceId
  };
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
  return normalizeTasksUnique(tasks, new Set());
}

function normalizeTasksUnique(tasks, seenTaskIds) {
  return tasks.flatMap((task) => {
    if (!task?.id || seenTaskIds.has(task.id)) return [];
    seenTaskIds.add(task.id);
    const normalized = {
      ...task,
      dueDate: task.dueDate || "",
      dueTime: task.dueTime || "",
      endDate: task.endDate || "",
      endTime: task.endTime || "",
      endAutoAdjust: task.endAutoAdjust !== false,
      notes: task.notes || "",
      tabMenuMembers: normalizeTaskTabMenuMembers(task),
      notesOpen: Boolean(task.notesOpen),
      notesFieldOpen: task.notesFieldOpen !== false,
      activeTaskMenu: normalizeTaskMenuKind(task.activeTaskMenu),
      childrenOpen: Boolean(task.childrenOpen),
      lastFocusedChildTaskId: typeof task.lastFocusedChildTaskId === "string" ? task.lastFocusedChildTaskId : "",
      lastEditedContent: normalizeTaskLastEditedContent(task.lastEditedContent),
      lastContentCaret: clampContentCaret(task.lastContentCaret, task.notes || ""),
      tags: normalizeTaskTags(task.tags),
      pinned: Boolean(task.pinned),
      favorite: Boolean(task.favorite),
      archived: Boolean(task.archived),
      archiveOpen: Boolean(task.archiveOpen),
      createdAt: Number.isFinite(task.createdAt) ? task.createdAt : Date.now(),
      updatedAt: Number.isFinite(task.updatedAt)
        ? task.updatedAt
        : Number.isFinite(task.createdAt)
          ? task.createdAt
          : 0,
      completedAt: Number.isFinite(task.completedAt) ? task.completedAt : undefined,
      completionPendingAt: Number.isFinite(task.completionPendingAt)
        ? task.completionPendingAt
        : undefined,
      completionDelaySeconds: Number.isFinite(task.completionDelaySeconds)
        ? normalizeTimedCompletionSeconds(task.completionDelaySeconds)
        : undefined,
      inlineTagRowWidth: Number.isFinite(task.inlineTagRowWidth) ? task.inlineTagRowWidth : undefined,
      subtasks: normalizeTasksUnique(task.subtasks || [], seenTaskIds)
    };

    if (!normalized.notesOpen) resetTaskActiveMenuOnCollapse(normalized);
    if (!normalized.inlineTagRowWidth) delete normalized.inlineTagRowWidth;
    if (!normalized.completedAt) delete normalized.completedAt;
    if (!normalized.completionPendingAt || !normalized.completionDelaySeconds) {
      clearTaskCompletionPending(normalized);
    }
    return [normalized];
  });
}

function normalizeCategorySorting(sorting = {}) {
  const mode = categorySortModes.includes(sorting?.mode) ? sorting.mode : "custom";
  const alphabeticalDirection = categorySortDirections.alphabetical.includes(sorting?.alphabeticalDirection)
    ? sorting.alphabeticalDirection
    : "ascending";
  const datetimeDirection = categorySortDirections.datetime.includes(sorting?.datetimeDirection)
    ? sorting.datetimeDirection
    : "ascending";
  return { mode, alphabeticalDirection, datetimeDirection };
}

function normalizeCategoryNewTaskPosition(value) {
  return categoryNewTaskPositions.includes(value) ? value : "beginning";
}

function normalizeTagDefinitions(tags) {
  if (!Array.isArray(tags)) return [];

  const seen = new Set();
  return tags
    .map((tag) => {
      const name = normalizeTagName(typeof tag === "string" ? tag : tag?.name);
      if (!name || seen.has(name.toLowerCase())) return null;
      seen.add(name.toLowerCase());
      return {
        id: typeof tag?.id === "string" && tag.id ? tag.id : createId(),
        name,
        color: typeof tag?.color === "string" && tag.color ? tag.color : "#9aa9a4",
        icon: categoryIconOptions.includes(tag?.icon) ? tag.icon : "tag"
      };
    })
    .filter(Boolean);
}

function normalizeTaskTags(tags) {
  if (Array.isArray(tags)) {
    return {
      local: [],
      global: normalizeTagNameList(tags)
    };
  }

  return {
    local: normalizeTagNameList(tags?.local),
    global: normalizeTagNameList(tags?.global)
  };
}

function normalizeTaskLastEditedContent(value) {
  return taskEditModeFeatures.includes(value) ? value : "subject";
}

function normalizeTagNameList(tags) {
  if (!Array.isArray(tags)) return [];

  const seen = new Set();
  return tags
    .map(normalizeTagName)
    .filter((name) => {
      if (!name || seen.has(name.toLowerCase())) return false;
      seen.add(name.toLowerCase());
      return true;
    });
}

function normalizeTagName(value) {
  return String(value || "").trim().replace(/\s+/g, " ").slice(0, 32);
}

function getDueTasks() {
  return appState.categories
    .flatMap((category) =>
      flattenTasks(category.tasks)
        .filter((task) => task.dueDate && !task.archived)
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

function isCalendarCategoryActive() {
  return appState.activeCategoryId === calendarCategoryId;
}

function isReservedCategoryActive() {
  return isDueCategoryActive() || isCalendarCategoryActive();
}

function getReservedCategoryTitle() {
  if (isDueCategoryActive()) return "Due";
  if (isCalendarCategoryActive()) return "Calendar";
  return "";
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

function saveViewAndRender() {
  ensureUsableState();
  saveViewState();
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

function getActiveTaskDraft() {
  if (isReservedCategoryActive()) return "";
  return appState.taskDrafts?.[appState.activeCategoryId] || "";
}

function saveCurrentTaskDraft() {
  if (isReservedCategoryActive()) return;

  const value =
    taskInputs.find((inputElement) => document.activeElement === inputElement)?.value ??
    taskInputs[0]?.value ??
    "";
  saveActiveTaskDraft(value);
}

function saveActiveTaskDraft(value) {
  if (isReservedCategoryActive()) return;

  appState.taskDrafts = normalizeTaskDrafts({
    ...appState.taskDrafts,
    [appState.activeCategoryId]: value
  });
  saveViewState();
}

function clearActiveTaskDraft() {
  if (!appState.taskDrafts) appState.taskDrafts = {};

  delete appState.taskDrafts[appState.activeCategoryId];
  taskInputs.forEach((inputElement) => {
    inputElement.value = "";
  });
}

function restoreTaskDraftInputs() {
  const draft = getActiveTaskDraft();
  taskInputs.forEach((inputElement) => {
    if (document.activeElement === inputElement && inputElement.value && inputElement.value !== draft) {
      saveActiveTaskDraft(inputElement.value);
      return;
    }
    if (inputElement.value !== draft) {
      inputElement.value = draft;
    }
  });
}

function focusSubtaskInput(taskId) {
  requestAnimationFrame(() => {
    const taskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
    const input = taskItem?.querySelector(".subtask-form input");
    focusWithoutScrolling(input);
    scrollFocusedElementIntoView(input);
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

function getDeferredBottomScrollGap() {
  const value = Number.parseFloat(list?.style.getPropertyValue("--deferred-bottom-scroll-gap")) || 0;
  return Math.max(0, value);
}

function setDeferredBottomScrollGap(value) {
  if (!list) return;

  const gap = Math.max(0, value);
  if (gap < 1) {
    list.style.removeProperty("--deferred-bottom-scroll-gap");
    return;
  }
  list.style.setProperty("--deferred-bottom-scroll-gap", `${Math.ceil(gap)}px`);
}

function consumeDeferredBottomScrollGap(amount) {
  if (!Number.isFinite(amount) || amount <= 0) return 0;

  const currentGap = getDeferredBottomScrollGap();
  const consumed = Math.min(currentGap, amount);
  if (consumed <= 0) return 0;

  setDeferredBottomScrollGap(currentGap - consumed);
  return consumed;
}

function resetTaskPaneScrollPosition(options = {}) {
  if (!list) return;
  if (options.horizontal) list.scrollLeft = 0;
}

function scrollFocusedElementIntoView(element, behavior = "smooth", options = {}) {
  if (!(element instanceof Element)) return;
  if (list?.contains(element)) return;
  element.scrollIntoView?.({ block: "nearest", inline: "nearest", behavior });
}

function getTaskDeckRestingTopInset() {
  if (!list) return 0;
  const value = Number.parseFloat(getComputedStyle(list).paddingTop);
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

function scrollTaskMenuFrameIntoView(taskItem, contentElement = taskItem, options = {}) {
  return false;
}

function queueTaskMenuFrameReveal(taskItem, contentElement = taskItem, options = {}) {
  if (!(taskItem instanceof Element)) return;
  if (options.revealTarget === "task") {
    scrollTaskMenuFrameIntoView(taskItem, contentElement, { ...options, behavior: options.behavior || "auto" });
  }
  const token = (pendingTaskMenuFrameRevealTokens.get(taskItem) || 0) + 1;
  pendingTaskMenuFrameRevealTokens.set(taskItem, token);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (!taskItem.isConnected) return;
      if (pendingTaskMenuFrameRevealTokens.get(taskItem) !== token) return;
      const activeContent = contentElement?.isConnected
        ? contentElement
        : getActiveTaskMenuContentElement(taskItem);
      scrollTaskMenuFrameIntoView(taskItem, activeContent || taskItem, options);
    });
  });
}

function getTaskDeckRevealTop(listRect = list?.getBoundingClientRect()) {
  if (!listRect) return 0;
  if (!isMobileCategoryRail() || !mobilePullHeader) {
    return listRect.top;
  }

  const headerRect = mobilePullHeader.getBoundingClientRect();
  return Math.max(listRect.top, headerRect.bottom);
}

function handleMobileVisualViewportChange() {
  const viewport = window.visualViewport;
  const keyboardInset = isMobileCategoryRail() && viewport
    ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
    : 0;
  const effectiveInset = keyboardInset >= 80 ? keyboardInset : 0;
  document.documentElement.style.setProperty("--mobile-keyboard-inset", `${Math.ceil(effectiveInset)}px`);
  document.body.classList.toggle("mobile-keyboard-open", effectiveInset > 0);
  if (isMobileCategoryRail()) {
    scheduleTaskWidgetFrameBounds();
    if (effectiveInset > 0) {
      const activeNotes = document.activeElement?.matches?.("[data-action='notes']")
        ? document.activeElement
        : null;
      if (activeNotes) queueMobileNotesCaretReveal(activeNotes, "mobile-keyboard-viewport");
    } else {
      mobileNotesCaretRevealToken += 1;
    }
  }

  if (activeTaskContextMenu) {
    preserveTaskContextMenuAnchor();
    return;
  }
}

function queueMobileNotesCaretReveal(notes, source = "mobile-keyboard-caret-reveal") {
  if (!isMobileCategoryRail() || !(notes instanceof HTMLElement)) return false;
  const token = ++mobileNotesCaretRevealToken;
  scheduleTaskWidgetFrameBounds();
  requestAnimationFrame(() => {
    requestAnimationFrame(() => revealMobileNotesCaretThroughDsm(notes, token, source));
  });
  return true;
}

function revealMobileNotesCaretThroughDsm(notes, token, source) {
  if (token !== mobileNotesCaretRevealToken || !notes.isConnected || document.activeElement !== notes) return false;
  if (!document.body.classList.contains("mobile-keyboard-open")) return false;
  const caretSnapshot = createNotesCaretDebugSnapshot();
  const caretRect = caretSnapshot?.caret;
  if (!caretRect) return false;
  const visibleBottom = getVisualViewportBottom() - 12;
  const revealDelta = caretRect.bottom - visibleBottom;
  if (revealDelta <= 0.5) return false;
  const moved = applyDsmTimelineDelta(revealDelta, { source });
  if (moved) {
    requestAnimationFrame(() => {
      if (token !== mobileNotesCaretRevealToken) return;
      revealMobileNotesCaretThroughDsm(notes, token, source);
    });
  }
  return moved;
}

function getVisualViewportBottom() {
  if (!isMobileCategoryRail() || !window.visualViewport) return window.innerHeight;
  return window.visualViewport.offsetTop + window.visualViewport.height;
}

function saveState() {
  if (!isValidState(appState)) {
    console.error("Refusing to save invalid Choreganizer state:", appState);
    return;
  }

  markLocalDataMutation();
  persistLocalState(appState);
  queueCloudSave();
}

function saveViewState() {
  if (!isValidState(appState)) {
    console.error("Refusing to save invalid Choreganizer view state:", appState);
    return;
  }

  persistLocalState(appState);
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
      updatedAt: Number.isFinite(category.updatedAt) ? category.updatedAt : 0,
      localTags: normalizeTagDefinitions(category.localTags),
      archiveOpen: Boolean(category.archiveOpen),
      autoArchiveCompleted: Boolean(category.autoArchiveCompleted),
      newTaskPosition: normalizeCategoryNewTaskPosition(category.newTaskPosition),
      sorting: normalizeCategorySorting(category.sorting),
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
    respectNestingBoundaries: state.respectNestingBoundaries !== false,
    uiDebug: Boolean(state.uiDebug),
    debugElements: normalizeDebugElements(state.debugElements),
    uiScale: normalizeUiScale(state.uiScale),
    focusedElement: normalizeFocusedElement(state.focusedElement, state.activeTaskId),
    categoryFocusedTaskIds: normalizeCategoryFocusedTaskIds(state.categoryFocusedTaskIds, categories),
    calendarDate: normalizeDateValue(state.calendarDate),
    globalTags: normalizeTagDefinitions(state.globalTags),
    customPaletteColors: normalizePaletteColors(state.customPaletteColors),
    taskDrafts: normalizeTaskDrafts(state.taskDrafts, categories),
    newTaskEnterMode: newTaskEnterModes.includes(state.newTaskEnterMode) ? state.newTaskEnterMode : "focusTask",
    nestDateTimeMemory: normalizeNestDateTimeMemory(state.nestDateTimeMemory, categories),
    localBugReports: normalizeLocalBugReports(state.localBugReports),
    dsmTimelinePositions: normalizeDsmTimelinePositions(state.dsmTimelinePositions, categories),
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
  state.respectNestingBoundaries = state.respectNestingBoundaries !== false;
  state.uiDebug = Boolean(state.uiDebug);
  state.debugElements = normalizeDebugElements(state.debugElements);
  state.uiScale = normalizeUiScale(state.uiScale);
  state.hotkeys = normalizeHotkeys(state.hotkeys);
  state.focusedElement = normalizeFocusedElement(state.focusedElement, state.activeTaskId);
  delete state.activeTaskId;
  state.calendarDate = normalizeDateValue(state.calendarDate);
  state.globalTags = normalizeTagDefinitions(state.globalTags);
  state.customPaletteColors = normalizePaletteColors(state.customPaletteColors);
  state.taskDrafts = normalizeTaskDrafts(state.taskDrafts, state.categories);
  state.newTaskEnterMode = newTaskEnterModes.includes(state.newTaskEnterMode) ? state.newTaskEnterMode : "focusTask";
  state.nestDateTimeMemory = normalizeNestDateTimeMemory(state.nestDateTimeMemory, state.categories);
  state.localBugReports = normalizeLocalBugReports(state.localBugReports);
  state.dsmTimelinePositions = normalizeDsmTimelinePositions(state.dsmTimelinePositions, state.categories);
  state.syncMeta = pruneSyncMeta(normalizeSyncMeta(state.syncMeta));
  state.categories.forEach((category) => {
    category.icon = categoryIconOptions.includes(category.icon) ? category.icon : "letter";
    category.updatedAt = Number.isFinite(category.updatedAt) ? category.updatedAt : 0;
    category.localTags = normalizeTagDefinitions(category.localTags);
    category.archiveOpen = Boolean(category.archiveOpen);
    category.autoArchiveCompleted = Boolean(category.autoArchiveCompleted);
    category.newTaskPosition = normalizeCategoryNewTaskPosition(category.newTaskPosition);
    category.titlePullEnabled = category.titlePullEnabled !== false;
    category.sorting = normalizeCategorySorting(category.sorting);
    category.tasks = normalizeTasks(category.tasks);
  });
  state.categoryFocusedTaskIds = normalizeCategoryFocusedTaskIds(state.categoryFocusedTaskIds, state.categories);
  const activeCategoryExists = state.categories.some(
    (category) => category.id === state.activeCategoryId
  );
  if (
    !activeCategoryExists &&
    state.activeCategoryId !== dueCategoryId &&
    state.activeCategoryId !== calendarCategoryId
  ) {
    state.activeCategoryId = state.categories[0].id;
  }
  return state;
}

function normalizeDsmTimelinePositions(positions, categories = []) {
  const categoryIds = new Set((categories || []).map((category) => category.id));
  if (!positions || typeof positions !== "object" || Array.isArray(positions)) return {};
  return Object.fromEntries(Object.entries(positions)
    .filter(([categoryId, position]) => categoryIds.has(categoryId) && Number.isFinite(Number(position)))
    .map(([categoryId, position]) => [categoryId, Math.max(0, Number(position))]));
}

function normalizeSyncMeta(syncMeta) {
  return {
    deletedTasks: normalizeTombstoneMap(syncMeta?.deletedTasks),
    deletedCategories: normalizeTombstoneMap(syncMeta?.deletedCategories),
    contentEdits: normalizeTombstoneMap(syncMeta?.contentEdits),
    categoryOrder: normalizeSyncMutationRecord(syncMeta?.categoryOrder)
  };
}

function normalizeTaskDrafts(taskDrafts, categories = appState.categories) {
  if (!taskDrafts || typeof taskDrafts !== "object" || Array.isArray(taskDrafts)) return {};

  const categoryIds = new Set((categories || []).map((category) => category.id));
  return Object.fromEntries(
    Object.entries(taskDrafts)
      .filter(([categoryId, value]) => categoryIds.has(categoryId) && typeof value === "string" && value)
  );
}

function normalizeCategoryFocusedTaskIds(categoryFocusedTaskIds, categories = appState.categories) {
  if (!categoryFocusedTaskIds || typeof categoryFocusedTaskIds !== "object" || Array.isArray(categoryFocusedTaskIds)) return {};

  return Object.fromEntries(
    (categories || [])
      .map((category) => {
        const taskId = categoryFocusedTaskIds[category.id];
        return typeof taskId === "string" && findTask(category.tasks || [], taskId) ? [category.id, taskId] : null;
      })
      .filter(Boolean)
  );
}

function normalizeTombstoneMap(tombstones) {
  if (!tombstones || typeof tombstones !== "object" || Array.isArray(tombstones)) return {};

  return Object.fromEntries(
    Object.entries(tombstones)
      .map(([id, value]) => [id, normalizeTombstoneRecord(value)])
      .filter(([id, record]) => typeof id === "string" && id && record)
  );
}

function normalizeTombstoneRecord(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return { at: value, by: "" };
  }

  if (!value || typeof value !== "object" || Array.isArray(value)) return null;

  const at = Number(value.at);
  if (!Number.isFinite(at) || at <= 0) return null;

  return {
    at,
    by: typeof value.by === "string" ? value.by : ""
  };
}

function normalizeSyncMutationRecord(value) {
  const record = normalizeTombstoneRecord(value);
  return record || { at: 0, by: "" };
}

function pruneSyncMeta(syncMeta) {
  return {
    deletedTasks: pruneTombstoneMap(syncMeta.deletedTasks),
    deletedCategories: pruneTombstoneMap(syncMeta.deletedCategories),
    contentEdits: pruneTombstoneMap(syncMeta.contentEdits),
    categoryOrder: normalizeSyncMutationRecord(syncMeta.categoryOrder)
  };
}

function pruneTombstoneMap(tombstones) {
  const cutoff = Date.now() - syncTombstoneRetentionMs;
  return Object.fromEntries(
    Object.entries(tombstones || {}).filter(([, record]) => record.at >= cutoff)
  );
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

function applyLocalFeatureManifestSeed() {
  if (!isLocalFeatureManifestSeedHost()) return;

  const existingIndex = appState.categories.findIndex(
    (category) => category.id === localFeatureManifestCategoryId || category.localOnlyFeatureManifest
  );
  const existingSeed = existingIndex >= 0 ? appState.categories[existingIndex] : null;

  const hadUserTasks = appState.categories
    .filter((category) => category.id !== localFeatureManifestCategoryId && !category.localOnlyFeatureManifest)
    .some((category) => countStoredTaskList(category.tasks || []) > 0);
  const seedCategory = createLocalFeatureManifestCategory();

  if (existingIndex >= 0) {
    appState.categories.splice(existingIndex, 1, seedCategory);
  } else {
    appState.categories.push(seedCategory);
  }

  if (!hadUserTasks || !appState.activeCategoryId || appState.activeCategoryId === existingSeed?.id) {
    appState.activeCategoryId = seedCategory.id;
    appState.focusedElement = { type: "task", taskId: seedCategory.tasks[0]?.id || "" };
  }

  appState = prepareStoredState(appState);
  persistLocalState(appState);
}

function refreshLocalFeatureManifestCategory() {
  if (!isLocalFeatureManifestSeedHost()) return;
  const existingIndex = appState.categories.findIndex(
    (category) => category.id === localFeatureManifestCategoryId || category.localOnlyFeatureManifest
  );
  const seedCategory = createLocalFeatureManifestCategory();
  if (existingIndex >= 0) {
    appState.categories.splice(existingIndex, 1, seedCategory);
  } else {
    appState.categories.push(seedCategory);
  }
}

function createLocalFeatureManifestCategory() {
  const now = localFeatureManifestSeedTimestamp;
  const task = (id, title, notes, subtasks = [], options = {}) =>
    createLocalFeatureManifestTask(id, title, notes, subtasks, now, options);
  const longNotes = (title, lines) => [
    `${title} long-widget fixture.`,
    "This seeded notes section intentionally exceeds the visible deck frame so scroll routing has to negotiate widget-frame height, widget-pane scroll, and deck-pane scroll.",
    ...Array.from({ length: lines }, (_, index) =>
      `Line ${String(index + 1).padStart(2, "0")}: oversized notes content for testing a second open task arriving in the deck frame.`
    )
  ].join("\n");

  return {
    id: localFeatureManifestCategoryId,
    name: "Feature Manifest",
    color: "#42c8bd",
    icon: "choreganizer-logo",
    updatedAt: now,
    localOnlyFeatureManifest: true,
    manifestSeedVersion: localFeatureManifestSeedVersion,
    localTags: normalizeTagDefinitions([
      { id: "manifest-tag-visual", name: "visual", color: "#8fb7ff", icon: "open-book" },
      { id: "manifest-tag-nav", name: "nav", color: "#42c8bd", icon: "lightning-bolt" },
      { id: "manifest-tag-mobile", name: "mobile", color: "#d98cff", icon: "person-torso" },
      { id: "manifest-tag-sync", name: "sync", color: "#f3b35b", icon: "thumbs-up" }
    ]),
    archiveOpen: false,
    autoArchiveCompleted: false,
    newTaskPosition: "beginning",
    titlePullEnabled: true,
    sorting: normalizeCategorySorting({ mode: "custom" }),
    tasks: normalizeTasks([
      task(
        "product-model",
        "Product model",
        longNotes("Product model", 32),
        [
          task("product-categories", "Categories and reserved views", "User categories are mutable. Due and Calendar are reserved aggregate views and stay read-only."),
          task("product-local-first", "Local-first persistence", "The app works from local state first, then reconciles optional authenticated cloud sync.")
        ],
        { favorite: true, tags: { local: ["sync"] } }
      ),
      task(
        "task-card-shell",
        "Task card shell",
        longNotes("Task card shell", 30),
        [
          task(
            "subject-row",
            "Subject row",
            "Owns checkbox, subject text/editor, collapsed inline pill-row pulltab, nest indicator, card chevron, and task context-menu button. All children share one row-height and vertical-centering contract. The three right-side controls use one compact fixed-width cluster whose CMB is anchored at the same near-border position in open and closed cards; the pulltab cannot displace it, and the nest/chevron gaps are tightened toward the CMB.",
            [
              task("subject-editing", "Subject editing", "Subject and Doc use the same content-editing engine for contenteditable setup, value/caret/selection offsets, insertion replacement, paste-safe plain-text persistence, and formatted static rendering. Subject selects single-line mode, preserving its display-text left edge, horizontal drag/overflow behavior, white-text/native-caret edit language, and far-right theme-color checkmark with no surrounding button surface. Doc selects multiline inline-document mode for plaintext and registered inline widgets. Both serialize safe inline hyperlinks as `[label](URL)`, render HTTP/HTTPS/mailto links as anchors, and use the same Ctrl/Cmd+K or task-CCM Insert → Link routine. Subject text never uses a truncation ellipsis; a non-collapsed selection retains native selection-handle ownership."),
              task("inline-document-model", "Doc inline-document model", "Doc is an ordered inline document containing plaintext and reusable inline-widget nodes. Inline widgets participate in the same document flow, caret/navigation, serialization, and static rendering contract as text while retaining widget-owned controls and state. Legacy `notes` field names, IDs, and DOM hooks remain compatibility internals during migration; they are not the product taxonomy."),
              task("inline-insertion-hook", "Inline slash-command palette", "Typing `/` from either the Subject or Doc inserts the literal slash and opens an editor-owned command palette aligned to that slash's monospace character and line grid. The editor retains caret ownership. Further text filters the registered link, audio recording, and shortcut commands; Up/Down changes the active row, Enter selects, and Escape dismisses without removing typed text. A selected command replaces the slash/query range through the shared content-replacement path. This palette is not a task CCM cascade, though CCM Insert may call the same command implementations."),
              task("location-shortcut-widget", "Location shortcut inline widget", "The slash palette's shortcut command creates a slash-delimited inline widget whose readable address is derived from category and nested task subjects (`#/category/task/subtask`). Its spawn control opens the native mobile share sheet for home-screen/bookmark workflows, downloads a Windows Internet Shortcut (`.url`) on desktop, and falls back to copying the URL. Opening that hash route selects the addressed category, opens its ancestor chain, and focuses the destination task. A terminal backslash closes/escapes the serialized inline-widget instruction."),
              task("terminal-grid-layout", "Terminal-grid layout system", "Design direction: every text-bearing interface establishes a local monospace character/line grid from its font metrics. Text, icons, controls, gaps, and row heights should occupy explicit grid cells rather than visually estimated spacing. The Doc slash palette and general CCM rows implement this contract first. A later app-wide pass must migrate Subject-row checkbox/text/control placement, TabMenus, DTPW, task metadata, and remaining controls without changing DSM's continuous outer geometry."),
              task("inline-pill-row", "Inline pill-row pulltab", "Collapsed cards show compact inline tags after the subject. Minimum width equals the first pill. It can be pulled out, scrolled, and retracted.")
            ],
            { tags: { local: ["visual", "mobile"] } }
          ),
          task(
            "tabmenu-system",
            "TabMenu and TMMs",
            "Expanded tasks use a TabMenu. Pin/favorite are front toggles. Ordered TabMenuMembers include Doc, datetime, tags, selected tags, and add-member. The TMHR owns the horizontal theme seam above the widget frame; that rule paints beneath the active TMH and its one-pixel background mask so the selected header opens cleanly into the frame without modifying widget-frame structure or DSM geometry.",
            [
              task("tabmenu-static-edit", "Static and edit states", "Arrowing through headers switches the front static widget. Enter promotes the active member into edit mode; Esc exits edit mode."),
              task("tabmenu-add-member", "Add-member tab", "The final plus member opens an add-new widget. Current available added member type is Doc; future types should join the same TMM array.")
            ],
            { tags: { local: ["nav", "visual"] } }
          ),
          task(
            "widget-frame",
            "Widget frame",
            longNotes("Widget frame", 34),
            [
              task("widget-scroll", "Widget scroll", "Open task widgets own internal scroll positions keyed by task and widget context (notes section, datetime, tags, or add-member). DSM routes gesture delta through widget scrolling, rooted frame-height change, and deck travel as ordered transactions on one canonical timeline. Changing the active widget saves the outgoing context, rebuilds the task segment, and canonically restores the incoming context without transferring its scroll distance into collapse or deck travel. During notes Up/Down caret navigation, browser-native caret reveal scrolling is treated as DSM input: the shared slot scroll handler compares physical scrollTop with the timeline-projected value, maps the actual value back into that task's widget-scroll segment, and reprojects immediately. Reconciliation is clamped to the widget-scroll segment so caret movement cannot collapse the frame or travel the deck. The notes panel owns a shared 1px stable bottom inset applied to both the static renderer and line-snapped editor, eliminating Chromium's fractional final-caret scroll while keeping widget height identical across edit-mode transitions."),
              task("frame-fit-cap", "Frame fit cap", "The maximum frame height is the visible deck-frame height minus the task's non-widget metadata height. On mobile this measurement uses the card surface rather than the child tree, so a fully expanded root card occupies the complete available visual frame regardless of its initial bottom position.")
            ],
            { tags: { local: ["visual"] } }
          )
        ],
        { notesOpen: true, childrenOpen: true, pinned: true, tags: { local: ["visual"] } }
      ),
      task(
        "datetime-picker-widget",
        "Datetime picker widget",
        longNotes("Datetime picker widget", 28),
        [
          task("datetime-strings", "Date/time string rows", "Start and end rows expose date and time checkboxes. Date is required when time is active. End datetime can auto-adjust to start+1h."),
          task("calendar-view", "Calendar view", "Calendar has stable month height, theme-selected date/range visuals, dotted today indicator, and horizontal swipe/index month navigation. Horizontal month paging is calendar-owned so vertical gestures remain available to DSM. Incoming preview grids are sized to the live calendar grid before movement begins, so their row heights already match the destination frame throughout the transition."),
          task("nest-datetime-memory", "Local nest datetime memory", "Each immediate nest remembers the last adjusted coherent datetime, allowing chronological entry without repeatedly scrolling back.")
        ],
        { dueDate: getTodayDateValue(), dueTime: "09:00", endTime: "10:00", tags: { local: ["nav"] } }
      ),
      task(
        "tags-and-color-icon-picker",
        "Tags and CIPW",
        longNotes("Tags and CIPW", 26),
        [
          task("tag-picker-widget", "Tag picker widget", "TPW has local and global tag columns. The first selected tag replaces the empty tags header."),
          task("color-icon-picker", "Color/icon picker widget", "CIPW supports color tiles, icon tiles, keyboard navigation, and a context-style custom color gradient.")
        ],
        { tags: { local: ["visual"] } }
      ),
      task(
        "navigation-and-asvb",
        "Focus and navigation",
        "Arrow navigation is pervasive and scoped. Task-deck navigation and manual scrolling both target the same canonical DSM timeline and geometry projection; navigation uses a short eased transition so state changes remain visually legible.",
        [
          task("vertical-navigation", "Vertical navigation", "Up/down navigates visible deck elements, archive bars, and add-task boxes with a generous inter-card buffer."),
          task("horizontal-navigation", "Horizontal navigation", "Left/right controls expansion, TMM ribbon movement, category rail jumps, and nested visibility according to focused context."),
          task("editing-guard", "Editing guard", "Global hotkeys and parent navigation do not steal keys while an editable surface owns input.")
        ],
        { favorite: true, tags: { local: ["nav"] } }
      ),
      task(
        "deck-state-machine",
        "Deck State Machine (DSM)",
        "DSM is the canonical geometry controller for the complete visible task tree. A persisted per-category timeline position, current task structure, widget measurements, and frame thresholds are sufficient to reconstruct root-card and subtask positions, widget heights, and widget scroll offsets after reload, rerender, resize, direct navigation, or reversal. Physical scrollTop is an output of projection rather than the source of truth.",
        [
          task(
            "dsm-canonical-timeline",
            "Canonical timeline and projection",
            "Each visible task, at any nesting depth, owns consecutive widget-scroll, frame-collapse, and minimized-travel distances in document order. A parent's owned height ends at the next visible descendant or sibling card instead of swallowing its descendant subtree. Projection clamps the stored category position to the current model, derives every open widget's scrollTop and frame height, derives minimized task travel, and then writes the physical deck position. Geometry therefore renders correctly from an arbitrary stored position without replaying prior gesture history. Widget scroll is task-and-context-specific rather than a transferable category offset. Before an active-widget change, open/close, or other structural in-task mutation changes a top-rooted task's timeline segments, DSM saves the outgoing widget context and rebases the stored position to that task's rooted segment start. Card-state IWS settle and left/right keyboard expansion both use this same rebase before mutating task geometry. After rebuilding, DSM adds only the incoming widget context's saved scroll distance. The metadata/subject row therefore stays rooted, while stale scroll from a removed or different widget can never become collapse or deck travel. Subtask arrow navigation targets its own canonical segment rather than applying a physical-scroll fallback. This shared model-transition path applies on desktop and mobile. Timeline positions are local view state and are excluded from cloud domain state."
          ),
          task(
            "dsm-phase-one",
            "Phase 1: top-rooted geometry",
            "Phase 1 has one height-change root: the top frame threshold. Tasks below the threshold remain at maximum widget height and travel through the frame without pre-collapse. At the threshold, an open task becomes top-rooted and keeps its owned top half-gap aligned there. Gesture delta first scrolls widget content when content can move in that direction; subsequent delta reduces the widget frame linearly from maximum to minimum while the metadata header remains the stable leading section. Only after minimum height is reached may further delta move the task above the threshold. Reverse movement follows the exact inverse path: minimized tasks return to the threshold, expand linearly while rooted, then travel through the frame at maximum height. Tasks above the frame are minimized; tasks below it are maximized."
          ),
          task(
            "dsm-phase-two-contract",
            "Phase 2 contract (not implemented)",
            "Phase 2 retains the Phase 1 top root and adds a bottom-frame-threshold root. A bottom-rooted task keeps its owned bottom half-gap aligned to the bottom threshold while delta changes widget height, allowing entry and exit with the bottom boundary intact. Phase 2 is explicitly future behavior; the current implementation is Phase 1 and must not simulate lower-frame pre-collapse."
          ),
          task(
            "dsm-desktop-input",
            "Desktop input and navigation",
            "Wheel/trackpad scrolling enters DSM as normalized timeline delta. A top-rooted widget consumes compatible internal scroll before collapse or travel. Up/down arrow navigation resolves a target on the same timeline and animates quickly with easing through the same projection path rather than jumping via a separate scroll mechanism. The maximum timeline position is capped at the last root task's rooted/minimized state, so the bottommost task cannot disappear above the top threshold."
          ),
          task(
            "dsm-mobile-frame",
            "Mobile fixed-header frame",
            "Mobile uses the visible deck frame below a permanently visible category-title/header block. The mobile top-root threshold is always the bottom edge of that fixed header, exactly as desktop uses its fixed deck-frame top. The header never opens, closes, translates, or responds to deck gestures. There is no CTPT reveal threshold, top buffer, leading runway, or pull-state geometry. Mobile maximum widget height is measured from the fixed threshold to the visual deck bottom using the root card surface's non-widget height plus the task item's owned top and bottom half-gaps. A maximum-height task therefore fills the usable frame while keeping both half-gaps and the complete bottom border visible. Mobile indent horizontal alignment state (IHAS) normally follows the canonical top-rooted task. A focused task overrides that owner whenever any part of its own card surface intersects the visible deck stage, and retains priority through partial entry and exit. Priority releases only after the focused card completely leaves the stage, at which point ownership returns to the canonical top-root task. When no focused override exists, top-root ownership stays fixed throughout widget-scroll and rooted height-change segments, then transfers exactly when the previous task enters minimized travel. When the native keyboard changes the visual viewport during tapped notes editing, DSM first rebuilds against the reduced frame, then measures the caret in viewport coordinates. If the caret is below the keyboard-safe bottom margin, the occluded distance is submitted through the normal DSM timeline-delta path until the caret is visible; widget scroll, frame change, and deck travel therefore retain normal transaction ordering. The ordinary mobile deck has no fixed bottom padding; only temporary keyboard or deferred-collapse compensation may add it."
          ),
          task(
            "dsm-mobile-touch",
            "Mobile touch arbitration",
            "A shared touch-ownership classifier separates deferred deck selection, delayed text focus, native widget interaction, calendar paging, and indexed-wheel gestures. Task/STTB/ATTB selection and navigation candidates suppress pointer-down focus and activate on finger-up only when the gesture's maximum displacement and final down-to-up displacement both remain below the shared tap threshold; a missing intermediate move event therefore cannot turn a scroll release into selection, and pointer/touch cancellation never activates anything. The document-level delayed-focus path uses this same gate before focusing STTB, ATTB, task-title, or notes text targets, so it cannot bypass deck gesture classification. Calendar date selection uses the same displacement gate: any vertical or horizontal scroll-intent movement precludes selecting the date under the release point, while horizontal calendar gestures may page the month. Selecting a different task explicitly releases an active STTB textbox. Widget controls and editable notes retain native tap/caret behavior because DSM does not cancel their touchstart; once a vertical widget gesture crosses the threshold, DSM owns its movement and may cross the widget-scroll boundary while the finger remains down. An IWS owns pointer/touch movement only while its parent editing context is active; otherwise the gesture remains available to DSM."
          ),
          task(
            "dsm-mobile-glide",
            "Mobile glide inertia",
            "Finger movement records a smoothed timeline velocity. On release, velocity launches a requestAnimationFrame glide with configurable minimum/maximum launch velocity, smoothing, distance multiplier, per-frame friction, stop velocity, and maximum duration. All glide ticks use the normal DSM projection. Widget inertial ownership is decided from the gesture's starting position and direction: a gesture that begins inside the widget-scroll segment clamps its final tick to the reached top/bottom boundary and discards remaining velocity. A subsequent gesture beginning at that already-reached boundary is no longer constrained by the prior widget transaction and regains normal inertial glide through frame/deck geometry. Manual finger-held delta may cross a boundary in the original gesture. A new touch or wheel input cancels an active glide."
          ),
          task(
            "dsm-debug-reporting",
            "DSM debugging and bug reports",
            "Alt+B opens the local bug-report path and DSM is a selectable affiliation. The dialog visibly displays the version of the JavaScript currently running, and that same appVersion is embedded in the saved report so stale clients are immediately identifiable. The shortcut captures focused-notes caret geometry before the report dialog takes focus, storing its viewport x/y rectangle, notes-editor rectangle, task/section identity, selection-collapse state, outer widget scroll dimensions, and the notes contenteditable's own fractional scrollLeft/scrollTop, scroll/client dimensions, and computed overflow modes. Caret geometry and both scroll layers are part of every ordinary DSM frame. Document-level notes ownership detects Up/Down navigation from the editor, rendered content, or their shared content-editor surface. Each keydown and keyup appends a full DSM frame (`caret-navigation-keypress` and `caret-navigation-keyrelease`). While the key lifecycle is active, every intervening widget-bound/layout projection is retained as `caret-navigation-layout`, including release-triggered layout work. Browser caret-reveal scroll reconciliation is recorded as `caret-navigation-scroll-reconcile`, showing the physical-to-canonical delta. All use the same rolling 24-frame history. Layout-affiliated reports additionally retain 32 subpixel subject-edit frames spanning pre-mutation, installed DOM, focus/caret, settled layout, finish, restore and rerender. Alt+B preserves the active editing frame before dialog focus causes blur. These frames include computed grid, box-model, alignment, typography and overflow values for every subject-to-widget boundary element plus their relative vertical deltas and DSM/deck positions."
          )
        ],
        { childrenOpen: true, tags: { local: ["nav", "mobile", "visual"] } }
      ),
      task(
        "category-rail-and-title",
        "Category rail and title row",
        "The category rail aligns expanded and collapsed layouts, supports reordering, selected-category opening visuals, mobile pull-tabs, and category-level pilltabs.",
        [
          task("category-rail-mobile", "Mobile category ribbon", "Mobile ribbon contains the add-category pulltab, tile rail, chevron, and context-menu button with independent layered scrolling behavior."),
          task("category-title-pilltabs", "Category title pilltabs", "Sorting and preferences panels descend from category-title pilltabs and reserve vertical space instead of floating over the deck.")
        ],
        { tags: { local: ["mobile", "visual"] } }
      ),
      task(
        "task-operations",
        "Task operations",
        "Creation, completion, archiving, moving, copying, pinning, and favorites all operate on the nested task tree while preserving focus and local view memory.",
        [
          task("task-creation", "Task creation", "ATTB/STTB support blank subjects and a two-state enter-mode indexed selector: keep focus in textbox or jump to the new task."),
          task("archives", "Archives", "Each deck/nest has its own archive bucket with an arrow-navigable indicator bar."),
          task("moving-reordering", "Moving and reordering", "Tasks and categories use reordering caret/toolbar feedback, conveyor animation, and keyboard or mobile controls."),
          task("task-maximize", "Task maximize", "The task CCM toggles a full-window task view for root tasks or subtasks. The selected task keeps its existing subject, TMHR, and widget-frame hierarchy, becomes fully top- and bottom-rooted, and is the only focusable deck item. A maximized subtask's hidden ancestor chain remains non-inert only as a containment path, while the subtask explicitly regains pointer ownership; ancestor cards and sibling branches remain unavailable. Category chrome, the desktop title/ATTB frame, and the mobile category ribbon/title frame are hidden. DSM freezes and later restores the category timeline; vertical input is consumed only by the maximized task's widget frame, including at its scroll limits, and short widget content leaves task-owned blank space below it.")
        ],
        { tags: { local: ["nav"] } }
      ),
      task(
        "mobile-interactions",
        "Mobile-specific interaction layer",
        "Mobile has context-menu task actions, horizontal tier reorientation, category title pulltab, inline pill-row pulltabs, and touch-oriented indexed wheel selectors.",
        [
          task("horizontal-reorientation", "Horizontal task reorientation", "Mobile IHAS removes unused left nesting buffer. Its default owner is the canonical DSM top-root task. If the focused task's own card surface intersects the visible stage, that task receives priority and keeps it through partial entry/exit until its card is completely outside the stage. The system then returns ownership to the canonical top-root task. Without a focused override, IHAS remains locked through widget scrolling and rooted frame-height changes and transfers at the minimized-travel boundary."),
          task("indexed-wheel-selector", "Indexed wheel selector", "IWS supports touch drag, pointer drag, arrow indexing, finite/cyclic modes, icon-only values, and slab variants. IWS manipulation is conditional on its owning editing context: an ATTB/STTB enter IWS requires its textbox to own focus, while DTPW datetime-string IWS controls require DTPW edit mode. Inactive IWS surfaces do not intercept scrolling. A mobile tap anywhere in static DTPW promotes it to edit mode only after passing the shared tap classifier; checkbox and tap-toggle taps also perform their control action, while tapping a datetime-string IWS focuses that string without indexing it. Once enabled, an IWS gesture is exclusively IWS-owned and cannot move or launch DSM. The task card-state control is a finite icon-only IWS ordered closed/down-chevron, open/up-chevron, maximized/diagonal-expand. On desktop and mobile, tap/click alternates only closed and open, while a maximized tap restores open. Maximize is excluded from the tap cycle and requires deliberate IWS pulling/indexing. Drag previews while indexing and commits the corresponding shared DSM/full-window transaction only on settle."),
          task("mobile-context-menus", "Mobile context menus", "Task and category context menus anchor to their ellipsis buttons, float above content, and dismiss when their menu family loses focus. Cascades inherit a left/right opening direction from the side of the viewport that generated their parent menu, then reverse only when the preferred side lacks room. On touch, submenu opening is tap-owned; synthetic pointerover and focus transitions cannot pre-open a branch and make the same tap toggle it closed. The mobile global Settings cascade includes Report bug, which opens the same rolling-history diagnostic path as Alt+B. Opening or manipulating a task menu from active mobile notes synchronizes content and the task/section caret without blurring, disabling, or rerendering the editor. Menu and submenu pointer-down suppress native focus transfer while click actions still execute, preserving the live caret/selection as insertion context and allowing the first CMB tap to remain open.")
        ],
        { tags: { local: ["mobile"] } }
      ),
      task(
        "find-hotkeys-settings",
        "Find, hotkeys, and settings",
        "Find searches all result types, highlights each occurrence, keeps search text editable while hit focus moves, and can start with favorites. Settings and hotkeys are scrollable dialogs.",
        [
          task("find-menu", "Find menu", "Results are grouped by categories, subjects, content, and tags. Enter jumps to the focused hit; content hits expand and highlight notes."),
          task("hotkeys", "Hotkeys", "Hotkeys can be remapped and are ignored while editing content unless explicitly scoped to that editor."),
          task("settings", "Settings", "Settings includes development utilities, UI scale, debug overlays, and category/task behavior preferences.")
        ]
      ),
      task(
        "to-implement",
        "To implement",
        "Explicit backlog items that are specified but not yet implemented.",
        [
          task("todo-datetime-shared-text-editor", "Align DTPW datetime strings to shared text editor", "Migrate DTPW datetime strings to the same custom text-editing engine currently shared by Subject and Notes, while retaining datetime-specific segmentation and IWS behavior.")
        ]
      ),
      task(
        "local-bug-reports",
        "Local bug reports",
        "Locally marked UI bug snapshots. Each entry stores code, summary, affiliation, and timestamp for filesystem-backed report lookup.",
        createLocalBugReportManifestTasks(task),
        { childrenOpen: true, tags: { local: ["sync"] } }
      ),
      task(
        "persistence-sync",
        "Persistence, backup, and sync",
        "State is local-first, backed up locally, then optionally merged with Firestore using mutation timestamps, tombstones, content-edit records, and category-order records.",
        [
          task("local-state", "Local state", "Local storage keeps the app usable offline and preserves view state, drafts, hotkeys, and debug preferences."),
          task("cloud-sync", "Cloud sync", "Cloud state excludes local-only view details and reconciles task/category changes by stable IDs and mutation metadata."),
          task("snapshots", "Snapshots", "Local snapshot import/export provides user-controlled backup and restore.")
        ],
        { tags: { local: ["sync"] } }
      )
    ])
  };
}

function createLocalBugReportManifestTasks(taskFactory) {
  const reports = normalizeLocalBugReports(appState.localBugReports);
  if (reports.length === 0) {
    return [
      taskFactory(
        "bug-report-empty",
        "No bug snapshots marked yet",
        "Use the global context menu or Alt+B to create a local bug snapshot."
      )
    ];
  }

  return reports.map((report) =>
    taskFactory(
      `bug-report-${report.code.toLowerCase().replace(/[^a-z0-9]+/gu, "-")}`,
      `${report.code} - ${report.description || "(no summary)"}`,
      [
        `code: ${report.code}`,
        `affiliation: ${report.affiliation}`,
        `created: ${report.createdAt}`,
        "",
        report.description || "(no summary)"
      ].join("\n")
    )
  );
}

function createLocalFeatureManifestTask(id, title, notes, subtasks = [], now = Date.now(), options = {}) {
  const content = String(notes || "");
  const task = {
    id: `manifest-${id}`,
    title,
    dueDate: options.dueDate || "",
    dueTime: options.dueTime || "",
    endDate: options.endDate || options.dueDate || "",
    endTime: options.endTime || "",
    endAutoAdjust: true,
    notes: content,
    tabMenuMembers: normalizeTaskTabMenuMembers({
      notes: content,
      tabMenuMembers: [
        { id: "datetime", type: "datetime", title: "datetime" },
        { id: "tag", type: "tag", title: "tags" },
        { id: "add", type: "add", title: "add" }
      ]
    }),
    notesOpen: Boolean(options.notesOpen),
    notesFieldOpen: true,
    childrenOpen: Boolean(options.childrenOpen),
    lastFocusedChildTaskId: "",
    lastEditedContent: "subject",
    activeTaskMenu: "notes",
    lastContentCaret: 0,
    tags: normalizeTaskTags(options.tags),
    pinned: Boolean(options.pinned),
    favorite: Boolean(options.favorite),
    completed: false,
    archived: false,
    archiveOpen: false,
    createdAt: now,
    updatedAt: now,
    subtasks
  };

  return task;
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
    respectNestingBoundaries: true,
    uiDebug: false,
    debugElements: createDefaultDebugElements(),
    uiScale: defaultUiScale,
    hotkeys: createDefaultHotkeys(),
    focusedElement: { type: "task", taskId: "" },
    categoryFocusedTaskIds: {},
    calendarDate: getTodayDateValue(),
    globalTags: [],
    customPaletteColors: [],
    taskDrafts: {},
    newTaskEnterMode: "focusTask",
    nestDateTimeMemory: {},
    localBugReports: [],
    dsmTimelinePositions: {},
    syncMeta: normalizeSyncMeta(),
    activeCategoryId: firstCategoryId,
    categories: [
      {
        id: firstCategoryId,
          name: "Today",
          color: "#42c8bd",
          icon: "letter",
          updatedAt: Date.now(),
          localTags: [],
        autoArchiveCompleted: false,
        tasks: normalizeTasks(legacyTasks)
      },
      {
        id: createId(),
          name: "Work",
          color: "#f3b35b",
          icon: "briefcase",
          updatedAt: Date.now(),
          localTags: [],
        autoArchiveCompleted: false,
        tasks: []
      },
      {
        id: createId(),
          name: "Home",
          color: "#8fb7ff",
          icon: "letter",
          updatedAt: Date.now(),
          localTags: [],
        autoArchiveCompleted: false,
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
    respectNestingBoundaries: true,
    uiDebug: false,
    debugElements: createDefaultDebugElements(),
    hotkeys: createDefaultHotkeys(),
    focusedElement: { type: "task", taskId: "" },
    categoryFocusedTaskIds: {},
    globalTags: [],
    customPaletteColors: [],
    taskDrafts: {},
    nestDateTimeMemory: {},
    localBugReports: [],
    dsmTimelinePositions: {},
    syncMeta: normalizeSyncMeta(),
    activeCategoryId: firstCategoryId,
    categories: [
      {
        id: firstCategoryId,
          name: "Today",
          color: "#42c8bd",
          icon: "letter",
          updatedAt: Date.now(),
          localTags: [],
        autoArchiveCompleted: false,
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
    (state.respectNestingBoundaries === undefined || typeof state.respectNestingBoundaries === "boolean") &&
    (state.uiDebug === undefined || typeof state.uiDebug === "boolean") &&
    (state.debugElements === undefined ||
      (state.debugElements &&
        typeof state.debugElements === "object" &&
        !Array.isArray(state.debugElements) &&
        Object.values(state.debugElements).every((value) => typeof value === "boolean"))) &&
    (state.uiScale === undefined ||
      (Number.isFinite(state.uiScale) &&
        state.uiScale >= minUiScale &&
        state.uiScale <= maxUiScale)) &&
    (state.hotkeys === undefined ||
      (state.hotkeys &&
        typeof state.hotkeys === "object" &&
        !Array.isArray(state.hotkeys) &&
        Object.values(state.hotkeys).every((value) => typeof value === "string"))) &&
    (state.focusedElement === undefined ||
      (state.focusedElement &&
        typeof state.focusedElement === "object" &&
        !Array.isArray(state.focusedElement) &&
        (state.focusedElement.type === undefined || ["crControl", "category", "categoryTitleControl", "task", "subtaskInput", "taskInput", "archive"].includes(state.focusedElement.type)) &&
        (state.focusedElement.taskId === undefined || typeof state.focusedElement.taskId === "string"))) &&
    (state.activeTaskId === undefined || typeof state.activeTaskId === "string") &&
    (state.categoryFocusedTaskIds === undefined ||
      (state.categoryFocusedTaskIds &&
        typeof state.categoryFocusedTaskIds === "object" &&
        !Array.isArray(state.categoryFocusedTaskIds) &&
        Object.values(state.categoryFocusedTaskIds).every((value) => typeof value === "string"))) &&
    (state.calendarDate === undefined || isDateValue(state.calendarDate)) &&
    (state.globalTags === undefined || Array.isArray(state.globalTags)) &&
    (state.customPaletteColors === undefined || Array.isArray(state.customPaletteColors)) &&
    (state.taskDrafts === undefined ||
      (state.taskDrafts &&
        typeof state.taskDrafts === "object" &&
        !Array.isArray(state.taskDrafts) &&
        Object.values(state.taskDrafts).every((value) => typeof value === "string"))) &&
    (state.newTaskEnterMode === undefined || newTaskEnterModes.includes(state.newTaskEnterMode)) &&
    (state.nestDateTimeMemory === undefined ||
      (state.nestDateTimeMemory &&
        typeof state.nestDateTimeMemory === "object" &&
        !Array.isArray(state.nestDateTimeMemory))) &&
    (state.localBugReports === undefined ||
      (Array.isArray(state.localBugReports) &&
        state.localBugReports.every((report) =>
          report &&
          typeof report.code === "string" &&
          typeof report.description === "string" &&
          typeof report.affiliation === "string" &&
          typeof report.createdAt === "string"
        ))) &&
    (state.dsmTimelinePositions === undefined ||
      (state.dsmTimelinePositions &&
        typeof state.dsmTimelinePositions === "object" &&
        !Array.isArray(state.dsmTimelinePositions) &&
        Object.values(state.dsmTimelinePositions).every((value) => Number.isFinite(value) && value >= 0))) &&
    (state.syncMeta === undefined ||
      (state.syncMeta &&
        typeof state.syncMeta === "object" &&
        !Array.isArray(state.syncMeta) &&
        (state.syncMeta.deletedTasks === undefined ||
          (state.syncMeta.deletedTasks &&
            typeof state.syncMeta.deletedTasks === "object" &&
            !Array.isArray(state.syncMeta.deletedTasks))) &&
        (state.syncMeta.deletedCategories === undefined ||
          (state.syncMeta.deletedCategories &&
            typeof state.syncMeta.deletedCategories === "object" &&
            !Array.isArray(state.syncMeta.deletedCategories))) &&
        (state.syncMeta.contentEdits === undefined ||
          (state.syncMeta.contentEdits &&
            typeof state.syncMeta.contentEdits === "object" &&
            !Array.isArray(state.syncMeta.contentEdits))) &&
        (state.syncMeta.categoryOrder === undefined ||
          (state.syncMeta.categoryOrder &&
            typeof state.syncMeta.categoryOrder === "object" &&
            !Array.isArray(state.syncMeta.categoryOrder) &&
            (state.syncMeta.categoryOrder.at === undefined || Number.isFinite(state.syncMeta.categoryOrder.at)) &&
            (state.syncMeta.categoryOrder.by === undefined || typeof state.syncMeta.categoryOrder.by === "string"))))) &&
    Array.isArray(state.categories) &&
    state.categories.length > 0 &&
    state.categories.every((category) => {
      return (
            typeof category.id === "string" &&
            typeof category.name === "string" &&
            typeof category.color === "string" &&
            (category.icon === undefined || categoryIconOptions.includes(category.icon)) &&
            (category.updatedAt === undefined || Number.isFinite(category.updatedAt)) &&
            (category.localTags === undefined || Array.isArray(category.localTags)) &&
            (category.autoArchiveCompleted === undefined || typeof category.autoArchiveCompleted === "boolean") &&
            (category.newTaskPosition === undefined || categoryNewTaskPositions.includes(category.newTaskPosition)) &&
            (category.titlePullEnabled === undefined || typeof category.titlePullEnabled === "boolean") &&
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

function isEndDateTimeValid(startDate, startTime, endDate, endTime) {
  if (!startDate || !endDate) return true;
  if (endDate !== startDate) return endDate > startDate;
  if (!startTime || !endTime) return true;
  return endTime >= startTime;
}

function formatTaskCardDate(dateValue) {
  const [year, month, day] = dateValue.split("-").map(Number);
  const currentYear = new Date().getFullYear();
  return `${day} ${monthNames[month - 1].toLowerCase()}${year === currentYear ? "" : ` ${formatShortYear(year)}`}`;
}

function formatTaskCardTime(timeValue) {
  const { hour, minute } = parseTimeValue(timeValue);
  const exactHour = minute === 0;
  return appState.use24HourTime
    ? `${toTwoDigits(hour)}${exactHour ? "h" : `:${toTwoDigits(minute)}`}`
    : `${hour % 12 || 12}${exactHour ? "" : `:${toTwoDigits(minute)}`}${hour >= 12 ? "p" : "a"}`;
}

function formatTaskCardDateTime(dateValue, timeValue = "") {
  const dateText = formatTaskCardDate(dateValue);
  if (!timeValue) return dateText;
  const timeText = formatTaskCardTime(timeValue);
  return `${dateText} ${timeText}`;
}

function renderTaskDateTimePillContent(element, dueDate, dueTime = "", endDate = "", endTime = "") {
  element.replaceChildren();
  element.classList.toggle("datetime-pill-has-content", Boolean(dueDate));
  if (!dueDate) {
    element.setAttribute("aria-label", "Unspecified date and time");
    element.innerHTML = iconSvg("calendar");
    return;
  }

  element.removeAttribute("aria-label");
  const validEnd = endDate && isEndDateTimeValid(dueDate, dueTime, endDate, endTime);
  const compactSameDayRange =
    validEnd &&
    endDate === dueDate &&
    dueTime &&
    endTime &&
    dueTime !== endTime;
  if (compactSameDayRange) {
    element.append(document.createTextNode(
      `${formatTaskCardDate(dueDate)} ${formatTaskCardTime(dueTime)}-${formatTaskCardTime(endTime)}`
    ));
    return;
  }

  element.append(document.createTextNode(formatTaskCardDateTime(dueDate, dueTime)));
  if (validEnd) {
    const rangeArrow = document.createElement("strong");
    rangeArrow.className = "due-date-range-arrow";
    rangeArrow.textContent = "\u2192";
    element.append(rangeArrow, document.createTextNode(formatTaskCardDateTime(endDate, endTime)));
  }
}

function renderInlineDateTimePillContent(element, dueDate, dueTime = "", endDate = "", endTime = "") {
  element.replaceChildren();
  element.classList.toggle("datetime-pill-has-content", Boolean(dueDate));
  if (!dueDate) {
    element.setAttribute("aria-label", "Unspecified date and time");
    element.innerHTML = iconSvg("calendar");
    return;
  }

  element.removeAttribute("aria-label");
  const compactDate = formatTaskCardDate(dueDate).replace(/\s+/g, "");
  element.append(document.createTextNode(compactDate));
  if (dueTime || (endDate && isEndDateTimeValid(dueDate, dueTime, endDate, endTime))) {
    element.insertAdjacentHTML("beforeend", iconSvg("clock", "inline-date-clock"));
  }
}

function renderDateTimePillContentForAnchor(element, dueDate, dueTime = "", endDate = "", endTime = "") {
  if (element?.classList?.contains("inline-date-pill") || element?.closest?.(".collapsed-subject-pill-meta")) {
    renderInlineDateTimePillContent(element, dueDate, dueTime, endDate, endTime);
    return;
  }
  renderTaskDateTimePillContent(element, dueDate, dueTime, endDate, endTime);
}

function getInlineTagRowInitialWidth(task) {
  if (!task?.dueDate) return 24;

  const compactDate = formatTaskCardDate(task.dueDate).replace(/\s+/g, "");
  const hasClock = Boolean(task.dueTime || (
    task.endDate && isEndDateTimeValid(task.dueDate, task.dueTime, task.endDate, task.endTime)
  ));
  const textWidth = getApproximateTextWidth(compactDate, "700 0.68rem system-ui");
  const pillHorizontalPadding = 12;
  const clockWidth = hasClock ? 15 : 0;
  const pillBorderWidth = 2;
  const frameBorderAllowance = 2;
  return Math.ceil(textWidth + pillHorizontalPadding + clockWidth + pillBorderWidth + frameBorderAllowance);
}

function abbreviateInlineTagName(tagName) {
  const words = String(tagName || "")
    .trim()
    .split(/[\s_-]+/)
    .filter(Boolean);
  if (!words.length) return "";
  if (words.length === 1) return words[0].slice(0, 2).toLowerCase();
  return words.map((word) => word[0]).join("").slice(0, 3).toLowerCase();
}

function retractInlineTagRow(taskItem) {
  const inlineTags = taskItem?.querySelector?.(".inline-tag-row");
  if (!inlineTags) return;
  const minWidth = getInlineTagRowMinWidth(inlineTags);
  inlineTags.scrollTo({ left: 0, behavior: "smooth" });
  inlineTags.style.setProperty("--inline-tag-row-width-current", `${minWidth}px`);
  syncInlineTagRowWidthVariable(inlineTags, minWidth);
}

function getRenderedInlineTagRowWidth(task, row, minWidth) {
  const taskId = task?.id || "";
  const metrics = taskId ? inlineTagRowMetrics.get(taskId) : null;
  const modelWidth = Number(task?.inlineTagRowWidth);
  const hasRememberedWidth = Number.isFinite(modelWidth) || Number.isFinite(metrics?.width);
  const rememberedWidth = Math.max(
    minWidth,
    Number.isFinite(modelWidth) ? modelWidth : 0,
    metrics?.width || 0
  );
  const measuredContentWidth = getInlineTagRowContentWidth(row);
  const contentWidth = Math.max(minWidth, measuredContentWidth, metrics?.contentWidth || 0, rememberedWidth);
  const limits = getInlineTagRowWidthLimits(row, { minWidth, contentWidth });
  const contentGrowth = Math.max(0, contentWidth - (metrics?.contentWidth || contentWidth));
  const baseWidth = hasRememberedWidth ? rememberedWidth + contentGrowth : limits.max;
  const nextWidth = Math.round(Math.max(minWidth, Math.min(limits.max, baseWidth)));
  return nextWidth;
}

function rememberInlineTagRowMetrics(row, width = getInlineTagRowWidth(row)) {
  const taskId = row?.closest?.(".task-item")?.dataset?.id;
  if (!taskId) return;
  const nextWidth = Math.round(Math.max(getInlineTagRowMinWidth(row), width || 0));
  inlineTagRowMetrics.set(taskId, {
    width: nextWidth,
    contentWidth: getInlineTagRowContentWidth(row)
  });
  const category = getTaskCategoryFromElement(row);
  const task = findTask(category?.tasks || [], taskId);
  if (task) task.inlineTagRowWidth = nextWidth;
}

function rememberInlineTagRowMetricsForTask(taskId) {
  if (!taskId) return;
  const taskItem = list?.querySelector?.(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  const inlineTags = taskItem?.querySelector?.(".inline-tag-row");
  if (inlineTags) rememberInlineTagRowMetrics(inlineTags);
}

function growInlineTagRowToContent(taskId) {
  if (!taskId) return;
  const taskItem = list?.querySelector?.(`.task-item[data-id="${CSS.escape(taskId)}"]`);
  const inlineTags = taskItem?.querySelector?.(".inline-tag-row");
  if (!inlineTags) return;
  const metrics = inlineTagRowMetrics.get(taskId);
  const contentWidth = getInlineTagRowContentWidth(inlineTags);
  const previousContentWidth = metrics?.contentWidth || contentWidth;
  const contentGrowth = Math.max(0, contentWidth - previousContentWidth);
  const currentWidth = getInlineTagRowCurrentWidth(inlineTags);
  if (contentGrowth <= 0) {
    rememberInlineTagRowMetrics(inlineTags, currentWidth);
    return;
  }
  const limits = getInlineTagRowWidthLimits(inlineTags, { contentWidth });
  const nextWidth = Math.min(limits.max, Math.max(limits.min, currentWidth + contentGrowth));
  inlineTags.style.setProperty("--inline-tag-row-width-current", `${Math.round(nextWidth)}px`);
  syncInlineTagRowWidthVariable(inlineTags, nextWidth);
}

function refreshInlineTagRowMinimum(taskItem, task) {
  const inlineTags = taskItem?.querySelector?.(".inline-tag-row");
  if (!inlineTags || !task) return;
  const currentWidth = getInlineTagRowCurrentWidth(inlineTags);
  const oldMinWidth = getInlineTagRowMinWidth(inlineTags);
  const nextMinWidth = getInlineTagRowInitialWidth(task);
  const oldContentWidth = getInlineTagRowContentWidth(inlineTags);
  inlineTags.style.setProperty("--inline-tag-row-min-width", `${nextMinWidth}px`);
  const nextContentWidth = getInlineTagRowContentWidth(inlineTags);
  const contentGrowth = Math.max(0, nextContentWidth - oldContentWidth);
  const limits = getInlineTagRowWidthLimits(inlineTags, { minWidth: nextMinWidth, contentWidth: nextContentWidth });
  const nextWidth = Math.max(
    nextMinWidth,
    Math.min(limits.max, (currentWidth || oldMinWidth || nextMinWidth) + contentGrowth)
  );
  inlineTags.style.setProperty("--inline-tag-row-width-current", `${Math.round(nextWidth)}px`);
  syncInlineTagRowWidthVariable(inlineTags, nextWidth);
}

function bindInlineTagRowGestures(row) {
  row.addEventListener("pointerdown", handleInlineTagRowPointerDown);
}

function handleInlineTagRowPointerDown(event) {
  const row = event.currentTarget?.classList?.contains("inline-tag-row")
    ? event.currentTarget
    : event.target.closest?.(".inline-tag-row");
  if (!row || event.button > 0) return;
  delete row.dataset.inlineTagHandled;
  delete row.dataset.inlineTagDragged;
  inlineTagRowDragState = {
    row,
    pointerId: event.pointerId,
    downTarget: event.target,
    startX: event.clientX,
    startY: event.clientY,
    lastX: event.clientX,
    width: getInlineTagRowCurrentWidth(row),
    started: false,
    cancelled: false
  };
  row.setPointerCapture?.(event.pointerId);
  document.addEventListener("pointermove", handleInlineTagRowPointerMove, true);
  document.addEventListener("pointerup", handleInlineTagRowPointerEnd, true);
  document.addEventListener("pointercancel", handleInlineTagRowPointerEnd, true);
  event.preventDefault();
  event.stopPropagation();
}

function handleInlineTagRowPointerMove(event) {
  const drag = inlineTagRowDragState;
  if (!drag || drag.pointerId !== event.pointerId || !drag.row.isConnected) return;
  event.stopPropagation();

  const totalX = event.clientX - drag.startX;
  const totalY = event.clientY - drag.startY;
  if (drag.cancelled) {
    event.preventDefault();
    return;
  }

  if (!drag.started) {
    if (Math.max(Math.abs(totalX), Math.abs(totalY)) < inlineTagRowDragStartPx) {
      event.preventDefault();
      return;
    }

    if (Math.abs(totalY) > Math.abs(totalX)) {
      drag.cancelled = true;
      event.preventDefault();
      return;
    }

    drag.started = true;
    drag.row.dataset.inlineTagDragged = "1";
  }

  const row = drag.row;
  const dx = event.clientX - drag.lastX;
  drag.lastX = event.clientX;
  if (Math.abs(dx) < 0.5) {
    event.preventDefault();
    return;
  }

  const limits = getInlineTagRowWidthLimits(row);
  const atLeftEdge = row.scrollLeft <= 1;
  const atMaxWidth = drag.width >= limits.max - 1;

  if (dx < 0 && !atMaxWidth) {
    drag.width = Math.min(limits.max, drag.width - dx);
    row.style.setProperty("--inline-tag-row-width-current", `${Math.round(drag.width)}px`);
    syncInlineTagRowWidthVariable(row, drag.width);
    event.preventDefault();
    return;
  }

  if (dx < 0 && atMaxWidth) {
    row.scrollLeft -= dx;
    event.preventDefault();
    return;
  }

  if (dx > 0 && !atLeftEdge) {
    row.scrollLeft -= dx;
    event.preventDefault();
    return;
  }

  if (dx > 0 && atLeftEdge && drag.width > limits.min) {
    drag.width = Math.max(limits.min, drag.width - dx);
    row.style.setProperty("--inline-tag-row-width-current", `${Math.round(drag.width)}px`);
    syncInlineTagRowWidthVariable(row, drag.width);
    event.preventDefault();
    return;
  }

  event.preventDefault();
}

function handleInlineTagRowPointerEnd(event) {
  const drag = inlineTagRowDragState;
  if (!drag || drag.pointerId !== event.pointerId) return;
  drag.row.releasePointerCapture?.(event.pointerId);
  document.removeEventListener("pointermove", handleInlineTagRowPointerMove, true);
  document.removeEventListener("pointerup", handleInlineTagRowPointerEnd, true);
  document.removeEventListener("pointercancel", handleInlineTagRowPointerEnd, true);
  const totalX = event.clientX - drag.startX;
  const totalY = event.clientY - drag.startY;
  const isTapLike = Math.max(Math.abs(totalX), Math.abs(totalY)) <= inlineTagRowTapSlopPx;
  if (event.type === "pointerup" && !drag.started && !drag.cancelled && isTapLike && activateInlineTagRowTarget(drag.row, drag.downTarget)) {
    drag.row.dataset.inlineTagHandled = "1";
  }
  event.preventDefault();
  event.stopPropagation();
  inlineTagRowDragState = null;
}

function handleInlineTagRowClick(event) {
  const row = event.target.closest?.(".inline-tag-row");
  if (!row) return;
  if (row.dataset.inlineTagDragged === "1" || row.dataset.inlineTagHandled === "1") {
    delete row.dataset.inlineTagDragged;
    delete row.dataset.inlineTagHandled;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
  }
}

function activateInlineTagRowTarget(row, target) {
  const actionTarget = target?.closest?.("[data-action]");
  if (!row?.contains?.(actionTarget)) return false;

  const taskItem = row.closest(".task-item");
  const taskId = taskItem?.dataset.id;
  const category = taskItem ? getTaskCategoryFromElement(taskItem) : null;
  if (!taskItem || !taskId || !category) return false;

  rememberInlineTagRowMetrics(row);
  closeTaskContextMenu();
  setFocusedTask(category.id, taskId, { snapCamera: true });

  const action = actionTarget.dataset.action;
  if (action === "open-due-date") {
    if (expandTaskBeforeOpeningInlineWidget(category, taskId, actionTarget, "date")) return true;
    openDateTimePicker(taskItem, "date");
    return true;
  }

  if (action === "open-due-time") {
    if (expandTaskBeforeOpeningInlineWidget(category, taskId, actionTarget, "time")) return true;
    openDateTimePicker(taskItem, "time");
    return true;
  }

  if (action === "open-tag-picker") {
    if (expandTaskBeforeOpeningInlineWidget(category, taskId, actionTarget, "tag")) return true;
    openTagPicker(category, taskId, actionTarget);
    return true;
  }

  if (action === "toggle-pin") {
    toggleTaskPin(category, taskId);
    return true;
  }

  if (action === "toggle-favorite") {
    toggleTaskFavorite(category, taskId);
    return true;
  }

  return false;
}

function expandTaskBeforeOpeningInlineWidget(category, taskId, sourceAnchor, widgetKind) {
  const task = findTask(category?.tasks || [], taskId);
  if (!task || task.notesOpen) return false;

  const anchorSession = {
    pillKind: sourceAnchor?.dataset?.pillKind || "",
    tagName: sourceAnchor?.dataset?.tagName || ""
  };
  rebaseTopRootedTaskForStructuralChange(taskId);
  task.notesOpen = true;
  task.notesFieldOpen = true;
  rememberFocusedTaskForCategory(category.id, taskId);
  appState.focusedElement = { type: "task", taskId };
  saveViewAndRender();
  requestAnimationFrame(() => {
    const expandedTaskItem = list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`);
    if (!expandedTaskItem) return;
    if (widgetKind === "date" || widgetKind === "time") {
      openDateTimePicker(expandedTaskItem, widgetKind);
      return;
    }
    const anchor = findTagPickerAnchor(taskId, anchorSession);
    if (anchor) openTagPicker(getTaskCategoryFromElement(anchor), taskId, anchor);
  });
  return true;
}

function getInlineTagRowWidth(row) {
  return getInlineTagRowCurrentWidth(row) || row.getBoundingClientRect().width;
}

function syncInlineTagRowWidthVariable(row, width = getInlineTagRowWidth(row)) {
  const subjectRow = row.closest(".task-subject-row");
  const titleLine = row.closest(".task-title-line") || subjectRow?.querySelector(".task-title-line");
  if (!titleLine && !subjectRow) return;
  subjectRow?.style.setProperty("--inline-tag-row-active-width", `${Math.round(width)}px`);
  titleLine?.style.setProperty("--inline-tag-row-active-width", `${Math.round(width)}px`);
  rememberInlineTagRowMetrics(row, width);
}

function handleTaskTitleScrollPointerDown(event) {
  if (event.button > 0) return;
  const title = event.target.closest?.(".task-title");
  if (!title || !list?.contains(title) || event.target.closest(".inline-tag-row, a, button, input, textarea, select")) return;
  taskTitleScrollDragState = {
    title,
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    lastX: event.clientX,
    started: false
  };
}

function handleTaskTitleScrollPointerMove(event) {
  const drag = taskTitleScrollDragState;
  if (!drag || drag.pointerId !== event.pointerId || !drag.title.isConnected) return;
  if (isTaskTitleSelectionActive(drag.title)) return;

  const dx = event.clientX - drag.lastX;
  const totalX = event.clientX - drag.startX;
  const totalY = event.clientY - drag.startY;
  drag.lastX = event.clientX;

  if (!drag.started) {
    if (Math.abs(totalX) < 4 || Math.abs(totalX) < Math.abs(totalY)) return;
    drag.started = true;
    drag.title.setPointerCapture?.(event.pointerId);
  }

  drag.title.scrollLeft -= dx;
  event.preventDefault();
  event.stopPropagation();
}

function handleTaskTitleScrollPointerEnd(event) {
  const drag = taskTitleScrollDragState;
  if (!drag || drag.pointerId !== event.pointerId) return;
  drag.title.releasePointerCapture?.(event.pointerId);
  if (drag.started) {
    event.preventDefault();
    event.stopPropagation();
  } else if (drag.title.classList.contains("title-editing")) {
    focusWithoutScrolling(drag.title);
    setContentEditableCaretFromPoint(drag.title, event.clientX, event.clientY);
  }
  taskTitleScrollDragState = null;
}

function isTaskTitleSelectionActive(title) {
  if (!title?.classList?.contains("title-editing")) return false;
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || !selection.rangeCount) return false;
  const range = selection.getRangeAt(0);
  return title.contains(range.commonAncestorContainer) ||
    title.contains(range.startContainer) ||
    title.contains(range.endContainer);
}

function getInlineTagRowCurrentWidth(row) {
  const value = Number.parseFloat(row.style.getPropertyValue("--inline-tag-row-width-current"));
  if (Number.isFinite(value) && value > 0) return value;
  const computedValue = Number.parseFloat(window.getComputedStyle(row).getPropertyValue("--inline-tag-row-width-current"));
  return Number.isFinite(computedValue) && computedValue > 0 ? computedValue : 0;
}

function getInlineTagRowMinWidth(row) {
  const value = Number.parseFloat(row.style.getPropertyValue("--inline-tag-row-min-width"));
  if (Number.isFinite(value) && value > 0) return value;
  const computedValue = Number.parseFloat(window.getComputedStyle(row).getPropertyValue("--inline-tag-row-min-width"));
  return Number.isFinite(computedValue) && computedValue > 0 ? computedValue : inlineTagRowFallbackRetractedWidth;
}

function getInlineTagRowContentWidth(row) {
  return Math.ceil(row.scrollWidth || row.getBoundingClientRect().width || 0);
}

function getInlineTagRowWidthLimits(row, options = {}) {
  const subjectRow = row.closest(".task-subject-row");
  const titleLine = row.closest(".task-title-line") || subjectRow?.querySelector(".task-title-line");
  const title = titleLine?.querySelector(".task-title");
  const titleFont = title ? window.getComputedStyle(title).font : "";
  const minSubjectWidth = Math.max(24, getApproximateTextWidth("mmm", titleFont));
  const rowStyles = window.getComputedStyle(row);
  const rightInset = Number.parseFloat(rowStyles.right) || 0;
  const hostWidth = subjectRow?.clientWidth || titleLine?.clientWidth || 230 + rightInset + minSubjectWidth;
  const availableWidth = Math.max(0, hostWidth - rightInset - minSubjectWidth);
  const minWidth = options.minWidth ?? getInlineTagRowMinWidth(row);
  const contentWidth = Math.max(minWidth, options.contentWidth ?? getInlineTagRowContentWidth(row));
  return {
    min: minWidth,
    peek: Math.max(minWidth, 58),
    max: Math.max(minWidth, Math.min(availableWidth, contentWidth))
  };
}

function getApproximateTextWidth(text, font) {
  const canvas = getApproximateTextWidth.canvas || (getApproximateTextWidth.canvas = document.createElement("canvas"));
  const context = canvas.getContext("2d");
  if (!context) return text.length * 8;
  context.font = font || "16px monospace";
  return context.measureText(text).width;
}

function getTodayDateValue() {
  const today = new Date();
  return formatDateValueFromDate(today);
}

function formatDateValueFromDate(date) {
  return `${date.getFullYear()}-${toTwoDigits(date.getMonth() + 1)}-${toTwoDigits(date.getDate())}`;
}

function normalizeDateValue(value) {
  return isDateValue(value) ? value : getTodayDateValue();
}

function isDateValue(value) {
  if (typeof value !== "string") return false;
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) return false;
  if (month < 1 || month > 12) return false;
  return day >= 1 && day <= new Date(year, month, 0).getDate();
}

function isTimeValue(value) {
  if (typeof value !== "string") return false;
  const match = value.match(/^(\d{2}):(\d{2})$/);
  if (!match) return false;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  return Number.isInteger(hour) && Number.isInteger(minute) && hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59;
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

function renderReservedCategoryBadge(target) {
  const icon = isDueCategoryActive() ? "clock" : "calendar";
  target.replaceChildren();
  target.style.setProperty("--category-color", "#ffffff");
  target.style.setProperty("--category-color-soft", "rgba(255, 255, 255, 0.12)");
  target.innerHTML = iconSvg(icon);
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
    "choreganizer-logo": "Choreganizer logo",
    choreganizer: "Choreganizer mark",
    "person-torso": "person",
    "music-notes": "music notes",
    house: "house",
    "open-book": "hardcover book",
    pencil: "pencil",
    apple: "apple",
    "lightning-bolt": "lightning bolt",
    "thumbs-up": "thumbs up",
    tag: "tag",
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

repairBlankStoredState();
initTitleLayoutDebug();
applyLocalFeatureManifestSeed();
refreshLocalEmulatorHostCache();
const openedInitialTaskAddress = resolveTaskAddressFromLocation();
render();
if (openedInitialTaskAddress) {
  requestAnimationFrame(() => {
    const taskId = getFocusedTaskId();
    const item = taskId ? list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`) : null;
    if (item) scrollFocusedElementIntoView(item, "auto");
  });
}
resizeSidebarTitle();
continuePullRefreshAnimation();
initAuth();

window.addEventListener("hashchange", () => {
  if (!resolveTaskAddressFromLocation()) return;
  saveViewState();
  render();
  requestAnimationFrame(() => {
    const taskId = getFocusedTaskId();
    const item = taskId ? list.querySelector(`.task-item[data-id="${CSS.escape(taskId)}"]`) : null;
    if (item) scrollFocusedElementIntoView(item, "smooth");
  });
});
