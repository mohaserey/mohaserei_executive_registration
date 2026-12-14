const STORAGE_DRAFT_KEY = "mohaserei_ec_draft_v1";
const STORAGE_SUBMISSIONS_KEY = "mohaserei_ec_submissions_v1";

// Replace with your deployed Google Apps Script Web App URL (/exec)
const API_ENDPOINT = "https://script.google.com/macros/s/AKfycbwh24lBn1OptRjtS0wJI5KB-t2oSH3b9wzQVibhdg2vMQSSRXkoc2-NyWmA4UM0fc5g/exec";

let currentLang = "km";

const I18N = {
  km: {
    toolbarTitle: "ទម្រង់ចុះឈ្មោះសមាជិកគណៈកម្មាធិការប្រតិបត្តិ",
    btnSaveDraft: "💾 រក្សាទុកបណ្តោះអាសន្ន",
    btnExportJson: "📥 ទាញយក JSON",
    btnPrint: "🖨️ បោះពុម្ព / PDF",
    welcomePrefix: "សូមស្វាគមន៍ / Welcome,",
    savingText: "កំពុងរក្សាទុកទៅកាន់ Google Sheets...",
    savedText: "បានរក្សាទុកទៅកាន់ Google Sheets និងម៉ាស៊ីនដោយជោគជ័យ!",
    savedLocalOnly: "បានរក្សាទុកក្នុងម៉ាស៊ីន (សូមពិនិត្យ API_ENDPOINT ដើម្បីភ្ជាប់ Google Sheets)។",
    saveFailedPrefix: "បានរក្សាទុកក្នុងម៉ាស៊ីន ប៉ុន្តែផ្ញើទៅ Google Sheets មិនបានសម្រេច៖ ",
    draftSaved: "បានរក្សាទុកសេចក្តីព្រាងបណ្តោះអាសន្ន។",
    draftRestored: "បានផ្ទុកសេចក្តីព្រាងដែលបានរក្សាទុក។",
    jsonExported: "បានទាញយកឯកសារ JSON រួចរាល់។",
    formReset: "បានសម្អាតទម្រង់រួចរាល់។",
    confirmReset: "តើអ្នកពិតជាចង់សម្អាតទម្រង់ទាំងមូលមែនទេ?",
    orgTitle: "មហាសិរី MSN BUSINESS CENTER & មហាសិរី MSN ECOSYSTEMS",
    formTitle: "ទម្រង់ចុះឈ្មោះសមាជិកគណៈកម្មាធិការប្រតិបត្តិ",
    programTitle: "កម្មវិធី មេរៀនស្ពានជីវិត (Life Bridge Academy Business)",
    subtitleTags: "ប្រវត្តិរូបសង្ខេបលម្អិត • ផែនការគោលដៅ • សេចក្តីប្តេជ្ញាចិត្តជាថ្នាក់ដឹកនាំបង្កើតតម្លៃរួម",
    founderInfo: "អគ្គស្ថាបនិក និងប្រធានក្រុមប្រឹក្សាភិបាល៖ <strong>ឯ.ឧ មេណ្ឌក៏ មុនី</strong>",
    ceoInfo: "ប្រធាននាយកដ្ឋានធនធានមនុស្ស៖ <strong>លោក ប៉ោង សោភ័ណ</strong>",
    secretariatLabel: "ទំនាក់ទំនងលេខាធិការដ្ឋាន៖",
    regCodeLabel: "លេខកូដចុះបញ្ជី៖",
    sec1Title: "ផ្នែកទី ១៖ ប្រវត្តិរូបសង្ខេបលម្អិត (Detailed Executive Profile)",
    f1Label: "១. គោត្តនាម និងនាម (ភាសាខ្មែរ)",
    f1Ph: "បញ្ចូលគោត្តនាម និងនាមជាភាសាខ្មែរ...",
    f2Label: "២. គោត្តនាម និងនាម (អក្សរឡាតាំង)",
    f2Ph: "ENTER FULL NAME IN LATIN...",
    f3Label: "៣. ភេទ និងថ្ងៃខែឆ្នាំកំណើត",
    genderMale: "ប្រុស",
    genderFemale: "ស្រី",
    dobLabel: "ថ្ងៃខែឆ្នាំកំណើត៖",
    dobDayPh: "ថ្ងៃ (DD)",
    dobMonthPh: "ខែ (MM)",
    dobYearPh: "ឆ្នាំ (YYYY)",
    f4Label: "៤. លេខអត្តសញ្ញាណប័ណ្ណ / លិខិតឆ្លងដែន",
    f4Ph: "លេខអត្តសញ្ញាណប័ណ្ណសញ្ជាតិខ្មែរ ឬលិខិតឆ្លងដែន...",
    f5Label: "៥. លេខទូរសព្ទ (Telegram / WhatsApp)",
    f5Ph: "012 XXX XXX / 088 XXX XXXX",
    f6Label: "៦. អាសយដ្ឋានបច្ចុប្បន្ន",
    addrVillage: "ភូមិ...",
    addrCommune: "ឃុំ/សង្កាត់...",
    addrDistrict: "ស្រុក/ខណ្ឌ...",
    addrProvince: "រាជធានី/ខេត្ត...",
    f7Label: "៧. កម្រិតវប្បធម៌ និងជំនាញឯកទេស",
    f7Ph: "ឧ. បរិញ្ញាបត្រ / អនុបណ្ឌិត គ្រប់គ្រងពាណិជ្ជកម្ម, IT, ហិរញ្ញវត្ថុ...",
    f8Label: "៨. មុខរបរ តួនាទី និងបទពិសោធន៍ការងារ",
    f8Ph: "បញ្ជាក់មុខរបរបច្ចុប្បន្ន ស្ថាប័ន និងបទពិសោធន៍ដឹកនាំ...",
    photoLabel: "រូបថត<br />៤x៦",
    photoHint: "(ចុចដើម្បីបញ្ចូល)",
    sec2Title: "ផ្នែកទី ២៖ តួនាទីក្នុងរចនាសម្ព័ន្ធគណៈកម្មាធិការប្រតិបត្តិ MSN",
    f9Label: "៩. តួនាទីដែលស្នើសុំចូលរួម",
    role1: "ប្រធាន / អនុប្រធានគណៈកម្មាធិការ",
    role2: "ប្រធាននាយកដ្ឋាន / ការិយាល័យ",
    role3: "តំណាងរាជធានី-ខេត្ត",
    role4: "តំណាងសហគមន៍មូលដ្ឋាន",
    roleOther: "ផ្សេងៗ៖",
    roleOtherPh: "បញ្ជាក់តួនាទីផ្សេងទៀត...",
    f10Label: "១០. មណ្ឌល / រាជធានី-ខេត្តទទួលបន្ទុក",
    selectProvince: "-- ជ្រើសរើសរាជធានី-ខេត្ត ឬមណ្ឌលទទួលបន្ទុក --",
    sec3Title: "ផ្នែកទី ៣៖ ផែនការគោលដៅ និងការបង្កើតតម្លៃរួម (Goal Plan & Shared Value)",
    thStrategic: "ចំណុចផែនការយុទ្ធសាស្ត្រ",
    thActionPlan: "ខ្លឹមសារគោលដៅ និងផែនការសកម្មភាពលម្អិតរបស់សមាជិក",
    f11Label: "១១. ចក្ខុវិស័យ និងគោលបំណងចូលរួមជាមួយមហាសិរី MSN",
    f11Ph: "រៀបរាប់ពីចក្ខុវិស័យ និងគោលបំណងក្នុងការចូលរួមអភិវឌ្ឍប្រព័ន្ធអេកូឡូស៊ីមហាសិរី MSN...",
    f12Label: "១២. ផែនការសកម្មភាព និងគោលដៅ KPI (រយៈពេល ៣ខែ, ៦ខែ និង ១ឆ្នាំ)",
    kpi3m: "គោលដៅ ៣ ខែ (Q1):",
    kpi3mPh: "ផែនការសកម្មភាព និងលទ្ធផលរំពឹងទុកក្នុង ៣ ខែដំបូង...",
    kpi6m: "គោលដៅ ៦ ខែ (H1):",
    kpi6mPh: "ផែនការពង្រីកបណ្តាញ និងសមិទ្ធផលក្នុង ៦ ខែ...",
    kpi1y: "គោលដៅ ១ ឆ្នាំ (Year 1):",
    kpi1yPh: "គោលដៅយុទ្ធសាស្ត្រ និងសូចនាករវាស់វែងប្រចាំឆ្នាំ...",
    f13Label: "១៣. ធនធាន សមត្ថភាព ឬបណ្តាញការងារដែលអាចរួមចំណែកបង្កើតតម្លៃ",
    res1: "កម្លាំងពលកម្ម និងការដឹកនាំ",
    res2: "ចំណេះជំនាញ និងការបណ្តុះបណ្តាល",
    res3: "ទីតាំង / ឃ្លាំង / មធ្យោបាយ",
    res4: "បណ្តាញទីផ្សារ និងសមាជិក",
    resDescLabel: "បរិយាយបន្ថែម៖",
    resDescPh: "បញ្ជាក់ធនធាន ឬបណ្តាញបន្ថែម...",
    sec4Title: "ផ្នែកទី ៤៖ សេចក្តីប្តេជ្ញាចិត្តជាថ្នាក់ដឹកនាំ (Leadership Commitment Pledge)",
    pledgeHeading: "សច្ចាប្រណិធាន និងការប្តេជ្ញាចិត្ត៖",
    pledgeBody: "ខ្ញុំបាទ/នាងខ្ញុំ សូមប្តេជ្ញាចិត្តដោយស្មោះត្រង់ក្នុងនាមជាថ្នាក់ដឹកនាំនៃគណៈកម្មាធិការប្រតិបត្តិ ថានឹងគោរពតាមលក្ខន្តិកៈ គោលការណ៍អភិបាលកិច្ច សីលធម៌វិជ្ជាជីវៈ និងចក្ខុវិស័យឆ្នាំ ២០៤៥ របស់ មហាសិរី MSN Business Center និង មហាសិរី MSN Ecosystems ព្រមទាំងកម្មវិធី មេរៀនស្ពានជីវិត (Life Bridge Academy Business) ដើម្បីរួមចំណែកកសាងសហគ្រិនយុវជនមេគ្រួសារវ័យក្មេង ២លាននាក់ និងបង្កើតតម្លៃរួមប្រកបដោយតម្លាភាព និងនិរន្តរភាព។",
    pledgeAgree: "ខ្ញុំបាទ/នាងខ្ញុំ បានអាន យល់ព្រម និងប្តេជ្ញាអនុវត្តតាមខ្លឹមសារខាងលើដោយស្មោះត្រង់។",
    sig1Status: "បានឃើញ និងឯកភាព",
    sig1Role: "ប្រធាននាយកដ្ឋានធនធានមនុស្ស",
    sig1Name: "លោក ប៉ោង សោភ័ណ",
    sig2Status: "បានឃើញ និងសម្រេច",
    sig2Role: "អគ្គស្ថាបនិក និងប្រធានក្រុមប្រឹក្សាភិបាល",
    sig2Name: "ឯ.ឧ មេណ្ឌក៏ មុនី",
    sigDatePrefix: "ថ្ងៃទី",
    sigMonthPrefix: "ខែ",
    sigYearPrefix: "ឆ្នាំ ២០២៦",
    sig3Role: "ហត្ថលេខា និងឈ្មោះសាមីខ្លួន",
    sig3Ph: "ចុះហត្ថលេខា និងឈ្មោះពេញ...",
    btnReset: "🔄 សម្អាតទម្រង់",
    btnSubmit: "✅ បញ្ជូនពាក្យស្នើសុំចុះឈ្មោះ (Submit Registration)",
    footerText: "មហាសិរី MSN Business Center & Ecosystems - កម្មវិធី មេរៀនស្ពានជីវិត (Life Bridge Academy Business)"
  },
  en: {
    toolbarTitle: "Executive Committee Registration Form",
    btnSaveDraft: "💾 Save Draft",
    btnExportJson: "📥 Export JSON",
    btnPrint: "🖨️ Print / PDF",
    welcomePrefix: "Welcome / សូមស្វាគមន៍,",
    savingText: "Saving registration to Google Sheets...",
    savedText: "Saved to Google Sheets and local browser storage!",
    savedLocalOnly: "Saved locally. Add your Google Apps Script URL to API_ENDPOINT to save to Google Sheets.",
    saveFailedPrefix: "Saved locally, but Google Sheets request failed: ",
    draftSaved: "Draft saved in browser.",
    draftRestored: "Saved draft restored.",
    jsonExported: "Registration JSON downloaded.",
    formReset: "Form has been reset.",
    confirmReset: "Are you sure you want to clear all form fields?",
    orgTitle: "MOHASEREI MSN BUSINESS CENTER & MOHASEREI MSN ECOSYSTEMS",
    formTitle: "EXECUTIVE COMMITTEE REGISTRATION FORM",
    programTitle: "Life Bridge Academy Business Program (កម្មវិធី មេរៀនស្ពានជីវិត)",
    subtitleTags: "Detailed Executive Profile • Goal Plan • Shared Value Leadership Pledge",
    founderInfo: "Founder & Chairman of the Board: <strong>H.E. Mendak Mony</strong>",
    ceoInfo: "Head of Human Resources Department: <strong>Mr. Paong Sophorn</strong>",
    secretariatLabel: "Secretariat Contact:",
    regCodeLabel: "Registration Code:",
    sec1Title: "SECTION 1: DETAILED EXECUTIVE PROFILE (ប្រវត្តិរូបសង្ខេបលម្អិត)",
    f1Label: "1. Full Name (Khmer Script)",
    f1Ph: "Enter full name in Khmer...",
    f2Label: "2. Full Name (Latin / English)",
    f2Ph: "ENTER FULL NAME IN LATIN...",
    f3Label: "3. Gender & Date of Birth",
    genderMale: "Male",
    genderFemale: "Female",
    dobLabel: "Date of Birth:",
    dobDayPh: "Day (DD)",
    dobMonthPh: "Month (MM)",
    dobYearPh: "Year (YYYY)",
    f4Label: "4. National ID / Passport Number",
    f4Ph: "National ID or Passport number...",
    f5Label: "5. Phone (Telegram / WhatsApp)",
    f5Ph: "012 XXX XXX / 088 XXX XXXX",
    f6Label: "6. Current Address",
    addrVillage: "Village...",
    addrCommune: "Commune / Sangkat...",
    addrDistrict: "District / Khan...",
    addrProvince: "Province / Capital...",
    f7Label: "7. Education & Specialization",
    f7Ph: "e.g., BA / MBA in Business, IT, Finance...",
    f8Label: "8. Occupation, Title & Work Experience",
    f8Ph: "Current occupation, organization, and leadership experience...",
    photoLabel: "Photo<br />4x6",
    photoHint: "(Click to upload)",
    sec2Title: "SECTION 2: ROLE IN MSN EXECUTIVE COMMITTEE",
    f9Label: "9. Requested Executive Role(s)",
    role1: "Committee Chair / Vice Chair",
    role2: "Department / Office Head",
    role3: "Provincial / Capital Representative",
    role4: "Local Community Representative",
    roleOther: "Other:",
    roleOtherPh: "Specify other role...",
    f10Label: "10. Assigned Zone / Province",
    selectProvince: "-- Select Province / Capital or Assigned Zone --",
    sec3Title: "SECTION 3: GOAL PLAN & SHARED VALUE",
    thStrategic: "Strategic Pillar",
    thActionPlan: "Executive Goals & Detailed Action Plan",
    f11Label: "11. Vision & Purpose for Joining Mohaserei MSN",
    f11Ph: "Describe your vision and purpose for building the Mohaserei MSN ecosystem...",
    f12Label: "12. Action Plan & KPI Targets (3 Months, 6 Months & 1 Year)",
    kpi3m: "3-Month Goal (Q1):",
    kpi3mPh: "Action plan and expected outcomes in the first 3 months...",
    kpi6m: "6-Month Goal (H1):",
    kpi6mPh: "Network expansion plan and milestones at 6 months...",
    kpi1y: "1-Year Goal (Year 1):",
    kpi1yPh: "Strategic targets and annual KPIs...",
    f13Label: "13. Resources, Skills & Networks to Create Shared Value",
    res1: "Labor & Leadership",
    res2: "Skills & Training",
    res3: "Premises / Storage / Logistics",
    res4: "Market & Member Network",
    resDescLabel: "Additional Details:",
    resDescPh: "Specify extra resources or networks...",
    sec4Title: "SECTION 4: LEADERSHIP COMMITMENT PLEDGE",
    pledgeHeading: "Commitment & Oath:",
    pledgeBody: "As a member of the Executive Committee, I sincerely pledge to uphold the statutes, governance principles, professional ethics, and Vision 2045 of Mohaserei MSN Business Center and Mohaserei MSN Ecosystems, together with the Life Bridge Academy Business Program, to help build 2 million young family entrepreneurs and generate shared value transparently and sustainably.",
    pledgeAgree: "I have read, agreed to, and sincerely pledge to fulfill the commitment above.",
    sig1Status: "Reviewed & Approved",
    sig1Role: "Head of Human Resources Department",
    sig1Name: "Mr. Paong Sophorn",
    sig2Status: "Reviewed & Decided",
    sig2Role: "Founder & Chairman of the Board",
    sig2Name: "H.E. Mendak Mony",
    sigDatePrefix: "Day",
    sigMonthPrefix: "Month",
    sigYearPrefix: "Year 2026",
    sig3Role: "Signature & Full Name of Applicant",
    sig3Ph: "Signature and full name...",
    btnReset: "🔄 Reset Form",
    btnSubmit: "✅ Submit Registration",
    footerText: "Mohaserei MSN Business Center & Ecosystems - Life Bridge Academy Business Program"
  }
};

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.km[key] || key;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__mohasereiToastTimer);
  window.__mohasereiToastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "km";
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (key === "photoLabel" || key === "founderInfo" || key === "ceoInfo") {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
  });

  const langBtn = document.getElementById("langSwitchBtn");
  if (langBtn) {
    langBtn.textContent = currentLang === "km" ? "🌐 English / ខ្មែរ" : "🌐 ខ្មែរ / English";
  }
}

function toggleLanguage() {
  applyLanguage(currentLang === "km" ? "en" : "km");
}

function previewPhoto(event) {
  const file = event.target.files && event.target.files[0];
  const img = document.getElementById("photoPreview");
  const placeholder = document.getElementById("photoPlaceholder");
  if (!file || !img) return;

  const reader = new FileReader();
  reader.onload = () => {
    img.src = reader.result;
    img.classList.remove("hidden");
    if (placeholder) placeholder.classList.add("hidden");
  };
  reader.readAsDataURL(file);
}

function collectFormData() {
  const form = document.getElementById("executiveRegForm");
  const fd = new FormData(form);

  const roles = fd.getAll("roles");
  const resources = fd.getAll("resources");
  const photoImg = document.getElementById("photoPreview");
  const hasPhoto = photoImg && !photoImg.classList.contains("hidden") && photoImg.src.startsWith("data:");

  return {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    regCode: (fd.get("regCode") || "").trim(),
    fullNameKh: (fd.get("fullNameKh") || "").trim(),
    fullNameEn: (fd.get("fullNameEn") || "").trim().toUpperCase(),
    gender: fd.get("gender") || "",
    dob: fd.get("dob") || "",
    nationalId: (fd.get("nationalId") || "").trim(),
    phone: (fd.get("phone") || "").trim(),
    address: {
      village: (fd.get("village") || "").trim(),
      commune: (fd.get("commune") || "").trim(),
      district: (fd.get("district") || "").trim(),
      province: (fd.get("province") || "").trim()
    },
    education: (fd.get("education") || "").trim(),
    experience: (fd.get("experience") || "").trim(),
    roles,
    roleOtherText: (fd.get("roleOtherText") || "").trim(),
    assignedProvince: fd.get("assignedProvince") || "",
    visionGoal: (fd.get("visionGoal") || "").trim(),
    kpi3m: (fd.get("kpi3m") || "").trim(),
    kpi6m: (fd.get("kpi6m") || "").trim(),
    kpi1y: (fd.get("kpi1y") || "").trim(),
    resources,
    resourceDesc: (fd.get("resourceDesc") || "").trim(),
    pledgeConfirmed: document.getElementById("pledgeConfirm")?.checked || false,
    signDay: (fd.get("signDay") || "").trim(),
    signMonth: (fd.get("signMonth") || "").trim(),
    applicantSignatureName: (fd.get("applicantSignatureName") || "").trim(),
    // Omit large base64 photo string from sheet row to keep cells lightweight
    photoAttached: hasPhoto,
    createdAt: new Date().toISOString()
  };
}

function saveDraft() {
  const data = collectFormData();
  localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify(data));
  showToast(t("draftSaved"));
}

function restoreDraft() {
  const raw = localStorage.getItem(STORAGE_DRAFT_KEY);
  if (!raw) return;

  try {
    const data = JSON.parse(raw);
    const form = document.getElementById("executiveRegForm");
    if (!form || !data) return;

    const textFields = [
      "regCode", "fullNameKh", "fullNameEn", "nationalId", "phone",
      "village", "commune", "district", "province", "education", "experience",
      "roleOtherText", "assignedProvince", "visionGoal", "kpi3m", "kpi6m", "kpi1y",
      "resourceDesc", "signDay", "signMonth", "applicantSignatureName"
    ];

    textFields.forEach((name) => {
      const el = form.elements[name];
      if (el && typeof data[name] === "string") {
        el.value = data[name];
      }
    });

    if (data.gender) {
      const radio = form.querySelector(`input[name="gender"][value="${data.gender}"]`);
      if (radio) radio.checked = true;
    }

    if (data.dob) {
      const hiddenDob = document.getElementById("dob");
      if (hiddenDob) {
        hiddenDob.value = data.dob;
        hiddenDob.dispatchEvent(new Event("change"));
      }
      const parts = data.dob.split("-");
      if (parts.length === 3) {
        if (form.elements.dobYear) form.elements.dobYear.value = parts[0];
        if (form.elements.dobMonth) form.elements.dobMonth.value = parts[1];
        if (form.elements.dobDay) form.elements.dobDay.value = parts[2];
      }
    }

    if (Array.isArray(data.roles)) {
      form.querySelectorAll('input[name="roles"]').forEach((cb) => {
        cb.checked = data.roles.includes(cb.value);
      });
    }

    if (Array.isArray(data.resources)) {
      form.querySelectorAll('input[name="resources"]').forEach((cb) => {
        cb.checked = data.resources.includes(cb.value);
      });
    }

    if (data.pledgeConfirmed) {
      const pledgeEl = document.getElementById("pledgeConfirm");
      if (pledgeEl) pledgeEl.checked = true;
    }

    showToast(t("draftRestored"));
  } catch {
    // Ignore corrupted draft data
  }
}

function exportFormJson() {
  const data = collectFormData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const safeName = (data.fullNameEn || data.fullNameKh || "executive")
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, "_");
  a.href = url;
  a.download = `mohaserei_ec_${safeName}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(t("jsonExported"));
}

function resetForm() {
  const form = document.getElementById("executiveRegForm");
  if (!form) return;
  form.reset();
  const hiddenDob = document.getElementById("dob");
  if (hiddenDob) hiddenDob.value = "";
  const img = document.getElementById("photoPreview");
  const placeholder = document.getElementById("photoPlaceholder");
  if (img) {
    img.src = "";
    img.classList.add("hidden");
  }
  if (placeholder) placeholder.classList.remove("hidden");
  showToast(t("formReset"));
}

function saveSubmissionLocally(record) {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_SUBMISSIONS_KEY)) || [];
    existing.unshift(record);
    localStorage.setItem(STORAGE_SUBMISSIONS_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage quota errors
  }
}

async function sendRegistrationToGoogleSheets(record) {
  if (!API_ENDPOINT || API_ENDPOINT.includes("YOUR_SCRIPT_ID")) {
    return { ok: false, message: t("savedLocalOnly") };
  }

  const response = await fetch(API_ENDPOINT, {
    method: "POST",
    redirect: "follow",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(record)
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const result = await response.json();
  if (result.status !== "success") {
    throw new Error(result.message || "Unexpected Apps Script response");
  }

  return { ok: true, message: t("savedText") };
}

function showSubmissionBanner(displayName, statusText) {
  const banner = document.getElementById("submissionBanner");
  const nameEl = document.getElementById("registeredNameDisplay");
  const statusEl = document.getElementById("submissionStatusText");
  if (!banner || !nameEl || !statusEl) return;

  nameEl.textContent = displayName;
  statusEl.textContent = statusText;
  banner.classList.remove("hidden");
  banner.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function handleFormSubmit(event) {
  event.preventDefault();

  const record = collectFormData();
  const displayName = record.fullNameKh
    ? `${record.fullNameKh}${record.fullNameEn ? ` (${record.fullNameEn})` : ""}`
    : record.fullNameEn;

  // 1. Save locally and show registered person's name immediately
  saveSubmissionLocally(record);
  localStorage.removeItem(STORAGE_DRAFT_KEY);
  showSubmissionBanner(displayName, t("savingText"));

  // 2. Send to Google Sheets via Apps Script doPost(e)
  try {
    const res = await sendRegistrationToGoogleSheets(record);
    showSubmissionBanner(displayName, res.message);
    showToast(res.message);
  } catch (error) {
    const errMsg = `${t("saveFailedPrefix")}${error.message}`;
    showSubmissionBanner(displayName, errMsg);
    showToast(errMsg);
  }
}

applyLanguage("km");
restoreDraft();
