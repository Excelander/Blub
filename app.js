const STORAGE_KEY_PROFILE = "pflegefuchs_profile_v1";
const STORAGE_KEY_PERSONAL = "pflegefuchs_personal_v1";

const modeButtons = document.querySelectorAll(".mode-btn");
const inputPanel = document.getElementById("inputPanel");
const queryPanel = document.getElementById("queryPanel");
const profileForm = document.getElementById("profileForm");
const personalizeForm = document.getElementById("personalizeForm");
const profilePreview = document.getElementById("profilePreview");
const foxMessage = document.getElementById("foxMessage");
const saveStatus = document.getElementById("saveStatus");
const queryResult = document.getElementById("queryResult");
const queryField = document.getElementById("queryField");
const queryButton = document.getElementById("queryButton");
const personalizeStatus = document.getElementById("personalizeStatus");
const avatarPreview = document.getElementById("avatarPreview");
const foxMascot = document.getElementById("foxMascot");

let mode = "input";
let profile = {
  name: "",
  hobby: "",
  age: "",
};
let personalization = {
  accentColor: "#f97316",
  avatarEmoji: "🦊",
  customGreeting: "",
  foxSpeed: 1,
};

function setFoxMessage(text) {
  foxMessage.textContent = text;
}

function updateMode(newMode) {
  mode = newMode;
  const isInput = mode === "input";

  modeButtons.forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-checked", active ? "true" : "false");
  });

  inputPanel.classList.toggle("hidden", !isInput);
  queryPanel.classList.toggle("hidden", isInput);

  if (isInput) {
    setFoxMessage("Prima! Trage Name, Hobby und Alter ein. Ich passe auf alles auf.");
  } else {
    setFoxMessage("Alles klar. Wähle jetzt die Information, die du abfragen möchtest.");
  }
}

function renderProfilePreview() {
  const rows = [
    { label: "Name", value: profile.name || "—" },
    { label: "Hobby", value: profile.hobby || "—" },
    { label: "Alter", value: profile.age || "—" },
  ];

  profilePreview.innerHTML = rows
    .map(
      (row) => `
      <article class="preview-item">
        <span class="preview-label">${row.label}</span>
        <strong>${row.value}</strong>
      </article>
    `
    )
    .join("");
}

function saveProfile() {
  localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
}

function savePersonalization() {
  localStorage.setItem(STORAGE_KEY_PERSONAL, JSON.stringify(personalization));
}

function loadStoredData() {
  const storedProfile = localStorage.getItem(STORAGE_KEY_PROFILE);
  const storedPersonal = localStorage.getItem(STORAGE_KEY_PERSONAL);

  if (storedProfile) {
    try {
      profile = JSON.parse(storedProfile);
    } catch (error) {
      profile = { name: "", hobby: "", age: "" };
    }
  }

  if (storedPersonal) {
    try {
      personalization = { ...personalization, ...JSON.parse(storedPersonal) };
    } catch (error) {
      personalization = {
        accentColor: "#f97316",
        avatarEmoji: "🦊",
        customGreeting: "",
        foxSpeed: 1,
      };
    }
  }
}

function applyProfileToForm() {
  profileForm.name.value = profile.name || "";
  profileForm.hobby.value = profile.hobby || "";
  profileForm.age.value = profile.age || "";
}

function applyPersonalizationToForm() {
  personalizeForm.accentColor.value = personalization.accentColor || "#f97316";
  personalizeForm.avatarEmoji.value = personalization.avatarEmoji || "🦊";
  personalizeForm.customGreeting.value = personalization.customGreeting || "";
  personalizeForm.foxSpeed.value = personalization.foxSpeed || 1;
}

function applyPersonalizationToUi() {
  document.documentElement.style.setProperty("--accent", personalization.accentColor);
  avatarPreview.textContent = personalization.avatarEmoji || "🦊";

  const speed = Number(personalization.foxSpeed) || 1;
  document.documentElement.style.setProperty("--fox-speed", String(speed));
}

function onProfileSave(event) {
  event.preventDefault();

  const formData = new FormData(profileForm);
  profile = {
    name: String(formData.get("name") || "").trim(),
    hobby: String(formData.get("hobby") || "").trim(),
    age: String(formData.get("age") || "").trim(),
  };

  saveProfile();
  renderProfilePreview();

  saveStatus.textContent = "Profil erfolgreich gespeichert.";
  setFoxMessage(`Super, ${profile.name || "du"}! Dein Profil ist jetzt gespeichert.`);
}

function onQuery() {
  if (!profile.name && !profile.hobby && !profile.age) {
    queryResult.textContent = "Noch kein Profil vorhanden. Bitte zuerst Angaben speichern.";
    setFoxMessage("Ich finde noch kein Profil. Wechsle zu Eingabe und speichere deine Daten.");
    return;
  }

  const selectedField = queryField.value;
  let resultText = "";

  if (selectedField === "all") {
    resultText = `Name: ${profile.name || "—"} | Hobby: ${profile.hobby || "—"} | Alter: ${profile.age || "—"}`;
  } else if (selectedField === "name") {
    resultText = `Der Name lautet: ${profile.name || "—"}`;
  } else if (selectedField === "hobby") {
    resultText = `Das Hobby ist: ${profile.hobby || "—"}`;
  } else {
    resultText = `Das Alter ist: ${profile.age || "—"}`;
  }

  queryResult.textContent = resultText;
  setFoxMessage("Abfrage fertig. Wenn du möchtest, kann ich gleich die nächste Information zeigen.");
}

function onPersonalize(event) {
  event.preventDefault();

  const formData = new FormData(personalizeForm);
  const rawEmoji = String(formData.get("avatarEmoji") || "").trim();

  personalization = {
    accentColor: String(formData.get("accentColor") || "#f97316"),
    avatarEmoji: rawEmoji || "🦊",
    customGreeting: String(formData.get("customGreeting") || "").trim(),
    foxSpeed: Number(formData.get("foxSpeed") || 1),
  };

  applyPersonalizationToUi();
  savePersonalization();

  personalizeStatus.textContent = "Personalisierung gespeichert.";

  if (personalization.customGreeting) {
    setFoxMessage(personalization.customGreeting);
  } else {
    setFoxMessage("Sieht gut aus! Deine persönliche Ansicht ist aktiv.");
  }
}

function bindEvents() {
  modeButtons.forEach((button) => {
    button.addEventListener("click", () => updateMode(button.dataset.mode));
  });

  profileForm.addEventListener("submit", onProfileSave);
  queryButton.addEventListener("click", onQuery);
  personalizeForm.addEventListener("submit", onPersonalize);
}

function init() {
  loadStoredData();
  applyProfileToForm();
  applyPersonalizationToForm();
  applyPersonalizationToUi();
  renderProfilePreview();
  bindEvents();
  updateMode(mode);

  if (personalization.customGreeting) {
    setFoxMessage(personalization.customGreeting);
  }
}

init();
