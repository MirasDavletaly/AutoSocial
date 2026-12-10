// Localized third-party platform labels used only for browser automation selectors.
const LABELS = {
  create: ["create", "erstellen"],
  instagramPostFormat: ["post", "beitrag"],
  instagramReelFormat: ["reel", "reels"],
  instagramUploadTrigger: ["from computer", "select from computer", "vom computer", "ausw\u00e4hlen"],
  next: ["next", "weiter", "далее"],
  captionAttribute: ["caption", "beschreib"],
  share: ["share", "post", "publish", "teilen", "posten"],
  posted: ["shared", "posted", "geteilt", "ver\u00f6ffentlicht", "beitrag wurde geteilt"],
  error: ["error", "failed", "couldn't", "fehler", "nicht m\u00f6glich", "konnte nicht"],

  youtubeCreate: ["create", "erstellen", "\u0441\u043e\u0437\u0434\u0430\u0442\u044c"],
  youtubeUploadVideo: [
    "upload videos",
    "upload video",
    "videos hochladen",
    "video hochladen",
    "\u0434\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u0432\u0438\u0434\u0435\u043e",
    "\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044c \u0432\u0438\u0434\u0435\u043e",
  ],
  youtubeSelectFiles: ["select files", "dateien ausw\u00e4hlen", "\u0432\u044b\u0431\u0440\u0430\u0442\u044c \u0444\u0430\u0439\u043b\u044b"],
  youtubeTitleAttribute: ["title", "titel", "\u043d\u0430\u0437\u0432\u0430\u043d\u0438\u0435"],
  youtubeDescriptionAttribute: ["description", "beschreibung", "\u0440\u0430\u0441\u0441\u043a\u0430\u0436\u0438\u0442\u0435 \u0437\u0440\u0438\u0442\u0435\u043b\u044f\u043c"],
  youtubeNotMadeForKids: [
    "not made for kids",
    "nicht fur kinder",
    "nicht f\u00fcr kinder",
    "nicht speziell fur kinder",
    "nicht speziell f\u00fcr kinder",
    "\u043d\u0435 \u0434\u043b\u044f \u0434\u0435\u0442\u0435\u0439",
  ],
  youtubePublic: ["public", "\u00f6ffentlich", "\u043e\u0442\u043a\u0440\u044b\u0442\u044b\u0439 \u0434\u043e\u0441\u0442\u0443\u043f"],
  youtubePublish: ["publish", "ver\u00f6ffentlichen", "\u043e\u043f\u0443\u0431\u043b\u0438\u043a\u043e\u0432\u0430\u0442\u044c"],
  youtubeSave: ["save", "speichern", "\u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c"],
  youtubePublished: [
    "published",
    "processing",
    "ver\u00f6ffentlicht",
    "verarbeitet",
    "\u043e\u043f\u0443\u0431\u043b\u0438\u043a\u043e\u0432\u0430\u043d\u043e",
    "\u043e\u0431\u0440\u0430\u0431\u043e\u0442\u043a\u0430",
  ],

  tiktokSearchSounds: ["Search sounds", "Sounds suchen"],
  tiktokEdit: ["edit", "bearbeiten"],
  tiktokSounds: ["sound", "sounds", "audio"],
  tiktokText: ["text"],
  tiktokSave: ["Save", "Speichern"],
  tiktokCancel: ["Cancel", "Abbrechen"],
  tiktokShortContentCheck: ["short content check", "kurze inhaltsprufung", "kurze inhaltspr\u00fcfung"],
  tiktokEnable: ["enable", "turn on", "allow", "ok", "einschalten", "aktivieren"],
  tiktokContinue: ["got it", "continue", "verstanden", "weiter", "fortfahren"],
  tiktokLater: ["later", "not now", "skip", "spater", "spaeter", "sp\u00e4ter"],
  tiktokClose: ["cancel", "close", "abbrechen", "schliessen", "schlie\u00dfen"],
  tiktokPublish: ["publish", "post", "ver\u00f6ffentlichen", "veroeffentlichen", "publicar", "publier", "pubblica"],
  tiktokPublished: [
    "published",
    "posted",
    "success",
    "scheduled",
    "ver\u00f6ffentlicht",
    "veroeffentlicht",
    "erfolgreich",
    "geplant",
    "zur prufung eingereicht",
    "zur pr\u00fcfung eingereicht",
  ],
  tiktokFailed: [
    "failed",
    "error",
    "could not",
    "retry",
    "nicht moglich",
    "nicht m\u00f6glich",
    "fehlgeschlagen",
    "erneut versuchen",
  ],
  tiktokConfirm: [
    "publish",
    "post",
    "confirm",
    "continue",
    "ver\u00f6ffentlichen",
    "veroeffentlichen",
    "best\u00e4tigen",
    "bestaetigen",
    "fortfahren",
  ],
};

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function terms(...keys) {
  return keys.flatMap((key) => LABELS[key] || []);
}

function pattern(...keys) {
  const values = terms(...keys);
  if (values.length === 0) {
    throw new Error(`No platform UI labels configured for: ${keys.join(", ")}`);
  }
  return new RegExp(values.map(escapeRegExp).join("|"), "i");
}

function textSelector(selector, ...keys) {
  return terms(...keys)
    .map((value) => `${selector}:has-text("${value.replace(/"/g, '\\"')}")`)
    .join(", ");
}

function attrSelector(selector, attr, ...keys) {
  return terms(...keys)
    .map((value) => `${selector}[${attr}*="${value.replace(/"/g, '\\"')}" i]`)
    .join(", ");
}

module.exports = {
  attrSelector,
  pattern,
  terms,
  textSelector,
};
