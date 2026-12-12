const TRANSLATIONS = {
  km: {
    toolbarTitle: 'ទម្រង់ចុះឈ្មោះសមាជិកគណៈកម្មាធិការប្រតិបត្តិ',
    btnSaveDraft: '💾 រក្សាទុកបណ្តោះអាសន្ន',
    btnExportJson: '📥 ទាញយក JSON',
    btnPrint: '🖨️ បោះពុម្ព / PDF',
    orgTitle: 'មហាសិរី MSN BUSINESS CENTER & មហាសិរី MSN ECOSYSTEMS',
    formTitle: 'ទម្រង់ចុះឈ្មោះសមាជិកគណៈកម្មាធិការប្រតិបត្តិ',
    programTitle: 'កម្មវិធី មេរៀនស្ពានជីវិត (Life Bridge Academy Business)',
    subtitleTags: 'ប្រវត្តិរូបសង្ខេបលម្អិត • ផែនការគោលដៅ • សេចក្តីប្តេជ្ញាចិត្តជាថ្នាក់ដឹកនាំបង្កើតតម្លៃរួម',
    founderInfo: 'អគ្គស្ថាបនិក និងប្រធានក្រុមប្រឹក្សាភិបាល៖ <strong>ឯ.ឧ មេណ្ឌក៏ មុនី</strong>',
    ceoInfo: 'ប្រធាននាយកដ្ឋានធនធានមនុស្ស៖ <strong>លោក ប៉ោង សោភ័ណ</strong>',
    secretariatLabel: 'ទំនាក់ទំនងលេខាធិការដ្ឋាន៖',
    regCodeLabel: 'លេខកូដចុះបញ្ជី៖',

    sec1Title: 'ផ្នែកទី ១៖ ប្រវត្តិរូបសង្ខេបលម្អិត (Detailed Executive Profile)',
    f1Label: '១. គោត្តនាម និងនាម (ភាសាខ្មែរ)',
    f1Ph: 'បញ្ចូលគោត្តនាម និងនាមជាភាសាខ្មែរ...',
    f2Label: '២. គោត្តនាម និងនាម (អក្សរឡាតាំង)',
    f2Ph: 'ENTER FULL NAME IN LATIN...',
    f3Label: '៣. ភេទ និងថ្ងៃខែឆ្នាំកំណើត',
    genderMale: 'ប្រុស',
    genderFemale: 'ស្រី',
    dobLabel: 'ថ្ងៃខែឆ្នាំកំណើត៖',
    f4Label: '៤. លេខអត្តសញ្ញាណប័ណ្ណ / លិខិតឆ្លងដែន',
    f4Ph: 'លេខអត្តសញ្ញាណប័ណ្ណសញ្ជាតិខ្មែរ ឬលិខិតឆ្លងដែន...',
    f5Label: '៥. លេខទូរសព្ទ (Telegram / WhatsApp)',
    f5Ph: '012 XXX XXX / 088 XXX XXXX',
    f6Label: '៦. អាសយដ្ឋានបច្ចុប្បន្ន',
    addrVillage: 'ភូមិ...',
    addrCommune: 'ឃុំ/សង្កាត់...',
    addrDistrict: 'ស្រុក/ខណ្ឌ...',
    addrProvince: 'រាជធានី/ខេត្ត...',
    f7Label: '៧. កម្រិតវប្បធម៌ និងជំនាញឯកទេស',
    f7Ph: 'ឧ. បរិញ្ញាបត្រ / អនុបណ្ឌិត គ្រប់គ្រងពាណិជ្ជកម្ម, IT, ហិរញ្ញវត្ថុ...',
    f8Label: '៨. មុខរបរ តួនាទី និងបទពិសោធន៍ការងារ',
    f8Ph: 'បញ្ជាក់មុខរបរបច្ចុប្បន្ន ស្ថាប័ន និងបទពិសោធន៍ដឹកនាំ...',
    photoLabel: 'រូបថត<br />៤x៦',
    photoHint: '(ចុចដើម្បីបញ្ចូល)',

    sec2Title: 'ផ្នែកទី ២៖ តួនាទីក្នុងរចនាសម្ព័ន្ធគណៈកម្មាធិការប្រតិបត្តិ MSN',
    f9Label: '៩. តួនាទីដែលស្នើសុំចូលរួម',
    role1: 'ប្រធាន / អនុប្រធានគណៈកម្មាធិការ',
    role2: 'ប្រធាននាយកដ្ឋាន / ការិយាល័យ',
    role3: 'តំណាងរាជធានី-ខេត្ត',
    role4: 'តំណាងសហគមន៍មូលដ្ឋាន',
    roleOther: 'ផ្សេងៗ៖',
    roleOtherPh: 'បញ្ជាក់តួនាទីផ្សេងទៀត...',
    f10Label: '១០. មណ្ឌល / រាជធានី-ខេត្តទទួលបន្ទុក',
    selectProvince: '-- ជ្រើសរើសរាជធានី-ខេត្ត ឬមណ្ឌលទទួលបន្ទុក --',

    sec3Title: 'ផ្នែកទី ៣៖ ផែនការគោលដៅ និងការបង្កើតតម្លៃរួម (Goal Plan & Shared Value)',
    thStrategic: 'ចំណុចផែនការយុទ្ធសាស្ត្រ',
    thActionPlan: 'ខ្លឹមសារគោលដៅ និងផែនការសកម្មភាពលម្អិតរបស់សមាជិក',
    f11Label: '១១. ចក្ខុវិស័យ និងគោលបំណងចូលរួមជាមួយមហាសិរី MSN',
    f11Ph: 'រៀបរាប់ពីចក្ខុវិស័យ និងគោលបំណងក្នុងការចូលរួមអភិវឌ្ឍប្រព័ន្ធអេកូឡូស៊ីមហាសិរី MSN...',
    f12Label: '១២. ផែនការសកម្មភាព និងគោលដៅ KPI (រយៈពេល ៣ខែ, ៦ខែ និង ១ឆ្នាំ)',
    kpi3m: 'គោលដៅ ៣ ខែ (Q1):',
    kpi3mPh: 'ផែនការសកម្មភាព និងលទ្ធផលរំពឹងទុកក្នុង ៣ ខែដំបូង...',
    kpi6m: 'គោលដៅ ៦ ខែ (H1):',
    kpi6mPh: 'ផែនការពង្រីកបណ្តាញ និងសមិទ្ធផលក្នុង ៦ ខែ...',
    kpi1y: 'គោលដៅ ១ ឆ្នាំ (Year 1):',
    kpi1yPh: 'គោលដៅយុទ្ធសាស្ត្រ និងសូចនាករវាស់វែងប្រចាំឆ្នាំ...',
    f13Label: '១៣. ធនធាន សមត្ថភាព ឬបណ្តាញការងារដែលអាចរួមចំណែកបង្កើតតម្លៃ',
    res1: 'កម្លាំងពលកម្ម និងការដឹកនាំ',
    res2: 'ចំណេះជំនាញ និងការបណ្តុះបណ្តាល',
    res3: 'ទីតាំង / ឃ្លាំង / មធ្យោបាយ',
    res4: 'បណ្តាញទីផ្សារ និងសមាជិក',
    resDescLabel: 'បរិយាយបន្ថែម៖',
    resDescPh: 'បញ្ជាក់ធនធាន ឬបណ្តាញបន្ថែម...',

    sec4Title: 'ផ្នែកទី ៤៖ សេចក្តីប្តេជ្ញាចិត្តជាថ្នាក់ដឹកនាំ (Leadership Commitment Pledge)',
    pledgeHeading: 'សច្ចាប្រណិធាន និងការប្តេជ្ញាចិត្ត៖',
    pledgeBody:
      'ខ្ញុំបាទ/នាងខ្ញុំ សូមប្តេជ្ញាចិត្តដោយស្មោះត្រង់ក្នុងនាមជាថ្នាក់ដឹកនាំនៃគណៈកម្មាធិការប្រតិបត្តិ ថានឹងគោរពតាមលក្ខន្តិកៈ គោលការណ៍អភិបាលកិច្ច សីលធម៌វិជ្ជាជីវៈ និងចក្ខុវិស័យឆ្នាំ ២០៤៥ របស់ មហាសិរី MSN Business Center និង មហាសិរី MSN Ecosystems ព្រមទាំងកម្មវិធី មេរៀនស្ពានជីវិត (Life Bridge Academy Business) ដើម្បីរួមចំណែកកសាងសហគ្រិនយុវជនមេគ្រួសារវ័យក្មេង ២លាននាក់ និងបង្កើតតម្លៃរួមប្រកបដោយតម្លាភាព និងនិរន្តរភាព។',
    pledgeAgree: 'ខ្ញុំបាទ/នាងខ្ញុំ បានអាន យល់ព្រម និងប្តេជ្ញាអនុវត្តតាមខ្លឹមសារខាងលើដោយស្មោះត្រង់។',
    sig1Status: 'បានឃើញ និងឯកភាព',
    sig1Role: 'ប្រធាននាយកដ្ឋានធនធានមនុស្ស',
    sig1Name: 'លោក ប៉ោង សោភ័ណ',
    sig2Status: 'បានឃើញ និងសម្រេច',
    sig2Role: 'អគ្គស្ថាបនិក និងប្រធានក្រុមប្រឹក្សាភិបាល',
    sig2Name: 'ឯ.ឧ មេណ្ឌក៏ មុនី',
    sigDatePrefix: 'ថ្ងៃទី',
    sigMonthPrefix: 'ខែ',
    sigYearPrefix: 'ឆ្នាំ ២០២៦',
    sig3Role: 'ហត្ថលេខា និងឈ្មោះសាមីខ្លួន',
    sig3Ph: 'ចុះហត្ថលេខា និងឈ្មោះពេញ...',
    btnReset: '🔄 សម្អាតទម្រង់',
    btnSubmit: '✅ បញ្ជូនពាក្យស្នើសុំចុះឈ្មោះ (Submit Registration)',
    footerText: 'មហាសិរី MSN Business Center & Ecosystems - កម្មវិធី មេរៀនស្ពានជីវិត (Life Bridge Academy Business)'
  },
  en: {
    toolbarTitle: 'Executive Committee Member Registration Form',
    btnSaveDraft: '💾 Save Draft',
    btnExportJson: '📥 Export JSON',
    btnPrint: '🖨️ Print / PDF',
    orgTitle: 'MOHASEREI MSN BUSINESS CENTER & MOHASEREI MSN ECOSYSTEMS',
    formTitle: 'EXECUTIVE COMMITTEE MEMBER REGISTRATION FORM',
    programTitle: 'Life Bridge Academy Business Program',
    subtitleTags: 'Detailed Executive Profile • Goal Plan • Shared-Value Leadership Commitment Pledge',
    founderInfo: 'Founder & Chairman of the Board: <strong>H.E. Mendok Mony</strong>',
    ceoInfo: 'Head of Human Resources Department: <strong>Mr. Paong Sophorn</strong>',
    secretariatLabel: 'Secretariat Contact:',
    regCodeLabel: 'Registration Code:',

    sec1Title: 'SECTION 1: Detailed Executive Profile',
    f1Label: '1. Full Name (Khmer Script)',
    f1Ph: 'Enter full name in Khmer script...',
    f2Label: '2. Full Name (Latin Script)',
    f2Ph: 'ENTER FULL NAME IN LATIN...',
    f3Label: '3. Gender & Date of Birth',
    genderMale: 'Male',
    genderFemale: 'Female',
    dobLabel: 'Date of Birth:',
    f4Label: '4. National ID / Passport Number',
    f4Ph: 'Enter Cambodian National ID or Passport number...',
    f5Label: '5. Phone Number (Telegram / WhatsApp)',
    f5Ph: '012 XXX XXX / 088 XXX XXXX',
    f6Label: '6. Current Residential Address',
    addrVillage: 'Village...',
    addrCommune: 'Commune / Sangkat...',
    addrDistrict: 'District / Khan...',
    addrProvince: 'Capital / Province...',
    f7Label: '7. Education Level & Specialization',
    f7Ph: 'e.g., Bachelor / Master in Business, IT, Finance...',
    f8Label: '8. Occupation, Position & Work Experience',
    f8Ph: 'Specify current occupation, organization, and leadership experience...',
    photoLabel: 'Photo<br />4x6',
    photoHint: '(Click to upload)',

    sec2Title: 'SECTION 2: Role in MSN Executive Committee Structure',
    f9Label: '9. Requested Committee Role',
    role1: 'Committee Chair / Vice Chair',
    role2: 'Department / Office Director',
    role3: 'Capital / Provincial Representative',
    role4: 'Local Community Representative',
    roleOther: 'Other:',
    roleOtherPh: 'Specify other role...',
    f10Label: '10. Assigned Zone / Capital-Province',
    selectProvince: '-- Select Capital / Province or Assigned Zone --',

    sec3Title: 'SECTION 3: Goal Plan & Shared Value Creation',
    thStrategic: 'Strategic Planning Item',
    thActionPlan: 'Member Goal Statement & Detailed Action Plan',
    f11Label: '11. Vision & Purpose for Joining Mohaserei MSN',
    f11Ph: 'Describe your vision and purpose in contributing to the Mohaserei MSN ecosystem...',
    f12Label: '12. Action Plan & KPI Targets (3 Months, 6 Months & 1 Year)',
    kpi3m: '3-Month Target (Q1):',
    kpi3mPh: 'Key activities and expected deliverables in the first 3 months...',
    kpi6m: '6-Month Target (H1):',
    kpi6mPh: 'Network expansion and milestones within 6 months...',
    kpi1y: '1-Year Target (Year 1):',
    kpi1yPh: 'Annual strategic goals and measurable KPIs...',
    f13Label: '13. Resources, Capabilities, or Networks for Shared Value',
    res1: 'Workforce & Leadership',
    res2: 'Expertise & Training',
    res3: 'Premises / Warehouse / Logistics',
    res4: 'Market & Member Network',
    resDescLabel: 'Additional Details:',
    resDescPh: 'Describe additional resources or networks...',

    sec4Title: 'SECTION 4: Leadership Commitment Pledge',
    pledgeHeading: 'Oath and Leadership Commitment:',
    pledgeBody:
      'I sincerely pledge, as a leader of the Executive Committee, to abide by the statutes, governance principles, professional ethics, and Vision 2045 of Mohaserei MSN Business Center, Mohaserei MSN Ecosystems, and the Life Bridge Academy Business program, in order to contribute to building 2 million young family-head entrepreneurs and creating shared value with transparency and sustainability.',
    pledgeAgree: 'I have read, understood, and sincerely pledge to uphold the commitment above.',
    sig1Status: 'Seen and Agreed',
    sig1Role: 'Head of Human Resources Department',
    sig1Name: 'Mr. Paong Sophorn',
    sig2Status: 'Seen and Approved',
    sig2Role: 'Founder & Chairman of the Board',
    sig2Name: 'H.E. Mendok Mony',
    sigDatePrefix: 'Day',
    sigMonthPrefix: 'Month',
    sigYearPrefix: 'Year 2026',
    sig3Role: 'Applicant Signature & Full Name',
    sig3Ph: 'Signature and full name...',
    btnReset: '🔄 Clear Form',
    btnSubmit: '✅ Submit Registration',
    footerText: 'Mohaserei MSN Business Center & Ecosystems - Life Bridge Academy Business Program'
  }
};

let currentLang = 'km';
const STORAGE_KEY = 'msn_exec_committee_draft_2026';
const PHOTO_STORAGE_KEY = 'msn_exec_committee_photo_2026';

// Initialize registration code and saved draft on load
document.addEventListener('DOMContentLoaded', () => {
  const regInput = document.getElementById('regCode');
  if (regInput && regInput.value === 'MSN-EC-2026-') {
    const randomSeq = String(Math.floor(1000 + Math.random() * 9000));
    regInput.value = `MSN-EC-2026-${randomSeq}`;
  }

  // Sync Latin/Khmer name to signature field automatically
  const nameKhInput = document.querySelector('input[name="fullNameKh"]');
  const nameEnInput = document.querySelector('input[name="fullNameEn"]');
  const sigInput = document.getElementById('applicantSignatureName');

  const syncSignature = () => {
    if (sigInput && !sigInput.dataset.manual) {
      sigInput.value = (nameKhInput?.value || nameEnInput?.value || '').trim();
    }
  };

  nameKhInput?.addEventListener('input', syncSignature);
  nameEnInput?.addEventListener('input', syncSignature);
  sigInput?.addEventListener('input', () => {
    sigInput.dataset.manual = 'true';
  });

  loadDraft();
  loadSavedPhoto();
  applyLanguage(currentLang);
});

// Toggle between Khmer ('km') and English ('en')
function toggleLanguage() {
  currentLang = currentLang === 'km' ? 'en' : 'km';
  document.documentElement.lang = currentLang;
  applyLanguage(currentLang);
  showToast(
    currentLang === 'km'
      ? 'បានប្តូរភាសាទៅជា ភាសាខ្មែរ (Khmer)'
      : 'Switched language to English'
  );
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang];
  if (!dict) return;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  const langBtn = document.getElementById('langSwitchBtn');
  if (langBtn) {
    langBtn.textContent = lang === 'km' ? '🌐 Switch to English' : '🌐 ប្តូរទៅភាសាខ្មែរ';
  }
}

// 4x6 Photo Preview & Draft Persistence
function setPhotoPreview(dataUrl) {
  const img = document.getElementById('photoPreview');
  const placeholder = document.getElementById('photoPlaceholder');
  if (!img || !placeholder) return;

  if (dataUrl) {
    img.src = dataUrl;
    img.classList.remove('hidden');
    placeholder.classList.add('hidden');
  } else {
    img.src = '';
    img.classList.add('hidden');
    placeholder.classList.remove('hidden');
  }
}

function previewPhoto(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const result = e.target?.result;
    if (typeof result === 'string') {
      setPhotoPreview(result);
      try {
        localStorage.setItem(PHOTO_STORAGE_KEY, result);
      } catch (err) {
        console.warn('Could not cache photo in localStorage:', err);
      }
    }
  };
  reader.readAsDataURL(file);
}

function loadSavedPhoto() {
  const savedPhoto = localStorage.getItem(PHOTO_STORAGE_KEY);
  if (savedPhoto) {
    setPhotoPreview(savedPhoto);
  }
}

// Serialize Form Data
function collectFormData() {
  const form = document.getElementById('executiveRegForm');
  const formData = new FormData(form);
  const data = {
    roles: [],
    resources: [],
    pledgeConfirmed: Boolean(document.getElementById('pledgeConfirm')?.checked),
    language: currentLang,
    submittedAt: new Date().toISOString()
  };

  for (const [key, value] of formData.entries()) {
    if (value instanceof File) continue;
    if (key === 'roles') {
      data.roles.push(value);
    } else if (key === 'resources') {
      data.resources.push(value);
    } else {
      data[key] = value;
    }
  }
  return data;
}

// Save Draft to localStorage
function saveDraft() {
  const data = collectFormData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  showToast(
    currentLang === 'km'
      ? 'បានរក្សាទុកទិន្នន័យបណ្តោះអាសន្នរួចរាល់!'
      : 'Form draft saved locally!'
  );
}

// Load Draft from localStorage
function loadDraft() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;

  try {
    const data = JSON.parse(raw);
    const form = document.getElementById('executiveRegForm');
    if (!form) return;

    if (typeof data.language === 'string' && TRANSLATIONS[data.language]) {
      currentLang = data.language;
      document.documentElement.lang = currentLang;
    }

    Object.entries(data).forEach(([key, val]) => {
      if (key === 'roles' && Array.isArray(val)) {
        val.forEach((v) => {
          const cb = form.querySelector(`input[name="roles"][value="${v}"]`);
          if (cb) cb.checked = true;
        });
      } else if (key === 'resources' && Array.isArray(val)) {
        val.forEach((v) => {
          const cb = form.querySelector(`input[name="resources"][value="${v}"]`);
          if (cb) cb.checked = true;
        });
      } else if (key === 'gender') {
        const radio = form.querySelector(`input[name="gender"][value="${val}"]`);
        if (radio) radio.checked = true;
      } else if (key === 'pledgeConfirmed') {
        const pledgeCb = document.getElementById('pledgeConfirm');
        if (pledgeCb) pledgeCb.checked = Boolean(val);
      } else {
        const field = form.querySelector(`[name="${key}"]`);
        if (field && field.type !== 'file') {
          field.value = val;
        }
      }
    });
  } catch (err) {
    console.error('Failed to load draft:', err);
  }
}

// Export JSON File
function exportFormJson() {
  const data = collectFormData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${data.regCode || 'MSN-EC-2026'}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(
    currentLang === 'km'
      ? 'បានទាញយកឯកសារ JSON រួចរាល់!'
      : 'Exported registration JSON file!'
  );
}

// Handle Form Submission
function handleFormSubmit(event) {
  event.preventDefault();
  const data = collectFormData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

  showToast(
    currentLang === 'km'
      ? `បានបញ្ជូនពាក្យស្នើសុំ (${data.regCode}) ដោយជោគជ័យ!`
      : `Registration (${data.regCode}) submitted successfully!`
  );
}

// Reset Form & Photo
function resetForm() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(PHOTO_STORAGE_KEY);
  setPhotoPreview('');
  const sigInput = document.getElementById('applicantSignatureName');
  if (sigInput) {
    delete sigInput.dataset.manual;
  }
}

// Toast Helper
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}
