const STORAGE_KEY = "discipline-flow-v1";
const SYNC_PROFILE_KEY = "discipline-sync-profile-v1";

const PERIODS = [
  { key: "morning", label: "Morning", startMinutes: 4 * 60, endMinutes: 12 * 60 + 59 },
  { key: "afternoon", label: "Afternoon / Evening", startMinutes: 13 * 60, endMinutes: 19 * 60 + 59 },
  { key: "night", label: "Night", startMinutes: 20 * 60, endMinutes: 3 * 60 + 59 }
];

const PERIOD_INDEX = PERIODS.reduce((result, period, index) => {
  result[period.key] = index;
  return result;
}, {});

const PRESET_HABITS = {
  morning: [
    "Brush teeth",
    "Shower",
    "Cold shower finish",
    "Meditation or prayer",
    "Drink water",
    "Make the bed",
    "Get outside light",
    "Protein breakfast",
    "Stretching",
    "Journal priorities",
    "Read something useful",
    "Gym session"
  ],
  afternoon: [
    "Gym or run",
    "Homemade clean meal",
    "No unhealthy snacks",
    "10,000 steps",
    "Call or text someone you love",
    "Five minutes of gratitude",
    "One deep work block",
    "Short walk outside",
    "Handle one admin task",
    "No scrolling during lunch",
    "Hydrate properly",
    "Work on a personal goal"
  ],
  night: [
    "Prep clothes for tomorrow",
    "Prep food or breakfast",
    "Tidy room or desk",
    "Set tomorrow's first task",
    "Phone away from bed",
    "Brush teeth and skincare",
    "No late junk food",
    "No porn",
    "Five quiet minutes",
    "Read before sleep",
    "Lights out on time",
    "Gratitude before sleep"
  ]
};

const EASY_HABIT_PARTS = {
  morning: {
    actions: ["Drink", "Do", "Take", "Write", "Open", "Set", "Repeat", "Spend", "Walk", "Stand"],
    objects: [
      "a glass of water",
      "one minute of stretching",
      "ten deep breaths",
      "one line in a notebook",
      "the curtains for sunlight",
      "your bed straight",
      "a 60-second tidy reset",
      "a one-minute prayer",
      "a two-minute walk outside",
      "your first task out loud",
      "a cold rinse for ten seconds",
      "a quick sink face wash",
      "one protein bite",
      "one sentence of gratitude"
    ],
    closers: [
      "before touching your phone",
      "before leaving the room",
      "before breakfast",
      "before sitting down",
      "right after waking up"
    ]
  },
  afternoon: {
    actions: ["Take", "Do", "Make", "Spend", "Walk", "Eat", "Send", "Drink", "Write", "Finish"],
    objects: [
      "a five-minute walk",
      "one healthy food choice",
      "one short message to someone you care about",
      "one bottle of water",
      "one clean-up of your desk",
      "one admin task",
      "one five-minute stretch",
      "one minute of box breathing",
      "one plate of homemade food",
      "one short gratitude note",
      "one lap around the block",
      "one task you keep avoiding",
      "one refill of your water bottle",
      "one five-minute focus block"
    ],
    closers: [
      "before the next meal",
      "before you sit again",
      "before opening social media",
      "before 6 pm",
      "before you say the day is ruined"
    ]
  },
  night: {
    actions: ["Set", "Write", "Do", "Leave", "Spend", "Prepare", "Close", "Put", "Take", "Read"],
    objects: [
      "tomorrow's first task",
      "your clothes ready",
      "a five-minute room reset",
      "your phone outside the bed area",
      "one line about what felt hard",
      "water ready for morning",
      "a short gratitude note",
      "the sink or desk in order",
      "a two-minute breathing reset",
      "your breakfast basics ready",
      "one chapter or two pages",
      "the lights lower for sleep",
      "your bag or keys ready",
      "the day closed without scrolling"
    ],
    closers: [
      "before midnight",
      "before you lie down",
      "before the last screen check",
      "before the day rolls into tomorrow",
      "before sleep"
    ]
  }
};

const MESSAGE_POOL_RECENT_LIMIT = 400;
const MOTIVATION_SESSION_LIMIT = 7;

const MESSAGE_POOL_LABELS = {
  motivationQuotes: "Motivate Me",
  recoveryQuotes: "Recovery",
  accountabilityQuotes: "No Excuses"
};

const MESSAGE_POOL_PARTS = {
  motivationQuotes: {
    openings: [
      "Today only",
      "This period only",
      "Keep it simple",
      "No heroic speech needed",
      "Start smaller than your excuses",
      "Do the clean thing now",
      "The mood can stay",
      "You do not need perfect energy",
      "Hard days still count",
      "The point is proof"
    ],
    middles: [
      "and build one honest rep",
      "and keep the promise anyway",
      "and let discipline speak quietly",
      "and stop bargaining with the moment",
      "and finish one clean action",
      "and take the next right step",
      "and report the truth tonight",
      "and keep moving without drama",
      "and make this period count",
      "and stay with the standard"
    ],
    closers: [
      "before your mind makes it bigger.",
      "then decide again later.",
      "That is enough for now.",
      "That is how trust grows.",
      "Do that and the day changes.",
      "That is real progress.",
      "That is stronger than talk.",
      "That is how consistency gets built.",
      "That is what a better day looks like.",
      "That is the rep that matters."
    ]
  },
  recoveryQuotes: {
    openings: [
      "One missed period is not the story",
      "A rough score is still useful",
      "Do not turn a bad result into a lost week",
      "Record the truth without making it dramatic",
      "Recovery starts with the next clean action",
      "Blank days teach you where structure broke",
      "The honest report is the reset",
      "You are not here to perform perfectly",
      "The day can be repaired from here",
      "Momentum returns through one small promise"
    ],
    middles: [
      "so lower the noise and choose the next step",
      "so keep the standard small enough to repeat",
      "so use the miss as information",
      "so come back without bargaining",
      "so protect the next time period",
      "so make the recovery visible",
      "so stop hiding from the number",
      "so give yourself a clean restart now",
      "so rebuild from what is still possible",
      "so keep one honest rep in front of you"
    ],
    closers: [
      "No step is too small when it is real.",
      "Bad days do not get to become your identity.",
      "The next period is still available.",
      "You can be firm without being cruel to yourself.",
      "Consistency is built by returning.",
      "The data helps you adjust, not disappear.",
      "A simple recovery beats a perfect excuse.",
      "Do the next clean thing and report it.",
      "The reset is already open.",
      "This is how you stop starting over."
    ]
  },
  accountabilityQuotes: {
    openings: [
      "Do not build a plan your future self has to survive",
      "More habits only count if you can repeat them",
      "Discipline is not decoration",
      "Choose the standard you will actually meet",
      "If everything matters, nothing gets protected",
      "This is a tracker, not a fantasy board",
      "The clean plan beats the impressive plan",
      "Your job is to make the next rep obvious",
      "Stop adding weight before the form is stable",
      "Accountability means choosing what you can prove"
    ],
    middles: [
      "so reduce the plan until it becomes executable",
      "so finish the previous step before opening the next",
      "so keep the promise small and serious",
      "so let consistency be the win",
      "so make the habit boring enough to survive stress",
      "so protect the minimum before chasing more",
      "so stop negotiating with avoidable complexity",
      "so use ambition with structure",
      "so make success easier to repeat tomorrow",
      "so choose standards that create evidence"
    ],
    closers: [
      "Simple is not weak.",
      "Earn the bigger plan after the smaller one holds.",
      "No excuses, but no overbuilding either.",
      "A kept promise is stronger than a dramatic list.",
      "Finish the current gate first.",
      "The point is proof, not pressure.",
      "Small standards done daily become serious.",
      "Make the plan honest.",
      "You can add more later.",
      "Build the floor before raising the ceiling."
    ]
  }
};

const state = loadState();
const uiState = {
  screen: "welcome",
  planner: null,
  reportDescriptor: null,
  quotePoolKey: "motivationQuotes",
  stickyMessages: {},
  welcomeNotice: null,
  deferredInstallPrompt: null
};

const elements = {
  appShell: document.querySelector(".app-shell"),
  screens: {
    welcome: document.querySelector("#screen-welcome"),
    planner: document.querySelector("#screen-planner"),
    report: document.querySelector("#screen-report"),
    backfill: document.querySelector("#screen-backfill"),
    history: document.querySelector("#screen-history")
  },
  syncTrigger: document.querySelector("#sync-trigger"),
  installTrigger: document.querySelector("#install-trigger"),
  historyTrigger: document.querySelector("#history-trigger"),
  exportTrigger: document.querySelector("#export-trigger"),
  restartTrigger: document.querySelector("#restart-trigger"),
  debugNow: document.querySelector("#debug-now"),
  debugForward: document.querySelector("#debug-forward"),
  debugReset: document.querySelector("#debug-reset"),
  welcomeState: document.querySelector("#welcome-state"),
  welcomeDay: document.querySelector("#welcome-day"),
  welcomeCopy: document.querySelector("#welcome-copy"),
  todayPercent: document.querySelector("#today-percent"),
  weekPercent: document.querySelector("#week-percent"),
  currentPeriod: document.querySelector("#current-period"),
  nextReport: document.querySelector("#next-report"),
  welcomeNote: document.querySelector("#welcome-note"),
  primaryAction: document.querySelector("#primary-action"),
  motivateTrigger: document.querySelector("#motivate-trigger"),
  editPlanTrigger: document.querySelector("#edit-plan-trigger"),
  plannerTitle: document.querySelector("#planner-title"),
  plannerCopy: document.querySelector("#planner-copy"),
  plannerOverview: document.querySelector("#planner-overview"),
  plannerSidebar: document.querySelector("#planner-sidebar"),
  plannerPeriodTitle: document.querySelector("#planner-period-title"),
  plannerTargetCount: document.querySelector("#planner-target-count"),
  plannerPeriodCopy: document.querySelector("#planner-period-copy"),
  selectedHabits: document.querySelector("#selected-habits"),
  plannerSupportNote: document.querySelector("#planner-support-note"),
  presetOptions: document.querySelector("#preset-options"),
  customHabitInput: document.querySelector("#custom-habit-input"),
  addCustomHabit: document.querySelector("#add-custom-habit"),
  suggestionPanel: document.querySelector("#suggestion-panel"),
  suggestionCopy: document.querySelector("#suggestion-copy"),
  suggestionWarning: document.querySelector("#suggestion-warning"),
  useSuggestion: document.querySelector("#use-suggestion"),
  nextSuggestion: document.querySelector("#next-suggestion"),
  plannerPrev: document.querySelector("#planner-prev"),
  plannerNext: document.querySelector("#planner-next"),
  plannerSave: document.querySelector("#planner-save"),
  plannerClose: document.querySelector("#planner-close"),
  reportTitle: document.querySelector("#report-title"),
  reportCopy: document.querySelector("#report-copy"),
  reportDayLabel: document.querySelector("#report-day-label"),
  reportPeriodLabel: document.querySelector("#report-period-label"),
  reportPreview: document.querySelector("#report-preview"),
  reportHabitList: document.querySelector("#report-habit-list"),
  nightNoteField: document.querySelector("#night-note-field"),
  nightNote: document.querySelector("#night-note"),
  reportSave: document.querySelector("#report-save"),
  reportClose: document.querySelector("#report-close"),
  backfillTitle: document.querySelector("#backfill-title"),
  backfillCopy: document.querySelector("#backfill-copy"),
  backfillContinue: document.querySelector("#backfill-continue"),
  backfillSkip: document.querySelector("#backfill-skip"),
  historySummary: document.querySelector("#history-summary"),
  historyList: document.querySelector("#history-list"),
  historyClose: document.querySelector("#history-close"),
  quoteModal: document.querySelector("#quote-modal"),
  quoteKicker: document.querySelector("#quote-kicker"),
  quoteCounter: document.querySelector("#quote-counter"),
  quoteText: document.querySelector("#quote-text"),
  quoteNext: document.querySelector("#quote-next"),
  quoteClose: document.querySelector("#quote-close"),
  syncModal: document.querySelector("#sync-modal"),
  syncStatus: document.querySelector("#sync-status"),
  syncUsername: document.querySelector("#sync-username"),
  syncPassword: document.querySelector("#sync-password"),
  syncNewPassword: document.querySelector("#sync-new-password"),
  syncCreate: document.querySelector("#sync-create"),
  syncUpload: document.querySelector("#sync-upload"),
  syncDownload: document.querySelector("#sync-download"),
  syncChangePassword: document.querySelector("#sync-change-password"),
  syncClose: document.querySelector("#sync-close")
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createDefaultState();
    }
    return hydrateState(JSON.parse(raw));
  } catch (error) {
    return createDefaultState();
  }
}

function createDefaultState() {
  return {
    version: 1,
    challenge: {
      startedAt: null,
      startDateLabel: null,
      startPeriodKey: null
    },
    planRevisions: [],
    periodRecords: {},
    pendingWindows: {},
    debugTime: {
      offsetMinutes: 0
    },
    suggestionDecks: {
      morning: { remainingIds: [] },
      afternoon: { remainingIds: [] },
      night: { remainingIds: [] }
    },
    messageEngines: {
      motivationQuotes: createMessageEngine(),
      recoveryQuotes: createMessageEngine(),
      accountabilityQuotes: createMessageEngine()
    },
    motivationLimits: {}
  };
}

function hydrateState(rawState) {
  const defaults = createDefaultState();
  const messageEngines = hydrateMessageEngines(rawState.messageEngines, rawState.quoteEngine);
  return {
    version: 1,
    challenge: {
      startedAt: rawState.challenge?.startedAt || null,
      startDateLabel: rawState.challenge?.startDateLabel || null,
      startPeriodKey: rawState.challenge?.startPeriodKey || null
    },
    planRevisions: Array.isArray(rawState.planRevisions) ? rawState.planRevisions : defaults.planRevisions,
    periodRecords: rawState.periodRecords || defaults.periodRecords,
    pendingWindows: rawState.pendingWindows || defaults.pendingWindows,
    debugTime: {
      offsetMinutes: Number(rawState.debugTime?.offsetMinutes) || 0
    },
    suggestionDecks: rawState.suggestionDecks || defaults.suggestionDecks,
    messageEngines,
    motivationLimits: rawState.motivationLimits || defaults.motivationLimits
  };
}

function createMessageEngine() {
  return {
    deck: [],
    recentIds: []
  };
}

function hydrateMessageEngines(rawEngines = {}, legacyQuoteEngine = null) {
  return Object.keys(MESSAGE_POOL_PARTS).reduce((result, poolKey) => {
    const source =
      rawEngines?.[poolKey] ||
      (poolKey === "motivationQuotes" && legacyQuoteEngine ? legacyQuoteEngine : null) ||
      createMessageEngine();
    result[poolKey] = {
      deck: Array.isArray(source.deck) ? source.deck : [],
      recentIds: Array.isArray(source.recentIds) ? source.recentIds : []
    };
    return result;
  }, {});
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadSyncProfile() {
  try {
    return JSON.parse(localStorage.getItem(SYNC_PROFILE_KEY) || "{}");
  } catch (error) {
    return {};
  }
}

function saveSyncProfile(profile) {
  localStorage.setItem(SYNC_PROFILE_KEY, JSON.stringify(profile));
}

function setSyncStatus(message, tone = "warn") {
  elements.syncStatus.textContent = message;
  elements.syncStatus.dataset.tone = tone;
}

function setSyncBusy(isBusy) {
  [
    elements.syncCreate,
    elements.syncUpload,
    elements.syncDownload,
    elements.syncChangePassword
  ].forEach((button) => {
    button.disabled = isBusy;
  });
}

function getSyncCredentials({ requireNewPassword = false } = {}) {
  const username = elements.syncUsername.value.trim();
  const password = elements.syncPassword.value;
  const newPassword = elements.syncNewPassword.value;

  if (!username || !password) {
    setSyncStatus("Username and password are required.", "bad");
    return null;
  }
  if (requireNewPassword && !newPassword) {
    setSyncStatus("New password is required.", "bad");
    return null;
  }

  return {
    username,
    password,
    newPassword
  };
}

async function requestSync(endpoint, payload) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
  const result = await response.json().catch(() => ({
    ok: false,
    error: "Sync server returned an unreadable response."
  }));
  if (!response.ok || !result.ok) {
    throw new Error(result.error || "Sync failed.");
  }
  return result;
}

function createSyncPayload() {
  return {
    version: state.version,
    challenge: { ...state.challenge },
    planRevisions: state.planRevisions.map((revision) => ({
      ...revision,
      habits: clonePlanRevisionHabits(revision.habits || {})
    })),
    periodRecords: JSON.parse(JSON.stringify(state.periodRecords || {})),
    pendingWindows: { ...(state.pendingWindows || {}) },
    suggestionDecks: JSON.parse(JSON.stringify(state.suggestionDecks || {}))
  };
}

function applySyncPayload(payload) {
  const nextState = hydrateState(payload || {});
  Object.assign(state, nextState);
  saveState();
  uiState.planner = null;
  uiState.reportDescriptor = null;
  uiState.welcomeNotice = "Account progress was downloaded to this device.";
  showScreen("welcome");
  renderAll();
}

function openSyncModal() {
  const profile = loadSyncProfile();
  elements.syncUsername.value = profile.username || "";
  elements.syncPassword.value = "";
  elements.syncNewPassword.value = "";
  setSyncStatus(
    profile.username
      ? `Last synced username on this device: ${profile.username}`
      : "Create an account or manually sync this device when you choose.",
    "warn"
  );
  elements.syncModal.classList.remove("modal-hidden");
  elements.syncModal.setAttribute("aria-hidden", "false");
}

function closeSyncModal() {
  elements.syncModal.classList.add("modal-hidden");
  elements.syncModal.setAttribute("aria-hidden", "true");
}

function isLikelyAndroid() {
  return /Android/i.test(navigator.userAgent);
}

function updateInstallButtonVisibility() {
  if (!elements.installTrigger) {
    return;
  }
  elements.installTrigger.hidden = !(uiState.deferredInstallPrompt || isLikelyAndroid());
}

async function installAndroidApp() {
  if (!uiState.deferredInstallPrompt) {
    window.alert("On Android Chrome: open the menu, then choose Install app or Add to Home screen.");
    return;
  }

  const promptEvent = uiState.deferredInstallPrompt;
  uiState.deferredInstallPrompt = null;
  promptEvent.prompt();
  const choice = await promptEvent.userChoice.catch(() => ({ outcome: "dismissed" }));
  if (choice.outcome === "accepted") {
    uiState.welcomeNotice = "App install started. It will open from your Android home screen.";
  } else {
    uiState.welcomeNotice = "Install cancelled. You can use Install again from this screen.";
  }
  updateInstallButtonVisibility();
  renderWelcome();
}

async function createSyncAccount() {
  const credentials = getSyncCredentials();
  if (!credentials) {
    return;
  }

  setSyncBusy(true);
  setSyncStatus("Creating account...", "warn");
  try {
    const result = await requestSync("/api/discipline/register", credentials);
    saveSyncProfile({ username: result.username });
    setSyncStatus("Account created. Local data stays local until you press Upload this device.", "good");
  } catch (error) {
    setSyncStatus(error.message, "bad");
  } finally {
    setSyncBusy(false);
  }
}

async function uploadSyncData() {
  const credentials = getSyncCredentials();
  if (!credentials) {
    return;
  }

  setSyncBusy(true);
  setSyncStatus("Uploading this device to the account...", "warn");
  try {
    const result = await requestSync("/api/discipline/upload", {
      ...credentials,
      payload: createSyncPayload()
    });
    saveSyncProfile({ username: result.username });
    setSyncStatus("Uploaded. This account now matches this device.", "good");
  } catch (error) {
    setSyncStatus(error.message, "bad");
  } finally {
    setSyncBusy(false);
  }
}

async function downloadSyncData() {
  const credentials = getSyncCredentials();
  if (!credentials) {
    return;
  }
  if (
    !window.confirm(
      "Download account progress to this device?\n\nThis replaces the local progress currently stored in this browser/device. If you want to keep this device's current progress, press Cancel and use Export first."
    )
  ) {
    return;
  }

  setSyncBusy(true);
  setSyncStatus("Downloading account progress...", "warn");
  try {
    const result = await requestSync("/api/discipline/download", credentials);
    saveSyncProfile({ username: result.username });
    if (!result.hasSnapshot) {
      setSyncStatus("This account has no uploaded progress yet.", "warn");
      return;
    }
    applySyncPayload(result.payload);
    setSyncStatus("Downloaded account progress to this device.", "good");
  } catch (error) {
    setSyncStatus(error.message, "bad");
  } finally {
    setSyncBusy(false);
  }
}

async function changeSyncPassword() {
  const credentials = getSyncCredentials({ requireNewPassword: true });
  if (!credentials) {
    return;
  }

  setSyncBusy(true);
  setSyncStatus("Changing password...", "warn");
  try {
    const result = await requestSync("/api/discipline/change-password", credentials);
    saveSyncProfile({ username: result.username });
    elements.syncPassword.value = credentials.newPassword;
    elements.syncNewPassword.value = "";
    setSyncStatus("Password changed.", "good");
  } catch (error) {
    setSyncStatus(error.message, "bad");
  } finally {
    setSyncBusy(false);
  }
}

function pad2(value) {
  return String(value).padStart(2, "0");
}

function toDateLabel(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function fromDateLabel(label) {
  const [year, month, day] = label.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDaysLabel(label, amount) {
  const date = fromDateLabel(label);
  date.setDate(date.getDate() + amount);
  return toDateLabel(date);
}

function compareDateLabels(left, right) {
  return fromDateLabel(left).getTime() - fromDateLabel(right).getTime();
}

function daysBetweenLabels(startLabel, endLabel) {
  const start = fromDateLabel(startLabel);
  const end = fromDateLabel(endLabel);
  return Math.round((end.getTime() - start.getTime()) / (24 * 60 * 60 * 1000));
}

function getMinutesOfDay(date) {
  return date.getHours() * 60 + date.getMinutes();
}

function isDebugClockEnabled() {
  const debugParam = new URLSearchParams(window.location.search).get("debug");
  return ["localhost", "127.0.0.1", ""].includes(window.location.hostname) || debugParam === "1";
}

function getDebugOffsetMinutes() {
  if (!isDebugClockEnabled()) {
    return 0;
  }
  return Number(state.debugTime?.offsetMinutes) || 0;
}

function getAppNow() {
  const offsetMinutes = getDebugOffsetMinutes();
  return new Date(Date.now() + offsetMinutes * 60 * 1000);
}

function formatDebugOffset(minutes) {
  if (!minutes) {
    return "real time";
  }

  const direction = minutes > 0 ? "+" : "-";
  const absolute = Math.abs(minutes);
  const days = Math.floor(absolute / (24 * 60));
  const hours = Math.floor((absolute % (24 * 60)) / 60);
  const remainder = absolute % 60;
  const parts = [];

  if (days) {
    parts.push(`${days}d`);
  }
  if (hours) {
    parts.push(`${hours}h`);
  }
  if (remainder) {
    parts.push(`${remainder}m`);
  }

  return `${direction}${parts.join(" ")}`;
}

function formatDebugDate(date) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

function shuffle(list) {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const otherIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[otherIndex]] = [copy[otherIndex], copy[index]];
  }
  return copy;
}

function getPeriodByKey(periodKey) {
  return PERIODS.find((period) => period.key === periodKey);
}

function getPeriodKeyForMinutes(minutes) {
  if (minutes >= PERIODS[0].startMinutes && minutes <= PERIODS[0].endMinutes) {
    return "morning";
  }
  if (minutes >= PERIODS[1].startMinutes && minutes <= PERIODS[1].endMinutes) {
    return "afternoon";
  }
  return "night";
}

function getCurrentContext(now = getAppNow()) {
  const minutes = getMinutesOfDay(now);
  const currentPeriodKey = getPeriodKeyForMinutes(minutes);
  if (!state.challenge.startedAt || !state.challenge.startDateLabel) {
    return {
      started: false,
      now,
      currentPeriodKey,
      currentDateLabel: toDateLabel(now)
    };
  }

  const currentDateLabel = toDateLabel(now);
  const startDateLabel = state.challenge.startDateLabel;
  let effectiveDayLabel =
    currentDateLabel === startDateLabel
      ? startDateLabel
      : minutes < PERIODS[0].startMinutes
        ? addDaysLabel(currentDateLabel, -1)
        : currentDateLabel;
  if (compareDateLabels(effectiveDayLabel, startDateLabel) < 0) {
    effectiveDayLabel = startDateLabel;
  }
  const currentDayNumber = daysBetweenLabels(startDateLabel, effectiveDayLabel) + 1;

  return {
    started: true,
    now,
    currentPeriodKey,
    currentDateLabel,
    effectiveDayLabel,
    currentDayNumber,
    currentWeekNumber: getWeekNumber(currentDayNumber)
  };
}

function getWeekNumber(dayNumber) {
  return Math.floor((dayNumber - 1) / 7) + 1;
}

function getWeekMinimum(weekNumber) {
  return Math.min(weekNumber, 5);
}

function getPeriodOrder(dayNumber, periodKey) {
  return (dayNumber - 1) * 3 + PERIOD_INDEX[periodKey];
}

function getPeriodId(dayNumber, periodKey) {
  return `day-${dayNumber}-${periodKey}`;
}

function getAvailablePeriodKeysForDay(dayNumber) {
  if (dayNumber !== 1) {
    return PERIODS.map((period) => period.key);
  }
  const startKey = state.challenge.startPeriodKey || "morning";
  return PERIODS.slice(PERIOD_INDEX[startKey]).map((period) => period.key);
}

function buildDescriptor(dayNumber, periodKey) {
  const period = getPeriodByKey(periodKey);
  const dateLabel = addDaysLabel(state.challenge.startDateLabel, dayNumber - 1);
  return {
    id: getPeriodId(dayNumber, periodKey),
    dayNumber,
    weekNumber: getWeekNumber(dayNumber),
    periodKey,
    periodLabel: period.label,
    dateLabel,
    order: getPeriodOrder(dayNumber, periodKey)
  };
}

function getCompletedPeriodDescriptors(context = getCurrentContext()) {
  if (!context.started) {
    return [];
  }

  const completed = [];
  for (let dayNumber = 1; dayNumber <= context.currentDayNumber; dayNumber += 1) {
    const availableKeys = getAvailablePeriodKeysForDay(dayNumber);
    let completedKeys = [];

    if (dayNumber < context.currentDayNumber) {
      completedKeys = availableKeys;
    } else if (context.currentPeriodKey === "afternoon") {
      completedKeys = availableKeys.filter((periodKey) => periodKey === "morning");
    } else if (context.currentPeriodKey === "night") {
      completedKeys = availableKeys.filter((periodKey) => periodKey !== "night");
    }

    completedKeys.forEach((periodKey) => {
      completed.push(buildDescriptor(dayNumber, periodKey));
    });
  }

  return completed.sort((left, right) => right.order - left.order);
}

function syncPendingWindows() {
  const context = getCurrentContext();
  if (!context.started) {
    return;
  }

  const completed = getCompletedPeriodDescriptors(context);
  const completedIds = new Set(completed.map((descriptor) => descriptor.id));
  let changed = false;

  completed.forEach((descriptor) => {
    const record = state.periodRecords[descriptor.id];
    if (record) {
      if (state.pendingWindows[descriptor.id]) {
        delete state.pendingWindows[descriptor.id];
        changed = true;
      }
      return;
    }

    const firstSeenLabel = state.pendingWindows[descriptor.id];
    if (!firstSeenLabel) {
      state.pendingWindows[descriptor.id] = context.effectiveDayLabel;
      changed = true;
      return;
    }

    if (compareDateLabels(context.effectiveDayLabel, firstSeenLabel) > 0) {
      state.periodRecords[descriptor.id] = {
        status: "blank",
        dayNumber: descriptor.dayNumber,
        weekNumber: descriptor.weekNumber,
        periodKey: descriptor.periodKey,
        dateLabel: descriptor.dateLabel,
        plannedHabits: [],
        completedHabitIds: [],
        percent: null,
        note: "",
        savedAt: null
      };
      delete state.pendingWindows[descriptor.id];
      changed = true;
    }
  });

  Object.keys(state.pendingWindows).forEach((periodId) => {
    if (!completedIds.has(periodId) || state.periodRecords[periodId]) {
      delete state.pendingWindows[periodId];
      changed = true;
    }
  });

  if (changed) {
    saveState();
  }
}

function isDayLockedBlank(dayNumber, context = getCurrentContext()) {
  if (!context.started || dayNumber >= context.currentDayNumber) {
    return false;
  }

  return getAvailablePeriodKeysForDay(dayNumber).some((periodKey) => {
    const record = state.periodRecords[getPeriodId(dayNumber, periodKey)];
    return record && record.status === "blank";
  });
}

function getDueDescriptors() {
  syncPendingWindows();
  const context = getCurrentContext();
  if (!context.started) {
    return [];
  }

  return getCompletedPeriodDescriptors(context).filter((descriptor) => {
    if (isDayLockedBlank(descriptor.dayNumber, context)) {
      return false;
    }
    return !state.periodRecords[descriptor.id] && Boolean(state.pendingWindows[descriptor.id]);
  });
}

function getPercentForCompletion(completedCount, totalCount) {
  if (!totalCount || completedCount <= 0) {
    return 0;
  }
  return Math.min(100, Math.floor((completedCount / totalCount) * 100) + 1);
}

function formatPercentLabel(percent) {
  if (percent === null || percent === undefined) {
    return "Blank";
  }
  if (percent === 0) {
    return "Not succeeded yet";
  }
  return `${percent}%`;
}

function getToneForPercent(percent) {
  if (percent === null || percent === undefined) {
    return "grey";
  }
  if (percent >= 80) {
    return "green";
  }
  if (percent >= 40) {
    return "yellow";
  }
  return "orange";
}

function formatDateLabel(dateLabel) {
  const date = fromDateLabel(dateLabel);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(date);
}

function formatShortDateLabel(dateLabel) {
  const date = fromDateLabel(dateLabel);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric"
  }).format(date);
}

function formatMinutesAsCountdown(totalMinutes) {
  if (totalMinutes <= 0) {
    return "now";
  }
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (!hours) {
    return `${minutes}m`;
  }
  if (!minutes) {
    return `${hours}h`;
  }
  return `${hours}h ${minutes}m`;
}

function getMinutesUntilNextReport(context = getCurrentContext()) {
  if (!context.started) {
    return null;
  }

  const currentMinutes = getMinutesOfDay(context.now);
  if (context.currentPeriodKey === "morning") {
    return PERIODS[1].startMinutes - currentMinutes;
  }
  if (context.currentPeriodKey === "afternoon") {
    return PERIODS[2].startMinutes - currentMinutes;
  }
  return 24 * 60 - currentMinutes + PERIODS[0].startMinutes;
}

function makeHabit(periodKey, label, origin = "preset") {
  return {
    id: `${origin}:${periodKey}:${slugify(label) || Math.random().toString(16).slice(2)}`,
    label,
    origin
  };
}

function cloneHabitList(habits) {
  return habits.map((habit) => ({ ...habit }));
}

function uniqueHabitList(habits) {
  const seen = new Set();
  return habits.filter((habit) => {
    const key = `${habit.id}:${habit.label}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

function getLatestPlanRevision(weekNumber) {
  const revisions = state.planRevisions
    .filter((revision) => revision.weekNumber === weekNumber)
    .sort((left, right) => right.effectiveOrder - left.effectiveOrder);
  return revisions[0] || null;
}

function hasWeekPlan(weekNumber) {
  return Boolean(getLatestPlanRevision(weekNumber));
}

function buildDefaultPlanForWeek(weekNumber) {
  const minimum = getWeekMinimum(weekNumber);
  const previousRevision = weekNumber > 1 ? getLatestPlanRevision(weekNumber - 1) : null;
  const result = {};

  PERIODS.forEach((period) => {
    let habits = previousRevision ? cloneHabitList(previousRevision.habits[period.key] || []) : [];
    if (!habits.length) {
      habits = PRESET_HABITS[period.key].slice(0, minimum).map((label) => makeHabit(period.key, label));
    }

    PRESET_HABITS[period.key].forEach((label) => {
      if (habits.length >= minimum) {
        return;
      }
      const nextHabit = makeHabit(period.key, label);
      if (!habits.find((habit) => habit.label === nextHabit.label)) {
        habits.push(nextHabit);
      }
    });

    result[period.key] = uniqueHabitList(habits);
  });

  return result;
}

function getWeekStartEffectiveOrder(weekNumber) {
  const firstDayOfWeek = (weekNumber - 1) * 7 + 1;
  if (weekNumber === 1) {
    const available = getAvailablePeriodKeysForDay(1);
    return getPeriodOrder(1, available[0]);
  }
  return getPeriodOrder(firstDayOfWeek, "morning");
}

function getNextPeriodDescriptor(context = getCurrentContext()) {
  if (!context.started) {
    return null;
  }

  if (context.currentPeriodKey === "morning") {
    return buildDescriptor(context.currentDayNumber, "afternoon");
  }
  if (context.currentPeriodKey === "afternoon") {
    return buildDescriptor(context.currentDayNumber, "night");
  }
  return buildDescriptor(context.currentDayNumber + 1, "morning");
}

function getPlanForDescriptor(descriptor) {
  const revision = state.planRevisions
    .filter(
      (candidate) =>
        candidate.weekNumber === descriptor.weekNumber && candidate.effectiveOrder <= descriptor.order
    )
    .sort((left, right) => right.effectiveOrder - left.effectiveOrder)[0];

  if (revision) {
    return cloneHabitList(revision.habits[descriptor.periodKey] || []);
  }

  const defaults = buildDefaultPlanForWeek(descriptor.weekNumber);
  return cloneHabitList(defaults[descriptor.periodKey] || []);
}

function getDayStatus(dayNumber, context = getCurrentContext()) {
  if (!context.started || dayNumber > context.currentDayNumber) {
    return {
      mode: "future",
      percent: null
    };
  }

  if (isDayLockedBlank(dayNumber, context)) {
    return {
      mode: "blank",
      percent: null
    };
  }

  const available = getAvailablePeriodKeysForDay(dayNumber);
  const records = available.map((periodKey) => state.periodRecords[getPeriodId(dayNumber, periodKey)] || null);
  const reported = records.filter((record) => record && record.status === "reported");

  if (dayNumber < context.currentDayNumber && reported.length === available.length) {
    const percent = Math.round(
      reported.reduce((sum, record) => sum + record.percent, 0) / reported.length
    );
    return {
      mode: "complete",
      percent
    };
  }

  if (dayNumber === context.currentDayNumber && reported.length) {
    const percent = Math.round(
      reported.reduce((sum, record) => sum + record.percent, 0) / reported.length
    );
    return {
      mode: "partial",
      percent
    };
  }

  if (reported.length && dayNumber < context.currentDayNumber) {
    return {
      mode: "pending",
      percent: null
    };
  }

  return {
    mode: dayNumber === context.currentDayNumber ? "open" : "blank",
    percent: null
  };
}

function getTodayPercent(context = getCurrentContext()) {
  if (!context.started) {
    return null;
  }

  const available = getAvailablePeriodKeysForDay(context.currentDayNumber);
  const reported = available
    .map((periodKey) => state.periodRecords[getPeriodId(context.currentDayNumber, periodKey)] || null)
    .filter((record) => record && record.status === "reported");

  if (!reported.length) {
    return null;
  }

  return Math.round(reported.reduce((sum, record) => sum + record.percent, 0) / reported.length);
}

function getWeekPercent(context = getCurrentContext()) {
  if (!context.started) {
    return null;
  }

  const firstDay = (context.currentWeekNumber - 1) * 7 + 1;
  const percents = [];
  for (let dayNumber = firstDay; dayNumber <= context.currentDayNumber; dayNumber += 1) {
    const status = getDayStatus(dayNumber, context);
    if (status.percent !== null) {
      percents.push(status.percent);
    }
  }

  if (!percents.length) {
    return null;
  }

  return Math.round(percents.reduce((sum, percent) => sum + percent, 0) / percents.length);
}

function generateEasySuggestions(periodKey) {
  const periodParts = EASY_HABIT_PARTS[periodKey];
  const results = [];

  periodParts.actions.forEach((action) => {
    periodParts.objects.forEach((object) => {
      periodParts.closers.forEach((closer) => {
        results.push(`${action} ${object} ${closer}.`);
      });
    });
  });

  return results.slice(0, 666).map((label, index) => ({
    id: `easy:${periodKey}:${index + 1}`,
    label
  }));
}

function getEasySuggestionPool(periodKey) {
  const directPool = window.DISCIPLINE_MESSAGE_POOLS?.easyHabitSuggestions;
  if (Array.isArray(directPool) && directPool.length) {
    return directPool.map((label, index) => ({
      id: `easy:${periodKey}:${index + 1}`,
      label
    }));
  }

  return generateEasySuggestions(periodKey);
}

function ensureSuggestionDeck(periodKey) {
  const pool = getEasySuggestionPool(periodKey);
  const deck = state.suggestionDecks[periodKey] || { remainingIds: [] };
  const resetThreshold = pool.length > 222 ? 222 : 14;

  if (!Array.isArray(deck.remainingIds) || deck.remainingIds.length < resetThreshold) {
    deck.remainingIds = shuffle(pool.map((_, index) => index));
  }

  state.suggestionDecks[periodKey] = deck;
  return deck;
}

function createSuggestionSession(periodKey) {
  const deck = ensureSuggestionDeck(periodKey);
  const poolIndexes = deck.remainingIds.splice(0, 14);
  saveState();
  return {
    poolIndexes,
    cursor: 0,
    wrapCount: 0
  };
}

function createPlannerDraft(weekNumber, mode = "new") {
  const baseRevision = mode === "edit" ? getLatestPlanRevision(weekNumber) : null;
  const baseHabits = baseRevision ? clonePlanRevisionHabits(baseRevision.habits) : buildDefaultPlanForWeek(weekNumber);

  return {
    weekNumber,
    mode,
    stepIndex: 0,
    habits: baseHabits,
    suggestions: {
      morning: createSuggestionSession("morning"),
      afternoon: createSuggestionSession("afternoon"),
      night: createSuggestionSession("night")
    }
  };
}

function clonePlanRevisionHabits(habits) {
  return PERIODS.reduce((result, period) => {
    result[period.key] = cloneHabitList(habits[period.key] || []);
    return result;
  }, {});
}

function getPlannerStepKey() {
  return PERIODS[uiState.planner.stepIndex]?.key || "morning";
}

function getPlannerMinimum() {
  return getWeekMinimum(uiState.planner.weekNumber);
}

function isPlannerPeriodUnlocked(periodKey) {
  const minimum = getPlannerMinimum();
  if (periodKey === "morning") {
    return true;
  }
  if (periodKey === "afternoon") {
    return uiState.planner.habits.morning.length >= minimum;
  }
  return uiState.planner.habits.afternoon.length >= minimum;
}

function startChallenge() {
  const now = getAppNow();
  state.challenge.startedAt = now.toISOString();
  state.challenge.startDateLabel = toDateLabel(now);
  state.challenge.startPeriodKey = getPeriodKeyForMinutes(getMinutesOfDay(now));
  saveState();
  openPlanner("new");
}

function openPlanner(mode = "new") {
  const context = getCurrentContext();
  const weekNumber = context.started ? context.currentWeekNumber : 1;
  uiState.planner = createPlannerDraft(weekNumber, mode);
  showScreen("planner");
  renderPlanner();
}

function openPlannerForCurrentWeekEdit() {
  const context = getCurrentContext();
  if (!context.started || !hasWeekPlan(context.currentWeekNumber)) {
    return;
  }
  uiState.planner = createPlannerDraft(context.currentWeekNumber, "edit");
  showScreen("planner");
  renderPlanner();
}

function getCurrentSuggestion(periodKey) {
  const session = uiState.planner.suggestions[periodKey];
  const pool = getEasySuggestionPool(periodKey);
  const index = session.poolIndexes[session.cursor];
  return pool[index];
}

function nextSuggestion(periodKey) {
  const session = uiState.planner.suggestions[periodKey];
  session.cursor += 1;
  if (session.cursor >= session.poolIndexes.length) {
    session.cursor = 0;
    session.wrapCount += 1;
  }
  renderPlannerSuggestion();
}

function addSuggestedHabit(periodKey) {
  const habit = getCurrentSuggestion(periodKey);
  if (!habit) {
    return;
  }
  const draftList = uiState.planner.habits[periodKey];
  if (!draftList.find((item) => item.label === habit.label)) {
    draftList.push(makeHabit(periodKey, habit.label, "suggested"));
  }
  renderPlanner();
}

function togglePlannerHabit(periodKey, habit) {
  const draftList = uiState.planner.habits[periodKey];
  const existingIndex = draftList.findIndex((item) => item.id === habit.id || item.label === habit.label);
  if (existingIndex >= 0) {
    draftList.splice(existingIndex, 1);
  } else {
    draftList.push({ ...habit });
  }
  renderPlanner();
}

function addCustomPlannerHabit() {
  const label = elements.customHabitInput.value.trim();
  if (!label) {
    return;
  }
  const periodKey = getPlannerStepKey();
  uiState.planner.habits[periodKey].push({
    id: `custom:${periodKey}:${getAppNow().getTime()}:${Math.random().toString(16).slice(2)}`,
    label,
    origin: "custom"
  });
  elements.customHabitInput.value = "";
  renderPlanner();
}

function savePlannerDraft() {
  const draft = uiState.planner;
  const minimum = getPlannerMinimum();
  const allPeriodsValid = PERIODS.every((period) => draft.habits[period.key].length >= minimum);
  if (!allPeriodsValid) {
    return;
  }

  const context = getCurrentContext();
  let effectiveOrder;
  if (draft.mode === "edit") {
    const nextDescriptor = getNextPeriodDescriptor(context);
    effectiveOrder = nextDescriptor ? nextDescriptor.order : getWeekStartEffectiveOrder(draft.weekNumber);
  } else {
    effectiveOrder = getWeekStartEffectiveOrder(draft.weekNumber);
  }

  state.planRevisions.push({
    id: `revision:${draft.weekNumber}:${getAppNow().getTime()}`,
    weekNumber: draft.weekNumber,
    effectiveOrder,
    createdAt: getAppNow().toISOString(),
    habits: clonePlanRevisionHabits(draft.habits)
  });
  if (draft.mode === "new") {
    uiState.welcomeNotice = `Week ${draft.weekNumber} plan locked. ${nextPoolMessage("motivationQuotes")}`;
  }
  saveState();
  uiState.planner = null;
  routeAfterMutation();
}

function openReport(descriptor = null) {
  const due = getDueDescriptors();
  uiState.reportDescriptor = descriptor || due[0] || null;
  if (!uiState.reportDescriptor) {
    showScreen("welcome");
    return;
  }
  showScreen("report");
  renderReport();
}

function saveReport() {
  const descriptor = uiState.reportDescriptor;
  if (!descriptor) {
    return;
  }

  const plannedHabits = getPlanForDescriptor(descriptor);
  const checkedIds = Array.from(
    elements.reportHabitList.querySelectorAll("input[type='checkbox']:checked")
  ).map((input) => input.getAttribute("data-habit-id"));
  const percent = getPercentForCompletion(checkedIds.length, plannedHabits.length);

  state.periodRecords[descriptor.id] = {
    status: "reported",
    dayNumber: descriptor.dayNumber,
    weekNumber: descriptor.weekNumber,
    periodKey: descriptor.periodKey,
    dateLabel: descriptor.dateLabel,
    plannedHabits,
    completedHabitIds: checkedIds,
    percent,
    note: descriptor.periodKey === "night" ? elements.nightNote.value.trim() : "",
    savedAt: getAppNow().toISOString()
  };
  if (percent < 40) {
    uiState.welcomeNotice = nextPoolMessage("recoveryQuotes");
  } else {
    uiState.welcomeNotice = null;
  }
  delete state.pendingWindows[descriptor.id];
  saveState();

  const remainingDue = getDueDescriptors();
  if (remainingDue.length) {
    showBackfillPrompt(remainingDue);
    return;
  }

  uiState.reportDescriptor = null;
  showScreen("welcome");
  renderAll();
}

function showBackfillPrompt(dueDescriptors) {
  uiState.reportDescriptor = dueDescriptors[0];
  const recovery = getStickyPoolMessage("recoveryQuotes", `backfill:${dueDescriptors[0].id}`);
  elements.backfillTitle.textContent = "Older time periods are still open today.";
  elements.backfillCopy.textContent = `There ${
    dueDescriptors.length === 1 ? "is 1 missing time period" : `are ${dueDescriptors.length} missing time periods`
  } still available today. If you do not fill them before the day changes at 04:00, they will turn blank. ${recovery}`;
  showScreen("backfill");
}

function getMessagePool(poolKey) {
  const directPool = window.DISCIPLINE_MESSAGE_POOLS?.[poolKey];
  if (Array.isArray(directPool) && directPool.length) {
    return directPool.slice(0, 666);
  }

  const parts = MESSAGE_POOL_PARTS[poolKey] || MESSAGE_POOL_PARTS.motivationQuotes;
  const results = [];
  parts.openings.forEach((opening) => {
    parts.middles.forEach((middle) => {
      parts.closers.forEach((closer) => {
        results.push(`${opening}, ${middle} ${closer}`);
      });
    });
  });
  return results.slice(0, 666);
}

function nextPoolMessage(poolKey) {
  const messages = getMessagePool(poolKey);
  if (!state.messageEngines) {
    state.messageEngines = hydrateMessageEngines();
  }
  const engine = state.messageEngines[poolKey] || createMessageEngine();
  const recent = engine.recentIds || [];
  let deck = Array.isArray(engine.deck) ? engine.deck : [];

  if (!deck.length) {
    deck = shuffle(messages.map((_, index) => index));
  }

  let nextId = deck.find((candidate) => !recent.includes(candidate));
  if (nextId === undefined) {
    deck = shuffle(messages.map((_, index) => index));
    nextId = deck[0];
  }

  deck = deck.filter((candidate) => candidate !== nextId);
  recent.push(nextId);
  while (recent.length > MESSAGE_POOL_RECENT_LIMIT) {
    recent.shift();
  }

  state.messageEngines[poolKey] = {
    deck,
    recentIds: recent
  };
  saveState();
  return messages[nextId];
}

function getStickyPoolMessage(poolKey, stickyKey) {
  if (!uiState.stickyMessages[stickyKey]) {
    uiState.stickyMessages[stickyKey] = nextPoolMessage(poolKey);
  }
  return uiState.stickyMessages[stickyKey];
}

function getMotivationSessionKey() {
  const context = getCurrentContext();
  if (context.started) {
    return `day-${context.currentDayNumber}:${context.currentPeriodKey}`;
  }
  return `prestart:${context.currentDateLabel}:${context.currentPeriodKey}`;
}

function getMotivationLimitMessage() {
  return `You have used ${MOTIVATION_SESSION_LIMIT} motivation prompts in this time period. Enough input for now. Go do one clean action, then come back in the next time period.`;
}

function nextUserMotivationPrompt() {
  const sessionKey = getMotivationSessionKey();
  if (!state.motivationLimits) {
    state.motivationLimits = {};
  }

  const used = Number(state.motivationLimits[sessionKey]) || 0;
  if (used >= MOTIVATION_SESSION_LIMIT) {
    return {
      text: getMotivationLimitMessage(),
      limited: true,
      count: MOTIVATION_SESSION_LIMIT,
      limit: MOTIVATION_SESSION_LIMIT
    };
  }

  const count = used + 1;
  state.motivationLimits[sessionKey] = count;
  saveState();
  return {
    text: nextPoolMessage("motivationQuotes"),
    limited: count >= MOTIVATION_SESSION_LIMIT,
    count,
    limit: MOTIVATION_SESSION_LIMIT
  };
}

function showQuoteText(result) {
  elements.quoteText.textContent = result.text;
  if (result.count && result.limit) {
    elements.quoteCounter.hidden = false;
    elements.quoteCounter.textContent = `Motivation ${result.count}/${result.limit}${
      result.limited ? " - locked until next time period" : ""
    }`;
  } else {
    elements.quoteCounter.hidden = true;
    elements.quoteCounter.textContent = "";
  }
  elements.quoteNext.disabled = result.limited;
  elements.quoteNext.textContent = result.limited ? "Locked until next period" : "Another one";
}

function openQuoteModal(poolKey = "motivationQuotes") {
  uiState.quotePoolKey = poolKey;
  elements.quoteKicker.textContent = MESSAGE_POOL_LABELS[poolKey] || "Motivation";
  if (poolKey === "motivationQuotes") {
    showQuoteText(nextUserMotivationPrompt());
  } else {
    showQuoteText({
      text: nextPoolMessage(poolKey),
      limited: false
    });
  }
  elements.quoteModal.classList.remove("modal-hidden");
  elements.quoteModal.setAttribute("aria-hidden", "false");
}

function closeQuoteModal() {
  elements.quoteModal.classList.add("modal-hidden");
  elements.quoteModal.setAttribute("aria-hidden", "true");
}

function getPrimaryActionState() {
  const context = getCurrentContext();
  if (!context.started) {
    return {
      label: "Start challenge",
      action: "start"
    };
  }

  if (!hasWeekPlan(context.currentWeekNumber)) {
    return {
      label: `Plan week ${context.currentWeekNumber}`,
      action: "plan"
    };
  }

  const due = getDueDescriptors();
  if (due.length) {
    const latest = due[0];
    return {
      label: `Report ${latest.periodLabel}`,
      action: "report",
      descriptor: latest
    };
  }

  return {
    label: `Come back in ${formatMinutesAsCountdown(getMinutesUntilNextReport(context))}`,
    action: "wait"
  };
}

function showScreen(screenName) {
  uiState.screen = screenName;
  elements.appShell.dataset.screen = screenName;
  Object.entries(elements.screens).forEach(([name, element]) => {
    element.classList.toggle("screen-hidden", name !== screenName);
  });
}

function renderWelcome() {
  syncPendingWindows();
  updateInstallButtonVisibility();
  const context = getCurrentContext();
  const primary = getPrimaryActionState();
  const todayPercent = getTodayPercent(context);
  const weekPercent = getWeekPercent(context);

  if (!context.started) {
    elements.welcomeState.textContent = "Ready";
    elements.welcomeState.dataset.tone = "orange";
    elements.welcomeDay.textContent = "Ready to start";
    elements.welcomeCopy.textContent =
      "Start the challenge when you are ready to report honestly and build one time period at a time.";
    elements.currentPeriod.textContent = getPeriodByKey(context.currentPeriodKey).label;
    elements.nextReport.textContent = "Press start";
    elements.welcomeNote.textContent =
      "Week 1 begins with 1 habit in the morning, 1 in the afternoon/evening, and 1 at night.";
    elements.exportTrigger.hidden = true;
    elements.restartTrigger.hidden = true;
    elements.historyTrigger.hidden = true;
    elements.editPlanTrigger.hidden = true;
  } else {
    const due = getDueDescriptors();
    const hasCurrentWeekPlan = hasWeekPlan(context.currentWeekNumber);
    elements.exportTrigger.hidden = false;
    elements.restartTrigger.hidden = false;
    elements.historyTrigger.hidden = !hasCurrentWeekPlan;
    elements.editPlanTrigger.hidden = !hasWeekPlan(context.currentWeekNumber);
    elements.welcomeDay.textContent = `Day ${context.currentDayNumber}`;
    elements.currentPeriod.textContent = getPeriodByKey(context.currentPeriodKey).label;

    if (!hasCurrentWeekPlan) {
      elements.welcomeState.textContent = `Week ${context.currentWeekNumber} plan needed`;
      elements.welcomeState.dataset.tone = "yellow";
      elements.welcomeCopy.textContent =
        "A new week has started. Plan this week before you can continue reporting.";
      elements.nextReport.textContent = `Plan week ${context.currentWeekNumber}`;
      elements.welcomeNote.textContent =
        "This app blocks the week until the new minimum habits are chosen for all three time periods.";
    } else if (due.length) {
      elements.welcomeState.textContent = "Report due";
      elements.welcomeState.dataset.tone = "orange";
      elements.welcomeCopy.textContent = `Report the ${due[0].periodLabel.toLowerCase()} result for Day ${due[0].dayNumber}.`;
      elements.nextReport.textContent = `${due[0].periodLabel} of Day ${due[0].dayNumber}`;
      elements.welcomeNote.textContent =
        due.length > 1
          ? `You also have ${due.length - 1} older missing time period${
              due.length === 2 ? "" : "s"
            } available today.`
          : "You are only being asked to report what has already finished.";
    } else {
      elements.welcomeState.textContent = "Caught up";
      elements.welcomeState.dataset.tone = todayPercent !== null ? getToneForPercent(todayPercent) : "green";
      elements.welcomeCopy.textContent =
        "No report is available right now. The app will ask only after the current time period has ended.";
      elements.nextReport.textContent = `In ${formatMinutesAsCountdown(getMinutesUntilNextReport(context))}`;
      elements.welcomeNote.textContent =
        "You can still view progress, edit the current week plan for future periods, or export results.";
    }
  }

  if (context.started && uiState.welcomeNotice) {
    elements.welcomeNote.textContent = uiState.welcomeNotice;
  }

  elements.todayPercent.textContent = formatPercentLabel(todayPercent);
  elements.weekPercent.textContent = formatPercentLabel(weekPercent);
  elements.todayPercent.parentElement.dataset.tone = getToneForPercent(todayPercent);
  elements.weekPercent.parentElement.dataset.tone = getToneForPercent(weekPercent);
  elements.primaryAction.textContent = primary.label;
  elements.primaryAction.disabled = primary.action === "wait";
  elements.primaryAction.dataset.action = primary.action;
}

function renderDebugClock() {
  const enabled = isDebugClockEnabled();
  elements.debugNow.closest(".debug-clock").hidden = !enabled;
  if (!enabled) {
    return;
  }

  const offsetMinutes = getDebugOffsetMinutes();
  const modeLabel = offsetMinutes ? "Simulated" : "Real";
  elements.debugNow.textContent = `${modeLabel}: ${formatDebugDate(getAppNow())} (${formatDebugOffset(
    offsetMinutes
  )})`;
  elements.debugReset.hidden = offsetMinutes === 0;
}

function renderPlannerOverview() {
  const draft = uiState.planner;
  const minimum = getWeekMinimum(draft.weekNumber);
  const currentContext = getCurrentContext();
  const effectiveText =
    draft.mode === "edit" && currentContext.started
      ? "Changes start from the next time period."
      : "This plan starts with the current week.";

  elements.plannerOverview.innerHTML = `
    <article class="overview-card">
      <p class="small-label">Minimum this week</p>
      <strong>${minimum} habit${minimum === 1 ? "" : "s"} per time period</strong>
    </article>
    <article class="overview-card">
      <p class="small-label">Rule</p>
      <strong>More is allowed. Percentage uses everything you selected.</strong>
    </article>
    <article class="overview-card">
      <p class="small-label">Effect</p>
      <strong>${escapeHtml(effectiveText)}</strong>
    </article>
  `;
}

function renderPlannerSidebar() {
  const draft = uiState.planner;
  const minimum = getPlannerMinimum();
  elements.plannerSidebar.innerHTML = PERIODS.map((period, index) => {
    const selectedCount = draft.habits[period.key].length;
    const stateLabel =
      index === draft.stepIndex ? "active" : isPlannerPeriodUnlocked(period.key) ? "open" : "locked";
    return `
      <button class="period-tile" type="button" data-period-key="${period.key}" data-state="${stateLabel}">
        <span class="small-label">${period.label}</span>
        <strong>${selectedCount} selected</strong>
        <span class="subtle">Minimum ${minimum}</span>
      </button>
    `;
  }).join("");
}

function renderPlannerOptions() {
  const periodKey = getPlannerStepKey();
  const selected = uiState.planner.habits[periodKey];
  const presetHabits = PRESET_HABITS[periodKey].map((label) => makeHabit(periodKey, label));
  const customHabits = selected.filter((habit) => !presetHabits.find((preset) => preset.label === habit.label));
  const combined = uniqueHabitList([...presetHabits, ...customHabits]);

  elements.selectedHabits.innerHTML = selected.length
    ? selected.map((habit) => `<span class="tag">${escapeHtml(habit.label)}</span>`).join("")
    : `<span class="tag tag-empty">Nothing selected yet</span>`;

  elements.presetOptions.innerHTML = combined
    .map((habit) => {
      const isSelected = selected.some((item) => item.label === habit.label);
      return `
        <button
          class="option-button"
          type="button"
          data-habit-id="${escapeHtml(habit.id)}"
          data-habit-label="${escapeHtml(habit.label)}"
          data-selected="${isSelected ? "true" : "false"}"
        >
          ${escapeHtml(habit.label)}
        </button>
      `;
    })
    .join("");

  const minimum = getPlannerMinimum();
  if (selected.length > minimum) {
    const accountability = getStickyPoolMessage(
      "accountabilityQuotes",
      `planner-overload:${uiState.planner.weekNumber}:${periodKey}`
    );
    elements.plannerSupportNote.textContent = `You selected ${selected.length}. ${accountability}`;
  } else {
    elements.plannerSupportNote.textContent = "";
  }
}

function renderPlannerSuggestion() {
  const weekNumber = uiState.planner.weekNumber;
  const minimum = getPlannerMinimum();
  const periodKey = getPlannerStepKey();
  const selectedCount = uiState.planner.habits[periodKey].length;

  if (weekNumber === 1) {
    elements.suggestionPanel.classList.add("suggestion-hidden");
    elements.suggestionWarning.textContent = "";
    return;
  }

  const suggestion = getCurrentSuggestion(periodKey);
  const session = uiState.planner.suggestions[periodKey];
  const suggestionNumber = session.cursor + 1;
  elements.suggestionPanel.classList.remove("suggestion-hidden");
  elements.suggestionCopy.textContent = suggestion ? suggestion.label : "";
  if (session.wrapCount > 0) {
    elements.suggestionWarning.textContent =
      "You have seen the 14 easy suggestions for this time period. They will now cycle again. Pick one and move forward.";
  } else if (selectedCount >= minimum) {
    elements.suggestionWarning.textContent = `Easy suggestion ${suggestionNumber}/14. If your selected plan feels too heavy, use this and remove one harder habit.`;
  } else {
    elements.suggestionWarning.textContent = `Easy suggestion ${suggestionNumber}/14. Use this if the normal options feel too hard.`;
  }
}

function renderPlanner() {
  const draft = uiState.planner;
  const periodKey = getPlannerStepKey();
  const period = getPeriodByKey(periodKey);
  const minimum = getPlannerMinimum();

  elements.plannerTitle.textContent = `Plan week ${draft.weekNumber}`;
  elements.plannerCopy.textContent = `This week needs ${minimum} habit${
    minimum === 1 ? "" : "s"
  } in the morning, ${minimum} in the afternoon/evening, and ${minimum} at night.`;
  elements.plannerPeriodTitle.textContent = period.label;
  elements.plannerTargetCount.textContent = String(minimum);
  elements.plannerPeriodCopy.textContent =
    periodKey === "morning"
      ? "Pick habits you can actually perform. The goal is repetition, not overbuilding."
      : periodKey === "afternoon"
        ? "Afternoon / evening habits should help you stay clean through the middle of the day."
        : "Night habits should leave tomorrow lighter than today felt.";

  renderPlannerOverview();
  renderPlannerSidebar();
  renderPlannerOptions();
  renderPlannerSuggestion();

  elements.plannerPrev.disabled = draft.stepIndex === 0;
  elements.plannerNext.disabled =
    draft.stepIndex === PERIODS.length - 1 ||
    uiState.planner.habits[periodKey].length < minimum;
  elements.plannerSave.classList.toggle(
    "action-button-hidden",
    PERIODS.some((entry) => uiState.planner.habits[entry.key].length < minimum)
  );
}

function renderReport() {
  const descriptor = uiState.reportDescriptor;
  const plannedHabits = getPlanForDescriptor(descriptor);
  const periodRecord = state.periodRecords[descriptor.id];
  const checkedIds = periodRecord ? periodRecord.completedHabitIds : [];

  elements.reportTitle.textContent = `${descriptor.periodLabel} of Day ${descriptor.dayNumber}`;
  elements.reportCopy.textContent = `Report the ${descriptor.periodLabel.toLowerCase()} period from ${formatShortDateLabel(
    descriptor.dateLabel
  )}. Leave items unchecked if they did not happen.`;
  elements.reportDayLabel.textContent = `Day ${descriptor.dayNumber}`;
  elements.reportPeriodLabel.textContent = descriptor.periodLabel;
  elements.reportHabitList.innerHTML = plannedHabits
    .map((habit) => {
      const isChecked = checkedIds.includes(habit.id);
      return `
        <label class="habit-row">
          <input type="checkbox" data-habit-id="${escapeHtml(habit.id)}" ${isChecked ? "checked" : ""} />
          <span>${escapeHtml(habit.label)}</span>
        </label>
      `;
    })
    .join("");

  if (descriptor.periodKey === "night") {
    elements.nightNoteField.classList.remove("field-hidden");
    elements.nightNote.value = periodRecord?.note || "";
  } else {
    elements.nightNoteField.classList.add("field-hidden");
    elements.nightNote.value = "";
  }

  updateReportPreview();
}

function updateReportPreview() {
  const total = elements.reportHabitList.querySelectorAll("input[type='checkbox']").length;
  const checked = elements.reportHabitList.querySelectorAll("input[type='checkbox']:checked").length;
  elements.reportPreview.textContent = formatPercentLabel(getPercentForCompletion(checked, total));
}

function renderHistory() {
  const context = getCurrentContext();
  if (!context.started) {
    elements.historySummary.innerHTML = "";
    elements.historyList.innerHTML = `<article class="day-card"><p>No history yet.</p></article>`;
    return;
  }

  const todayPercent = getTodayPercent(context);
  const weekPercent = getWeekPercent(context);
  const completedDays = [];
  const blankDays = [];

  for (let dayNumber = 1; dayNumber <= context.currentDayNumber; dayNumber += 1) {
    const status = getDayStatus(dayNumber, context);
    if (status.mode === "complete") {
      completedDays.push(status.percent);
    }
    if (status.mode === "blank") {
      blankDays.push(dayNumber);
    }
  }

  elements.historySummary.innerHTML = `
    <article class="history-summary-card" data-tone="${getToneForPercent(todayPercent)}">
      <span class="small-label">Today so far</span>
      <strong>${formatPercentLabel(todayPercent)}</strong>
    </article>
    <article class="history-summary-card" data-tone="${getToneForPercent(weekPercent)}">
      <span class="small-label">This week</span>
      <strong>${formatPercentLabel(weekPercent)}</strong>
    </article>
    <article class="history-summary-card" data-tone="green">
      <span class="small-label">Complete days</span>
      <strong>${completedDays.length}</strong>
    </article>
    <article class="history-summary-card" data-tone="${blankDays.length ? "orange" : "grey"}">
      <span class="small-label">Blank days</span>
      <strong>${blankDays.length}</strong>
    </article>
  `;

  const cards = [];
  for (let dayNumber = context.currentDayNumber; dayNumber >= 1; dayNumber -= 1) {
    const dateLabel = addDaysLabel(state.challenge.startDateLabel, dayNumber - 1);
    const dayStatus = getDayStatus(dayNumber, context);
    const available = getAvailablePeriodKeysForDay(dayNumber);
    const periodBoxes = available
      .map((periodKey) => {
        const descriptor = buildDescriptor(dayNumber, periodKey);
        const record = state.periodRecords[descriptor.id];
        let label = "Blank";
        let tone = "grey";

        if (dayStatus.mode === "blank") {
          label = "Blank";
        } else if (record && record.status === "reported") {
          label = formatPercentLabel(record.percent);
          tone = getToneForPercent(record.percent);
        } else if (state.pendingWindows[descriptor.id]) {
          label = "Pending";
          tone = "yellow";
        } else if (dayNumber === context.currentDayNumber && PERIOD_INDEX[periodKey] >= PERIOD_INDEX[context.currentPeriodKey]) {
          label = "Open later";
        }

        return `
          <article class="period-box" data-tone="${tone}">
            <span class="small-label">${escapeHtml(getPeriodByKey(periodKey).label)}</span>
            <strong>${escapeHtml(label)}</strong>
          </article>
        `;
      })
      .join("");

    let noteMarkup = "";
    const nightRecord = state.periodRecords[getPeriodId(dayNumber, "night")];
    if (
      nightRecord &&
      nightRecord.status === "reported" &&
      nightRecord.note &&
      context.currentDayNumber - dayNumber >= 30
    ) {
      noteMarkup = `<p class="history-note">${escapeHtml(nightRecord.note)}</p>`;
    }

    cards.push(`
      <article class="day-card" data-blank="${dayStatus.mode === "blank" ? "true" : "false"}">
        <div class="day-card-head">
          <div>
            <p class="kicker">Day ${dayNumber}</p>
            <h3>${formatShortDateLabel(dateLabel)}</h3>
          </div>
          <span class="small-pill">${formatPercentLabel(dayStatus.percent)}</span>
        </div>
        <p class="history-meta">${
          dayStatus.mode === "blank"
            ? "This day was not fully reported in time, so it stays blank."
            : `Week ${getWeekNumber(dayNumber)} · ${formatDateLabel(dateLabel)}`
        }</p>
        <div class="period-row">${periodBoxes}</div>
        ${noteMarkup}
      </article>
    `);
  }

  elements.historyList.innerHTML = cards.join("");
}

function renderAll() {
  renderDebugClock();
  renderWelcome();
  if (uiState.screen === "planner" && uiState.planner) {
    renderPlanner();
  }
  if (uiState.screen === "report" && uiState.reportDescriptor) {
    renderReport();
  }
  if (uiState.screen === "history") {
    renderHistory();
  }
}

function moveDebugClock(minutes) {
  if (!isDebugClockEnabled()) {
    return;
  }
  state.debugTime.offsetMinutes = getDebugOffsetMinutes() + minutes;
  saveState();
  uiState.reportDescriptor = null;
  routeAfterMutation();
}

function resetDebugClock() {
  if (!isDebugClockEnabled()) {
    return;
  }
  state.debugTime.offsetMinutes = 0;
  saveState();
  uiState.reportDescriptor = null;
  routeAfterMutation();
}

function routeAfterMutation() {
  const context = getCurrentContext();
  if (!context.started) {
    showScreen("welcome");
    renderAll();
    return;
  }

  if (!hasWeekPlan(context.currentWeekNumber)) {
    showScreen("welcome");
    renderAll();
    return;
  }

  const due = getDueDescriptors();
  if (due.length) {
    openReport(due[0]);
    return;
  }

  showScreen("welcome");
  renderAll();
}

function exportResults() {
  const context = getCurrentContext();
  if (!context.started) {
    return;
  }

  const rows = [["day", "date", "period", "status", "percent", "planned_habits", "completed_habits", "note"]];

  for (let dayNumber = 1; dayNumber <= context.currentDayNumber; dayNumber += 1) {
    const dateLabel = addDaysLabel(state.challenge.startDateLabel, dayNumber - 1);
    const available = getAvailablePeriodKeysForDay(dayNumber);
    available.forEach((periodKey) => {
      const periodId = getPeriodId(dayNumber, periodKey);
      const record = state.periodRecords[periodId];
      if (!record) {
        return;
      }

      rows.push([
        String(dayNumber),
        dateLabel,
        getPeriodByKey(periodKey).label,
        record.status,
        record.percent === null || record.percent === undefined ? "" : String(record.percent),
        (record.plannedHabits || []).map((habit) => habit.label).join(" | "),
        (record.plannedHabits || [])
          .filter((habit) => (record.completedHabitIds || []).includes(habit.id))
          .map((habit) => habit.label)
          .join(" | "),
        record.note || ""
      ]);
    });
  }

  const csv = rows
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "discipline-results.csv";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function handlePrimaryAction() {
  const primary = getPrimaryActionState();
  if (primary.action !== "wait") {
    uiState.welcomeNotice = null;
  }
  if (primary.action === "start") {
    startChallenge();
    return;
  }
  if (primary.action === "plan") {
    openPlanner("new");
    return;
  }
  if (primary.action === "report") {
    openReport(primary.descriptor);
  }
}

function bindEvents() {
  elements.primaryAction.addEventListener("click", handlePrimaryAction);
  elements.installTrigger.addEventListener("click", installAndroidApp);
  elements.syncTrigger.addEventListener("click", openSyncModal);
  elements.syncCreate.addEventListener("click", createSyncAccount);
  elements.syncUpload.addEventListener("click", uploadSyncData);
  elements.syncDownload.addEventListener("click", downloadSyncData);
  elements.syncChangePassword.addEventListener("click", changeSyncPassword);
  elements.syncClose.addEventListener("click", closeSyncModal);
  elements.syncModal.addEventListener("click", (event) => {
    if (event.target === elements.syncModal) {
      closeSyncModal();
    }
  });
  elements.debugForward.addEventListener("click", () => moveDebugClock(3 * 60));
  elements.debugReset.addEventListener("click", resetDebugClock);
  elements.motivateTrigger.addEventListener("click", () => {
    openQuoteModal("motivationQuotes");
  });
  elements.historyTrigger.addEventListener("click", () => {
    showScreen("history");
    renderHistory();
  });
  elements.historyClose.addEventListener("click", () => {
    showScreen("welcome");
    renderWelcome();
  });
  elements.exportTrigger.addEventListener("click", exportResults);
  elements.restartTrigger.addEventListener("click", () => {
    if (!window.confirm("Restart the challenge and clear saved progress?")) {
      return;
    }
    Object.assign(state, createDefaultState());
    saveState();
    uiState.planner = null;
    uiState.reportDescriptor = null;
    showScreen("welcome");
    renderAll();
  });
  elements.editPlanTrigger.addEventListener("click", openPlannerForCurrentWeekEdit);

  elements.plannerClose.addEventListener("click", routeAfterMutation);
  elements.plannerPrev.addEventListener("click", () => {
    uiState.planner.stepIndex = Math.max(0, uiState.planner.stepIndex - 1);
    renderPlanner();
  });
  elements.plannerNext.addEventListener("click", () => {
    const currentKey = getPlannerStepKey();
    if (uiState.planner.habits[currentKey].length < getPlannerMinimum()) {
      return;
    }
    uiState.planner.stepIndex = Math.min(PERIODS.length - 1, uiState.planner.stepIndex + 1);
    renderPlanner();
  });
  elements.plannerSave.addEventListener("click", savePlannerDraft);
  elements.addCustomHabit.addEventListener("click", addCustomPlannerHabit);
  elements.customHabitInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addCustomPlannerHabit();
    }
  });
  elements.presetOptions.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }
    const button = target.closest(".option-button");
    if (!(button instanceof HTMLElement)) {
      return;
    }
    const periodKey = getPlannerStepKey();
    const habit = {
      id: button.dataset.habitId,
      label: button.dataset.habitLabel,
      origin: "mixed"
    };
    togglePlannerHabit(periodKey, habit);
  });
  elements.plannerSidebar.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }
    const button = target.closest("[data-period-key]");
    if (!(button instanceof HTMLElement)) {
      return;
    }
    const periodKey = button.dataset.periodKey;
    if (!periodKey || !isPlannerPeriodUnlocked(periodKey)) {
      const accountability = getStickyPoolMessage(
        "accountabilityQuotes",
        `planner-locked:${uiState.planner.weekNumber}:${periodKey || "unknown"}`
      );
      elements.plannerSupportNote.textContent = `Finish the previous time period first. ${accountability}`;
      return;
    }
    uiState.planner.stepIndex = PERIOD_INDEX[periodKey];
    renderPlanner();
  });
  elements.useSuggestion.addEventListener("click", () => {
    addSuggestedHabit(getPlannerStepKey());
  });
  elements.nextSuggestion.addEventListener("click", () => {
    nextSuggestion(getPlannerStepKey());
  });

  elements.reportHabitList.addEventListener("change", updateReportPreview);
  elements.reportSave.addEventListener("click", saveReport);
  elements.reportClose.addEventListener("click", () => {
    showScreen("welcome");
    renderWelcome();
  });
  elements.backfillContinue.addEventListener("click", () => {
    openReport(uiState.reportDescriptor);
  });
  elements.backfillSkip.addEventListener("click", () => {
    uiState.welcomeNotice = nextPoolMessage("recoveryQuotes");
    uiState.reportDescriptor = null;
    showScreen("welcome");
    renderWelcome();
  });

  elements.quoteNext.addEventListener("click", () => {
    if (uiState.quotePoolKey === "motivationQuotes") {
      showQuoteText(nextUserMotivationPrompt());
      return;
    }
    showQuoteText({
      text: nextPoolMessage(uiState.quotePoolKey),
      limited: false
    });
  });
  elements.quoteClose.addEventListener("click", closeQuoteModal);
  elements.quoteModal.addEventListener("click", (event) => {
    if (event.target === elements.quoteModal) {
      closeQuoteModal();
    }
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || !window.location.protocol.startsWith("http")) {
    return;
  }
  navigator.serviceWorker.register("./discipline-sw.js").catch(() => {
    return;
  });
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  uiState.deferredInstallPrompt = event;
  updateInstallButtonVisibility();
});

window.addEventListener("appinstalled", () => {
  uiState.deferredInstallPrompt = null;
  uiState.welcomeNotice = "Installed. Open Reset30 from your Android home screen when you want.";
  updateInstallButtonVisibility();
  renderWelcome();
});

bindEvents();
renderAll();
registerServiceWorker();
