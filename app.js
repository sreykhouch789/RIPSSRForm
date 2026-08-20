/* eslint-env browser, es6 */
/* global document, window, localStorage, confirm, Blob, FileReader, URL */

// Student Admission & Registration System Logic
const STORAGE_KEY = 'admission_students_v3';
let studentsData = [];
let currentViewingId = null;

// Initial Sample Data Generator (10 Comprehensive Records)
const sampleStudents = [
  {
    id: 'ADM-001',
    fullNameKh: 'សុខ ចាន់ដារ៉ា',
    fullNameEn: 'SOK CHANDARA',
    gender: 'ប្រុស',
    dob: '2005-04-12',
    pob: 'ភូមិវត្តបូព៌, សង្កាត់ស្លក្រាម, ក្រុងសៀមរាប, ខេត្តសៀមរាប',
    educationLevel: 'សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)',
    gradYear: '2024',
    phone: '012345678',
    email: 'chandara.sok@gmail.com',
    targetGrade: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ (Computer Science)',
    studyShift: 'វេនព្រឹក (Morning)',
    prevSchool: 'វិទ្យាល័យ ហ៊ុន សែន ភ្នំពេញ',
    guardianName: 'សុខ ជា',
    guardianPhone: '012987654',
    address: 'ផ្ទះលេខ ១២, ផ្លូវ ២៧១, ភូមិតាំងក្រសាំង, សង្កាត់តាំងក្រសាំង, ខណ្ឌពោធិ៍សែនជ័យ, ភ្នំពេញ',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    status: 'បានអនុម័ត',
    appliedDate: '2026-08-10',
    adminNotes: 'ពិន្ទុប្រឡងមធ្យមសិក្សាទុតិយភូមិ Grade A. ឯកសារគ្រប់គ្រាន់។'
  },
  {
    id: 'ADM-002',
    fullNameKh: 'គឹម សុជាតិ',
    fullNameEn: 'KIM SOCHEAT',
    gender: 'ស្រី',
    dob: '2006-09-25',
    pob: 'ភូមិ១, សង្កាត់វាលវង់, ខណ្ឌ៧មករា, ភ្នំពេញ',
    educationLevel: 'សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)',
    gradYear: '2024',
    phone: '098765432',
    email: 'socheat.kim@hotmail.com',
    targetGrade: 'គ្រប់គ្រងពាណិជ្ជកម្ម (Business Admin)',
    studyShift: 'វេនរសៀល (Afternoon)',
    prevSchool: 'វិទ្យាល័យ បាក់ទូក',
    guardianName: 'គឹម សេង',
    guardianPhone: '098112233',
    address: 'ភូមិ២, សង្កាត់វាលវង់, ខណ្ឌ៧មករា, ភ្នំពេញ',
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    status: 'រង់ចាំពិនិត្យ',
    appliedDate: '2026-08-15',
    adminNotes: 'កំពុងរង់ចាំការផ្ទៀងផ្ទាត់សញ្ញាបត្រដើម។'
  },
  {
    id: 'ADM-003',
    fullNameKh: 'លី ម៉េងហុង',
    fullNameEn: 'LY MENGHONG',
    gender: 'ប្រុស',
    dob: '2007-01-18',
    pob: 'ភូមិដើមមៀន, សង្កាត់តាខ្មៅ, ក្រុងតាខ្មៅ, ខេត្តកណ្តាល',
    educationLevel: 'សញ្ញាបត្រមធ្យមសិក្សាបឋមភូមិ (ឌុប)',
    gradYear: '2023',
    phone: '077889900',
    email: 'menghong.ly@yahoo.com',
    targetGrade: 'ថ្នាក់ទី ១២ (Grade 12)',
    studyShift: 'វេនព្រឹក (Morning)',
    prevSchool: 'សាលាអន្តរជាតិ អាស៊ី អឺរ៉ុប',
    guardianName: 'លី ហុក',
    guardianPhone: '077123456',
    address: 'ភូមិតាក្តុល, សង្កាត់តាខ្មៅ, ក្រុងតាខ្មៅ, ខេត្តកណ្តាល',
    photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    status: 'រង់ចាំពិនិត្យ',
    appliedDate: '2026-08-18',
    adminNotes: ''
  },
  {
    id: 'ADM-004',
    fullNameKh: 'មាស សុភក្ត្រា',
    fullNameEn: 'MEAS SOPHEAKTRA',
    gender: 'ស្រី',
    dob: '2005-11-05',
    pob: 'ភូមិទួលសង្កែ, សង្កាត់ទួលសង្កែទី១, ខណ្ឌឫស្សីកែវ, ភ្នំពេញ',
    educationLevel: 'សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)',
    gradYear: '2024',
    phone: '088998877',
    email: 'sopheaktra@gmail.com',
    targetGrade: 'រចនាក្រាហ្វិក និងមេឌៀ (Design & Media)',
    studyShift: 'ចុងសប្តាហ៍ (Weekend)',
    prevSchool: 'វិទ្យាល័យ ឥន្ទ្រទេវី',
    guardianName: 'មាស សុខា',
    guardianPhone: '088111222',
    address: 'ភូមិឃ្លាំងាំង, សង្កាត់ទួលសង្កែទី១, ខណ្ឌឫស្សីកែវ, ភ្នំពេញ',
    photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    status: 'បានអនុម័ត',
    appliedDate: '2026-08-12',
    adminNotes: 'បានបង់ថ្លៃចុះឈ្មោះរួចរាល់។'
  },
  {
    id: 'ADM-005',
    fullNameKh: 'ចាន់ ស្រីនាង',
    fullNameEn: 'CHAN SREYNEANG',
    gender: 'ស្រី',
    dob: '2006-03-30',
    pob: 'ភូមិទ្រា, សង្កាត់ស្ទឹងមានជ័យទី១, ខណ្ឌមានជ័យ, ភ្នំពេញ',
    educationLevel: 'សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)',
    gradYear: '2024',
    phone: '010554433',
    email: 'sreyneang.chan@gmail.com',
    targetGrade: 'ភាសាអង់គ្លេសពាណិជ្ជកម្ម (Business English)',
    studyShift: 'វេនយប់ (Evening)',
    prevSchool: 'វិទ្យាល័យ ជា ស៊ីម សាមគ្គី',
    guardianName: 'ចាន់ ថន',
    guardianPhone: '010998877',
    address: 'ភូមិដើមច័ន្ទ, សង្កាត់ស្ទឹងមានជ័យទី១, ខណ្ឌមានជ័យ, ភ្នំពេញ',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    status: 'បដិសេធ',
    appliedDate: '2026-08-08',
    adminNotes: 'ខ្វះលិខិតបញ្ជាក់កំណើត និងអត្តសញ្ញាណប័ណ្ណ។'
  },
  {
    id: 'ADM-006',
    fullNameKh: 'ហេង វុទ្ធា',
    fullNameEn: 'HENG VUTHA',
    gender: 'ប្រុស',
    dob: '2004-08-14',
    pob: 'ភូមិវត្តស្វាយ, សង្កាត់ស្លក្រាម, ក្រុងសៀមរាប, ខេត្តសៀមរាប',
    educationLevel: 'សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)',
    gradYear: '2023',
    phone: '016223344',
    email: 'vutha.heng@gmail.com',
    targetGrade: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ (Computer Science)',
    studyShift: 'វេនយប់ (Evening)',
    prevSchool: 'វិទ្យាល័យ ជ័យវរ្ម័នទី៧',
    guardianName: 'ហេង សារ៉ាត់',
    guardianPhone: '016887766',
    address: 'ភូមិផ្សារដេប៉ូ, សង្កាត់ទឹកល្អក់ទី៣, ខណ្ឌទួលគោក, ភ្នំពេញ',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    status: 'បានអនុម័ត',
    appliedDate: '2026-08-11',
    adminNotes: 'ឯកសារ និងលិខិតបញ្ជាក់សញ្ញាបត្រត្រឹមត្រូវ។'
  },
  {
    id: 'ADM-007',
    fullNameKh: 'កែវ សុភា',
    fullNameEn: 'KEO SOPHEA',
    gender: 'ស្រី',
    dob: '2007-05-20',
    pob: 'ភូមិព្រែកលៀប, សង្កាត់ព្រែកលៀប, ខណ្ឌជ្រោយចង្វារ, ភ្នំពេញ',
    educationLevel: 'សញ្ញាបត្រមធ្យមសិក្សាបឋមភូមិ (ឌុប)',
    gradYear: '2023',
    phone: '096334455',
    email: 'sophea.keo@outlook.com',
    targetGrade: 'ថ្នាក់ទី ១១ (Grade 11)',
    studyShift: 'វេនព្រឹក (Morning)',
    prevSchool: 'វិទ្យាល័យ ហ៊ុន សែន ព្រែកលៀប',
    guardianName: 'កែវ វិបុល',
    guardianPhone: '096998877',
    address: 'ភូមិខ្ទរ, សង្កាត់ព្រែកលៀប, ខណ្ឌជ្រោយចង្វារ, ភ្នំពេញ',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    status: 'រង់ចាំពិនិត្យ',
    appliedDate: '2026-08-16',
    adminNotes: 'រង់ចាំការបង់ថ្លៃសេវាចុះឈ្មោះ។'
  },
  {
    id: 'ADM-008',
    fullNameKh: 'វ៉ាន់ ផានិត',
    fullNameEn: 'VANN PHANITH',
    gender: 'ប្រុស',
    dob: '2005-02-28',
    pob: 'ភូមិ១, សង្កាត់បឹងកេងកងទី១, ខណ្ឌបឹងកេងកង, ភ្នំពេញ',
    educationLevel: 'សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)',
    gradYear: '2024',
    phone: '070445566',
    email: 'phanith.vann@gmail.com',
    targetGrade: 'គ្រប់គ្រងពាណិជ្ជកម្ម (Business Admin)',
    studyShift: 'ចុងសប្តាហ៍ (Weekend)',
    prevSchool: 'វិទ្យាល័យ ព្រះស៊ីសុវត្ថិ',
    guardianName: 'វ៉ាន់ វិទូ',
    guardianPhone: '070112233',
    address: 'ភូមិ៣, សង្កាត់បឹងកេងកងទី១, ខណ្ឌបឹងកេងកង, ភ្នំពេញ',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    status: 'បានអនុម័ត',
    appliedDate: '2026-08-14',
    adminNotes: 'បានផ្ទៀងផ្ទាត់រូបថត និងអត្តសញ្ញាណប័ណ្ណរួចរាល់។'
  },
  {
    id: 'ADM-009',
    fullNameKh: 'ជា បុញ្ញចម្រើន',
    fullNameEn: 'CHEA BOCHAMREON',
    gender: 'ប្រុស',
    dob: '2008-10-10',
    pob: 'ភូមិ១, សង្កាត់ផ្សារដើមថ្កូវ, ខណ្ឌចំការមន, ភ្នំពេញ',
    educationLevel: 'សញ្ញាបត្រមធ្យមសិក្សាបឋមភូមិ (ឌុប)',
    gradYear: '2024',
    phone: '085556677',
    email: 'bochamreon@gmail.com',
    targetGrade: 'ថ្នាក់ទី ១០ (Grade 10)',
    studyShift: 'វេនរសៀល (Afternoon)',
    prevSchool: 'អនុវិទ្យាល័យ ចតុមុខ',
    guardianName: 'ជា ចំរើន',
    guardianPhone: '085443322',
    address: 'ភូមិ២, សង្កាត់ផ្សារដើមថ្កូវ, ខណ្ឌចំការមន, ភ្នំពេញ',
    photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
    status: 'បានអនុម័ត',
    appliedDate: '2026-08-13',
    adminNotes: 'ទទួលសិស្សផ្ទេរមកពីសាលាចាស់ជោគជ័យ។'
  },
  {
    id: 'ADM-010',
    fullNameKh: 'ងួន រតនា',
    fullNameEn: 'NGUON RATANA',
    gender: 'ស្រី',
    dob: '2006-12-01',
    pob: 'ភូមិចោមចៅ, សង្កាត់ចោមចៅទី៣, ខណ្ឌពោធិ៍សែនជ័យ, ភ្នំពេញ',
    educationLevel: 'សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)',
    gradYear: '2024',
    phone: '097667788',
    email: 'ratana.nguon@gmail.com',
    targetGrade: 'រចនាក្រាហ្វិក និងមេឌៀ (Design & Media)',
    studyShift: 'វេនយប់ (Evening)',
    prevSchool: 'វិទ្យាល័យ ហ៊ុន សែន ឈូកវ៉ា',
    guardianName: 'ងួន សំបូរ',
    guardianPhone: '097112233',
    address: 'ភូមិព្រៃទា, សង្កាត់ចោមចៅទី៣, ខណ្ឌពោធិ៍សែនជ័យ, ភ្នំពេញ',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    status: 'រង់ចាំពិនិត្យ',
    appliedDate: '2026-08-17',
    adminNotes: 'កំពុងពិនិត្យពាក្យសុំអាហារូបករណ៍។'
  }
];

// IndexedDB Database Manager for high capacity storage (1,000+ to 10,000+ student records)
const IDB_NAME = 'SchoolAdmissionDB';
const IDB_VERSION = 1;
const IDB_STORE = 'students_store';

function openIndexedDB() {
  return new Promise((resolve) => {
    if (!window.indexedDB) {
      resolve(null);
      return;
    }
    try {
      const request = indexedDB.open(IDB_NAME, IDB_VERSION);
      request.onerror = () => resolve(null);
      request.onsuccess = (e) => resolve(e.target.result);
      request.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'id' });
        }
      };
    } catch (e) {
      resolve(null);
    }
  });
}

async function loadData() {
  try {
    const db = await openIndexedDB();
    if (db) {
      const idbData = await new Promise((resolve) => {
        try {
          const tx = db.transaction([IDB_STORE], 'readonly');
          const store = tx.objectStore(IDB_STORE);
          const req = store.getAll();
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
        } catch (e) {
          resolve(null);
        }
      });

      if (Array.isArray(idbData) && idbData.length > 0) {
        studentsData = idbData;
        refreshAllViews();
        return;
      }
    }

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        studentsData = parsed;
        saveData(); // Sync to IndexedDB
        refreshAllViews();
        return;
      }
    }

    studentsData = JSON.parse(JSON.stringify(sampleStudents));
    saveData();
    refreshAllViews();
  } catch (e) {
    studentsData = JSON.parse(JSON.stringify(sampleStudents));
    refreshAllViews();
  }
}

async function saveData() {
  // 1. LocalStorage save with quota fallback
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(studentsData));
  } catch (e) {
    console.warn('LocalStorage quota limit reached, utilizing IndexedDB high capacity storage:', e);
  }

  // 2. High capacity IndexedDB save (Unlimited browser storage space)
  try {
    const db = await openIndexedDB();
    if (db) {
      const tx = db.transaction([IDB_STORE], 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.clear();
      studentsData.forEach(s => store.put(s));
    }
  } catch (e) {
    console.error('Failed to save to IndexedDB:', e);
  }
}

function refreshAllViews() {
  renderAdminTable();
  renderDashboardMetrics();
  renderCharts();
}

function resetToSampleData() {
  if (confirm('តើអ្នកពិតជាចង់កំណត់ទិន្នន័យឡើងវិញជា Sample Data ឬ?')) {
    studentsData = JSON.parse(JSON.stringify(sampleStudents));
    saveData();
    currentPage = 1;
    refreshAllViews();
    showToast('ទិន្នន័យត្រូវកំណត់ឡើងវិញជោគជ័យ!', 'info');
  }
}

// Generate 1,000 Mock Students for Performance Testing
function generate1000MockStudents() {
  if (!confirm('តើអ្នកពិតជាចង់បង្កើតទិន្នន័យសិស្សគំរូចំនួន ១,០០០ នាក់ចូលក្នុងប្រព័ន្ធឬ?')) return;

  const khmerLastNames = ['សុខ', 'ចាន់', 'គឹម', 'លី', 'មាស', 'ហេង', 'កែវ', 'ជា', 'ងួន', 'រតនៈ', 'អ៊ុង', 'សុង', 'សាត', 'អ៊ឹម', 'ទៀង', 'ហ៊ុយ', 'ប៉ែន'];
  const khmerFirstNames = ['ដារ៉ា', 'សុជាតិ', 'ម៉េងហុង', 'សុភក្ត្រា', 'ស្រីនាង', 'វុទ្ធា', 'សុភា', 'វិចិត្រ', 'រដ្ឋា', 'បុប្ផា', 'ផល្លា', 'សម្បត្តិ', 'រ៉ានី', 'សម្ផស្ស', 'ធារ៉ា', 'កុសល', 'បញ្ញា', 'វិបុល'];
  const latinLastNames = ['SOK', 'CHAN', 'KIM', 'LY', 'MEAS', 'HENG', 'KEO', 'CHEA', 'NGUON', 'RATANA', 'ONG', 'SONG', 'SAT', 'IM', 'TIENG', 'HUY', 'PEN'];
  const latinFirstNames = ['DARA', 'SOCHEAT', 'MENGHONG', 'SOPHEAKTRA', 'SREYNEANG', 'VUTHA', 'SOPHEA', 'VICHET', 'ROTHA', 'BOPHA', 'PHALLA', 'SAMBATH', 'RANY', 'SAMPHORS', 'THEARA', 'KOUSAL', 'PANHA', 'VIBOL'];

  const genders = ['ប្រុស', 'ស្រី'];
  const majors = [
    'វិទ្យាសាស្ត្រកុំព្យូទ័រ (Computer Science)',
    'គ្រប់គ្រងពាណិជ្ជកម្ម (Business Admin)',
    'រចនាក្រាហ្វិក និងមេឌៀ (Design & Media)',
    'ភាសាអង់គ្លេសពាណិជ្ជកម្ម (Business English)',
    'បច្ចេកវិទ្យាព័ត៌មាន (Information Tech)',
    'វិស្វកម្មអគ្គិសនី (Electrical Engineering)',
    'ថ្នាក់ទី ១២ (Grade 12)'
  ];

  const shifts = ['វេនព្រឹក (Morning)', 'វេនរសៀល (Afternoon)', 'វេនយប់ (Evening)', 'ចុងសប្តាហ៍ (Weekend)'];
  const statusesWeights = ['បានអនុម័ត', 'បានអនុម័ត', 'រង់ចាំពិនិត្យ', 'រង់ចាំពិនិត្យ', 'រង់ចាំពិនិត្យ', 'បដិសេធ'];
  const provinces = ['ភ្នំពេញ', 'សៀមរាប', 'បាត់ដំបង', 'កណ្តាល', 'ព្រះសីហនុ', 'កំពង់ចាម', 'កំពង់ធំ', 'កំពត'];

  const samplePhotos = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  ];

  const mockList = [];

  for (let i = 1; i <= 1000; i++) {
    const lastNameIdx = Math.floor(Math.random() * khmerLastNames.length);
    const firstNameIdx = Math.floor(Math.random() * khmerFirstNames.length);
    const gender = genders[Math.floor(Math.random() * genders.length)];
    const major = majors[Math.floor(Math.random() * majors.length)];
    const shift = shifts[Math.floor(Math.random() * shifts.length)];
    const status = statusesWeights[Math.floor(Math.random() * statusesWeights.length)];
    const prov = provinces[Math.floor(Math.random() * provinces.length)];
    const photo = samplePhotos[Math.floor(Math.random() * samplePhotos.length)];
    const phoneNum = '0' + (Math.floor(Math.random() * 89999999) + 10000000);

    const year = Math.floor(Math.random() * 4) + 2003;
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');

    mockList.push({
      id: `ADM-${String(i).padStart(4, '0')}`,
      fullNameKh: `${khmerLastNames[lastNameIdx]} ${khmerFirstNames[firstNameIdx]}`,
      fullNameEn: `${latinLastNames[lastNameIdx]} ${latinFirstNames[firstNameIdx]}`,
      gender: gender,
      dob: `${year}-${month}-${day}`,
      pob: `ក្រុង${prov}, ខេត្ត${prov}`,
      educationLevel: 'សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)',
      gradYear: '2024',
      phone: phoneNum,
      email: `${latinFirstNames[firstNameIdx].toLowerCase()}${i}@gmail.com`,
      targetGrade: major,
      studyShift: shift,
      prevSchool: `វិទ្យាល័យ ហ៊ុន សែន ${prov}`,
      guardianName: `${khmerLastNames[lastNameIdx]} ជា`,
      guardianPhone: '0' + (Math.floor(Math.random() * 89999999) + 10000000),
      address: `ភូមិ១, សង្កាត់១, ក្រុង${prov}, ខេត្ត${prov}`,
      photo: photo,
      status: status,
      appliedDate: '2026-08-' + String(Math.floor(Math.random() * 19) + 1).padStart(2, '0'),
      adminNotes: status === 'បានអនុម័ត' ? 'ឯកសារគ្រប់គ្រាន់ ទទួលបានការអនុម័ត។' : (status === 'បដិសេធ' ? 'ខ្វះឯកសារភ្ជាប់។' : 'កំពុងពិនិត្យពាក្យសុំ។')
    });
  }

  studentsData = mockList;
  saveData();
  currentPage = 1;
  refreshAllViews();

  showToast('បានបង្កើតទិន្នន័យសិស្សគំរូ ១,០០០ នាក់ចូលក្នុងប្រព័ន្ធជោគជ័យ!', 'success');
}

// Cambodia Administrative Divisions Dataset
const cambodiaLocations = {
  "ភ្នំពេញ": ["ខណ្ឌដូនពេញ", "ខណ្ឌចំការមន", "ខណ្ឌ៧មករា", "ខណ្ឌទួលគោក", "ខណ្ឌដង្កោ", "ខណ្ឌមានជ័យ", "ខណ្ឌឫស្សីកែវ", "ខណ្ឌសែនសុខ", "ខណ្ឌពោធិ៍សែនជ័យ", "ខណ្ឌជ្រោយចង្វារ", "ខណ្ឌព្រែកព្នៅ", "ខណ្ឌច្បារអំពៅ", "ខណ្ឌកំបូល", "ខណ្ឌបឹងកេងកង"],
  "សៀមរាប": ["ក្រុងសៀមរាប", "ស្រុកអង្គរជុំ", "ស្រុកអង្គរធំ", "ស្រុកបន្ទាយស្រី", "ស្រុកជីក្រែង", "ស្រុកក្រឡាញ់", "ស្រុកពួក", "ស្រុកប្រាសាទបាគង", "ស្រុកសូទ្រនិគម", "ស្រុកស្វាយលើ", "ស្រុកវ៉ារិន"],
  "បាត់ដំបង": ["ក្រុងបាត់ដំបង", "ស្រុកបាណន់", "ស្រុកថ្មគោល", "ស្រុកបវេល", "ស្រុកឯកភ្នំ", "ស្រុកមោងឫស្សី", "ស្រុកភ្នំព្រឹក", "ស្រុកកំរៀង", "ស្រុក រតនមណ្ឌល", "ស្រុកសំឡូត", "ស្រុកសម្ពៅលូន"],
  "កណ្តាល": ["ក្រុងតាខ្មៅ", "ក្រុងអរិយក្សត្រ", "ក្រុងសំពៅពូន", "ស្រុកកណ្ដាលស្ទឹង", "ស្រុកកៀនស្វាយ", "ស្រុកខ្សាច់កណ្ដាល", "ស្រុកកោះធំ", "ស្រុកលើកដែក", "ស្រុកមុខកំពូល", "ស្រុកអង្គស្នួល", "ស្រុកពញាឮ", "ស្រុកស្រីសន្ធរ"],
  "ព្រះសីហនុ": ["ក្រុងព្រះសីហនុ", "ក្រុងកោះរ៉ុង", "ស្រុកព្រៃនប់", "ស្រុកស្ទឹងហាវ", "ស្រុកកំពង់សិលា"],
  "កំពង់ចាម": ["ក្រុងកំពង់ចាម", "ស្រុកបាធាយ", "ស្រុកចំការលើ", "ស្រុកជើងព្រៃ", "ស្រុកកោះសូទិន", "ស្រុកព្រៃឈរ", "ស្រុកស្រីសន្ធរ", "ស្រុកស្ទឹងត្រង់"],
  "កំពង់ធំ": ["ក្រុងស្ទឹងសែន", "ស្រុកបារាយណ៍", "ស្រុកកំពង់ស្វាយ", "ស្រុកប្រសាទបល្ល័ង្ក", "ស្រុកប្រសាទសំបូរ", "ស្រុកសណ្ដាន់", "ស្រុកសន្តុក", "ស្រុកស្ទោង", "ស្រុកតាំងគោក"],
  "កំពង់ស្ពឺ": ["ក្រុងចបារមន", "ក្រុងឧដុង្គម៉ែជ័យ", "ស្រុកបាសិត", "ស្រុកគងពិសី", "ស្រុកឱរ៉ាល់", "ស្រុកភ្នំស្រួច", "ស្រុកសំរោងទង", "ស្រុកថ្ពង"],
  "កំពង់ឆ្នាំង": ["ក្រុងកំពង់ឆ្នាំង", "ស្រុកបរិបូរណ៍", "ស្រុកជលគិរី", "ស្រុកកំពង់លែង", "ស្រុកកំពង់ត្រឡាច", "ស្រុកសាមគ្គីមានជ័យ"],
  "កំពត": ["ក្រុងកំពត", "ក្រុងបូកគោ", "ស្រុកអង្គរជ័យ", "ស្រុកបន្ទាយមាស", "ស្រុកឈូក", "ស្រុកជុំគិរី", "ស្រុកដងទង់", "ស្រុកកំពង់ត្រាច", "ស្រុកទឹកឈូ"],
  "ស្វាយរៀង": ["ក្រុងស្វាយរៀង", "ក្រុងបាវិត", "ស្រុកចន្ទ្រី", "ស្រុកកំពង់រោទិ៍", "ស្រុករំដួល", "ស្រុករមាសហែក", "ស្រុកស្វាយជ្រំ", "ស្រុកស្វាយទាប"],
  "ព្រៃវែង": ["ក្រុងព្រៃវែង", "ក្រុងពោធិ៍រៀង", "ស្រុកបាភ្នំ", "ស្រុកកំចាយមារ", "ស្រុកកំពង់ត្របែក", "ស្រុកកញ្ជ្រៀច", "ស្រុកមេពាំង", "ស្រុកពាមជរ", "ស្រុកពាមរក៍", "ស្រុកពារាំង", "ស្រុកព្រះស្តេច", "ស្រុកស៊ីធរកណ្ដាល"],
  "តាកែវ": ["ក្រុងដូនកែវ", "ស្រុកអង្គរបូរី", "ស្រុកបាទី", "ស្រុកបូរីជលសារ", "ស្រុកកោះអណ្តែត", "ស្រុកព្រៃកប្បាស", "ស្រុកសំរោង", "ស្រុកទ្រាំង", "ស្រុកត្រាំកក់"],
  "បន្ទាយមានជ័យ": ["ក្រុងសិរីសោភ័ណ", "ក្រុងប៉ោយប៉ែត", "ស្រុកមង្គលបូរី", "ស្រុកភ្នំស្រុក", "ស្រុកព្រះនេត្រព្រះ", "ស្រុកអូរជ្រៅ", "ស្រុកភ្នំម៉ាឡៃ", "ស្រុកស្វាយចេក", "ស្រុកថ្មពួក"],
  "ត្បូងឃ្មុំ": ["ក្រុងសួង", "ស្រុកត្បូងឃ្មុំ", "ស្រុកដំបែ", "ស្រុកក្រូចឆ្មារ", "ស្រុកមេមត់", "ស្រុកអូររាំងឪ", "ស្រុកពញាក្រែក"],
  "កោះកុង": ["ក្រុងខេមរភូមិន្ទ", "ស្រុកបទុមសាគរ", "ស្រុកកោះកុង", "ស្រុកកិរិសាគរ", "ស្រុកមណ្ឌលសីមា", "ស្រុកស្រែអំបិល", "ស្រុកថ្មបាំង"],
  "ក្រចេះ": ["ក្រុងក្រចេះ", "ក្រុងសំបូរ", "ស្រុកឆ្លូង", "ស្រុកចិត្តបុរី", "ស្រុកស្នួល", "ស្រុកព្រែកប្រសព្វ"],
  "ព្រះវិហារ": ["ក្រុងត្បែងមានជ័យ", "ស្រុកជយសែន", "ស្រុកឆែប", "ស្រុកកំប្រាំង", "ស្រុកកុលែន", "ស្រុកភ្នំដងរែក", "ស្រុក រវៀង", "ស្រុកសង្គមថ្មី"],
  "ពោធិ៍សាត់": ["ក្រុងពោធិ៍សាត់", "ស្រុកបាកាន", "ស្រុកកណ្ដៀង", "ស្រុកក្រគរ", "ស្រុកភ្នំក្រវាញ", "ស្រុកវាលវែង"],
  "រតនគិរី": ["ក្រុងបានលុង", "ស្រុកអណ្ដូងមាស", "ស្រុកបកែវ", "ស្រុកកូនមុំ", "ស្រុកលំផាត់", "ស្រុកអូរជុំ", "ស្រុកអូរយ៉ាដាវ", "ស្រុកតាវែង"],
  "មណ្ឌលគិរី": ["ក្រុងសែនមនោរម្យ", "ស្រុកកែវសីមា", "ស្រុកកោះញែក", "ស្រុកអូររាំង", "ស្រុកពេជ្រាដា"],
  "ស្ទឹងត្រែង": ["ក្រុងស្ទឹងត្រែង", "ស្រុកសេសាន", "ស្រុកសៀមបូក", "ស្រុកសៀមប៉ាង", "ស្រុកថាឡាបរិវ៉ាត់"],
  "ឧត្តរមានជ័យ": ["ក្រុងសំរោង", "ស្រុកអន្លង់វែង", "ស្រុកបន្ទាយអំពិល", "ស្រុកចុងកាល់", "ស្រុកត្រពាំងប្រាសាទ"],
  "កែប": ["ក្រុងកែប", "ស្រុកដំណាក់ចង្អើរ"],
  "ប៉ៃលិន": ["ក្រុងប៉ៃលិន", "ស្រុកសាលាក្រៅ"]
};

// Cambodia Communes & Sangkats Dataset Mapping
const cambodiaCommunes = {
  // Phnom Penh
  "ខណ្ឌដូនពេញ": ["សង្កាត់ផ្សារថ្មីទី១", "សង្កាត់ផ្សារថ្មីទី២", "សង្កាត់ផ្សារថ្មីទី៣", "សង្កាត់បឹងរាំង", "សង្កាត់ផ្សារកណ្ដាលទី១", "សង្កាត់ផ្សារកណ្ដាលទី២", "សង្កាត់ចតុមុខ", "សង្កាត់ស្រះចក", "សង្កាត់វត្តភ្នំ", "សង្កាត់ជ័យជំនះ"],
  "ខណ្ឌចំការមន": ["សង្កាត់ទន្លេបាសាក់", "សង្កាត់ផ្សារដើមថ្កូវ", "សង្កាត់បឹងត្របែក", "សង្កាត់អូឡាំពិក", "សង្កាត់ទួលទំពូងទី១", "សង្កាត់ទួលទំពូងទី២"],
  "ខណ្ឌ៧មករា": ["សង្កាត់អូរឫស្សីទី១", "សង្កាត់អូរឫស្សីទី២", "សង្កាត់អូរឫស្សីទី៣", "សង្កាត់អូរឫស្សីទី៤", "សង្កាត់មនោរម្យ", "សង្កាត់មិត្តភាព", "សង្កាត់វាលវង់", "សង្កាត់បឹងព្រលឹត"],
  "ខណ្ឌទួលគោក": ["សង្កាត់ផ្សារដេប៉ូទី១", "សង្កាត់ផ្សារដេប៉ូទី២", "សង្កាត់ផ្សារដេប៉ូទី៣", "សង្កាត់ទឹកល្អក់ទី១", "សង្កាត់ទឹកល្អក់ទី២", "សង្កាត់ទឹកល្អក់ទី៣", "សង្កាត់បឹងកក់ទី១", "សង្កាត់បឹងកក់ទី២"],
  "ខណ្ឌពោធិ៍សែនជ័យ": ["សង្កាត់តាំងក្រសាំង", "សង្កាត់ចោមចៅទី១", "សង្កាត់ចោមចៅទី២", "សង្កាត់ចោមចៅទី៣", "សង្កាត់កាកាបទី១", "សង្កាត់កាកាបទី២", "សង្កាត់សំរោងក្រោម"],
  "ខណ្ឌសែនសុខ": ["សង្កាត់ភ្នំពេញថ្មី", "សង្កាត់ទឹកថ្លា", "សង្កាត់ឃ្មួញ", "សង្កាត់ក្រាំងធ្នង់", "សង្កាត់អូរបែកក្អម", "សង្កាត់គោកឃ្លាង"],
  "ខណ្ឌមានជ័យ": ["សង្កាត់ស្ទឹងមានជ័យទី១", "សង្កាត់ស្ទឹងមានជ័យទី២", "សង្កាត់ស្ទឹងមានជ័យទី៣", "សង្កាត់បឹងទំពុនទី១", "សង្កាត់បឹងទំពុនទី២"],
  "ខណ្ឌឫស្សីកែវ": ["សង្កាត់ទួលសង្កែទី១", "សង្កាត់ទួលសង្កែទី២", "សង្កាត់ឫស្សីកែវ", "សង្កាត់កីឡាន", "សង្កាត់ច្រាំងចំរេះទី១", "សង្កាត់ច្រាំងចំរេះទី២"],
  "ខណ្ឌជ្រោយចង្វារ": ["សង្កាត់ជ្រោយចង្វារ", "សង្កាត់ព្រែកលៀប", "សង្កាត់ព្រែកតាសេក", "សង្កាត់កោះដាច់", "សង្កាត់បាក់ខែង"],
  "ខណ្ឌច្បារអំពៅ": ["សង្កាត់ច្បារអំពៅទី១", "សង្កាត់ច្បារអំពៅទី២", "សង្កាត់និរោធ", "សង្កាត់ព្រែកប្រា", "សង្កាត់វាលស្បូវ", "សង្កាត់ព្រែកឯង", "សង្កាត់កោះអន្លង់ចិន"],
  "ខណ្ឌបឹងកេងកង": ["សង្កាត់បឹងកេងកងទី១", "សង្កាត់បឹងកេងកងទី២", "សង្កាត់បឹងកេងកងទី៣", "សង្កាត់ទួលស្វាយព្រៃទី១", "សង្កាត់ទួលស្វាយព្រៃទី២"],
  "ខណ្ឌដង្កោ": ["សង្កាត់ដង្កោ", "សង្កាត់ពងទឹក", "សង្កាត់ព្រៃស", "សង្កាត់ព្រៃវែង", "សង្កាត់ក្រាំងពង្រ", "សង្កាត់សាក់សំពៅ"],
  "ខណ្ឌព្រែកព្នៅ": ["សង្កាត់ព្រែកព្នៅ", "សង្កាត់ពន្ធ៉ាំង", "សង្កាត់សំរោង", "សង្កាត់គោករកា", "សង្កាត់ពញាពន់"],
  "ខណ្ឌកំបូល": ["សង្កាត់កំបូល", "សង្កាត់កន្ទោក", "សង្កាត់ឱឡោក", "សង្កាត់ស្នោរ", "សង្កាត់ភ្លើងឆេះរទេះ", "សង្កាត់បឹងធំ"],
  // Siem Reap
  "ក្រុងសៀមរាប": ["សង្កាត់ស្លក្រាម", "សង្កាត់ស្វាយដង្គំ", "សង្កាត់គោកចក", "សង្កាត់សាលាកំរើក", "សង្កាត់នគរធំ", "សង្កាត់ជ្រាវ", "សង្កាត់ចុងឃ្នៀស", "សង្កាត់សំបួរ", "សង្កាត់សៀមរាប", "សង្កាត់ភ្នំក្រោម", "សង្កាត់ទឹកវិល", "សង្កាត់កវៀន", "សង្កាត់ចុងកោះ"],
  "ស្រុកពួក": ["ឃុំពួក", "ឃុំព្រៃជ្រូក", "ឃុំសាស្ត្រាស្តម្ភ", "ឃុំកែវពណ៌", "ឃុំមុខប៉ែន", "ឃុំខ្នាត", "ឃុំល្វា", "ឃុំត្រពាំងធំ", "ឃុំដូនកែវ", "ឃុំសំរោង", "ឃុំកំភក", "ឃុំកោះជីវាំង", "ឃុំតាប៉ែក"],
  "ស្រុកប្រាសាទបាគង": ["ឃុំបាគង", "ឃុំបល្ល័ង្ក", "ឃុំកណ្ដែក", "ឃុំរលួស", "ឃុំត្រពាំងធំ", "ឃុំអំពិល", "ឃុំកៀនសង្កែ"],
  "ស្រុកបន្ទាយស្រី": ["ឃុំខ្នារសណ្ដាយ", "ឃុំឃុនរាម", "ឃុំព្រះដាក់", "ឃុំរុនតាឯក", "ឃុំត្បែង"],
  "ស្រុកអង្គរធំ": ["ឃុំជប់តាត្រាវ", "ឃុំលាងដៃ", "ឃុំពាក់ស្នែង", "ឃុំស្វាយចេក"],
  "ស្រុកអង្គរជុំ": ["ឃុំចារឈូក", "ឃុំដូនកែវ", "ឃុំកុកដូង", "ឃុំកុលែន", "ឃុំនគរភាស", "ឃុំតាសោម"],
  "ស្រុកជីក្រែង": ["ឃុំជីក្រែង", "ឃុំកំពង់ក្តី", "ឃុំខ្វាវ", "ឃុំល្វែងឫស្សី", "ឃុំសុង", "ឃុំស្វាយប៉ាត"],
  "ស្រុកក្រឡាញ់": ["ឃុំក្រឡាញ់", "ឃុំចុងកាល់", "ឃុំសែនសុខ", "ឃុំស្រណាល"],
  "ស្រុកសូទ្រនិគម": ["ឃុំដំដែក", "ឃុំចាន់ស", "ឃុំកំភ្លុក", "ឃុំសំរោង", "ឃុំតាយ៉ែក"],
  "ស្រុកស្វាយលើ": ["ឃុំស្វាយលើ", "ឃុំកន្តួត", "ឃុំខ្នងភ្នំ"],
  "ស្រុកវ៉ារិន": ["ឃុំវ៉ារិន", "ឃុំស្រែណូយ"],
  // Battambang
  "ក្រុងបាត់ដំបង": ["សង្កាត់ទួលតាឯក", "សង្កាត់ព្រែកព្រះស្តេច", "សង្កាត់រតនៈ", "សង្កាត់ចំការសំរោង", "សង្កាត់ស្លកែត", "សង្កាត់ក្តុលដូនទាវ", "សង្កាត់អូរចារ", "សង្កាត់វត្តគរ", "សង្កាត់ជ្រៃ"],
  // Kandal
  "ក្រុងតាខ្មៅ": ["សង្កាត់តាខ្មៅ", "សង្កាត់ព្រែកឫស្សី", "សង្កាត់ដើមមៀន", "សង្កាត់តាក្តុល", "សង្កាត់ព្រែកហូរ", "សង្កាត់កំពង់សំណាញ់"],
  "ក្រុងអរិយក្សត្រ": ["សង្កាត់អរិយក្សត្រ", "សង្កាត់សារិកាកែវ", "សង្កាត់ពារាំង"],
  // Preah Sihanouk
  "ក្រុងព្រះសីហនុ": ["សង្កាត់លេខ១", "សង្កាត់លេខ២", "សង្កាត់លេខ៣", "សង្កាត់លេខ៤", "សង្កាត់កោះរ៉ុង"]
};

// Cambodia Villages Dataset Mapping
const cambodiaVillages = {
  // Siem Reap (វិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនសៀមរាប)
  "សង្កាត់ស្លក្រាម": ["ភូមិស្លក្រាម", "ភូមិវត្តបូព៌", "ភូមិវត្តស្វាយ", "ភូមិទ្រាំង", "ភូមិបន្ទាយចាស់", "ភូមិថ្នល់បែក", "ភូមិគោកចត"],
  "សង្កាត់ស្វាយដង្គំ": ["ភូមិស្វាយដង្គំ", "ភូមិសាលាកំរើក", "ភូមិគ្រួស", "ភូមិភ្នំពីរ", "ភូមិកណ្ដាល", "ភូមិស្វាយព្រៃ", "ភូមិខ្នារ", "ភូមិថ្មី"],
  "សង្កាត់គោកចក": ["ភូមិគោកចក", "ភូមិវាល", "ភូមិត្រពាំងសេក", "ភូមិទក្កិណ", "ភូមិប្រយុទ្ធ", "ភូមិខ្នារ", "ភូមិរលួស"],
  "សង្កាត់សាលាកំរើក": ["ភូមិសាលាកំរើក", "ភូមិវត្តដំណាក់", "ភូមិត្រពាំងសេក", "ភូមិស្វាយព្រៃ", "ភូមិបឹងដូនប៉ា", "ភូមិគោកចត"],
  "សង្កាត់នគរធំ": ["ភូមិរហាល", "ភូមិស្រះស្រង់ខាងជើង", "ភូមិស្រះស្រង់ខាងត្បូង", "ភូមិក្រវ៉ាន់", "ភូមិបាក់អាង", "ភូមិគោកបេង"],
  "សង្កាត់ជ្រាវ": ["ភូមិជ្រាវ", "ភូមិវាល", "ភូមិវត្តត្រាច", "ភូមិកែវពណ៌", "ភូមិពោធិ៍", "ភូមិជ្រាវខាងជើង", "ភូមិជ្រាវខាងត្បូង"],
  "សង្កាត់ចុងឃ្នៀស": ["ភូមិទី១", "ភូមិទី២", "ភូមិទី៣", "ភូមិទី៤", "ភូមិទី៥", "ភូមិទី៦", "ភូមិទី៧"],
  "សង្កាត់សំបួរ": ["ភូមិសំបួរ", "ភូមិប្រយុទ្ធ", "ភូមិវត្តស្វាយ", "ភូមិតាប៉ាង"],
  "សង្កាត់សៀមរាប": ["ភូមិភ្នំក្រោម", "ភូមិសៀមរាប", "ភូមិត្រពាំងត្រែង", "ភូមិជ្រៃ"],
  "សង្កាត់ទឹកវិល": ["ភូមិទឹកវិល", "ភូមិប្រយុទ្ធ", "ភូមិសំបួរ", "ភូមិត្រពាំងសេក"],

  "ឃុំពួក": ["ភូមិពួកចាស់", "ភូមិពួកថ្មី", "ភូមិក្បាលជ្រោយ", "ភូមិកែវពណ៌", "ភូមិកោះចាស់", "ភូមិប្រឡាយ"],
  "ឃុំព្រៃជ្រូក": ["ភូមិព្រៃជ្រូក", "ភូមិអន្លង់ស", "ភូមិតាប្រាម", "ភូមិជ្រៃ", "ភូមិប្រវត្ត", "ភូមិសំរោង"],
  "ឃុំសាស្ត្រាស្តម្ភ": ["ភូមិសាស្ត្រាស្តម្ភ", "ភូមិក្បាលជ្រោយ", "ភូមិដូនកែវ"],
  "ឃុំកែវពណ៌": ["ភូមិកែវពណ៌", "ភូមិពួក", "ភូមិតាកុយ"],
  "ឃុំមុខប៉ែន": ["ភូមិមុខប៉ែន", "ភូមិត្រពាំងវែង", "ភូមិកំភក"],
  "ឃុំខ្នាត": ["ភូមិខ្នាត", "ភូមិព្រៃជ្រូក", "ភូមិតាប្រៀប"],
  "ឃុំល្វា": ["ភូមិល្វា", "ភូមិត្រពាំងវែង", "ភូមិប្រឡាយ"],
  "ឃុំត្រពាំងធំ": ["ភូមិត្រពាំងធំ", "ភូមិគោកត្រាច", "ភូមិព្រៃជ្រូក"],
  "ឃុំដូនកែវ": ["ភូមិដូនកែវ", "ភូមិតាកុយ", "ភូមិសំរោង"],
  "ឃុំសំរោង": ["ភូមិសំរោង", "ភូមិប្រឡាយ", "ភូមិតាប៉ែក"],

  "ឃុំបាគង": ["ភូមិបាគង", "ភូមិត្នោត", "ភូមិថ្នល់ត្រង់", "ភូមិគោកត្រាច"],
  "ឃុំបល្ល័ង្ក": ["ភូមិបល្ល័ង្ក", "ភូមិត្រពាំងធំ", "ភូមិកណ្ដែក"],
  "ឃុំកណ្ដែក": ["ភូមិកណ្ដែក", "ភូមិត្រពាំងត្រែង", "ភូមិឃ្លាំង"],
  "ឃុំរលួស": ["ភូមិរលួសកើត", "ភូមិរលួសលិច", "ភូមិដូននំ", "ភូមិត្រពាំងធំ"],
  "ឃុំអំពិល": ["ភូមិអំពិល", "ភូមិត្រពាំងសេស", "ភូមិព្រៃចាស់"],

  "ឃុំខ្នារសណ្ដាយ": ["ភូមិខ្នារសណ្ដាយ", "ភូមិប្រដាក", "ភូមិត្បែង"],
  "ឃុំឃុនរាម": ["ភូមិឃុនរាម", "ភូមិក្បាលស្ពាន", "ភូមិរុនតាឯក"],
  "ឃុំព្រះដាក់": ["ភូមិព្រះដាក់", "ភូមិត្បែង", "ភូមិថ្នល់បែក", "ភូមិថ្នល់ត្រង់"],
  "ឃុំរុនតាឯក": ["ភូមិរុនតាឯក", "ភូមិត្បែង", "ភូមិខ្នារ"],
  "ឃុំត្បែង": ["ភូមិត្បែង", "ភូមិព្រះដាក់", "ភូមិថ្នល់បែក"],

  "ឃុំដំដែក": ["ភូមិដំដែកកើត", "ភូមិដំដែកលិច", "ភូមិដំដែកថ្មី", "ភូមិត្រពាំងត្រែង"],
  "ឃុំជីក្រែង": ["ភូមិជីក្រែង", "ភូមិកំពង់ក្តី", "ភូមិអន្លង់ត្នោត"],
  "ឃុំក្រឡាញ់": ["ភូមិក្រឡាញ់", "ភូមិសែនសុខ", "ភូមិត្រពាំងរាំង"],
  "ឃុំស្វាយលើ": ["ភូមិស្វាយលើ", "ភូមិកន្តួត", "ភូមិត្រពាំងខ្យង"],
  "ឃុំវ៉ារិន": ["ភូមិវ៉ារិន", "ភូមិស្រែណូយ"],

  // Phnom Penh
  "សង្កាត់ផ្សារថ្មីទី១": ["ភូមិ១", "ភូមិ២", "ភូមិ៣", "ភូមិ៤"],
  "សង្កាត់ផ្សារថ្មីទី២": ["ភូមិ១", "ភូមិ២", "ភូមិ៣"],
  "សង្កាត់ទន្លេបាសាក់": ["ភូមិ១", "ភូមិ២", "ភូមិ៣", "ភូមិ៤", "ភូមិ៥", "ភូមិ៦"],
  "សង្កាត់ផ្សារដើមថ្កូវ": ["ភូមិ១", "ភូមិ២", "ភូមិ៣", "ភូមិ៤"],
  "សង្កាត់តាំងក្រសាំង": ["ភូមិតាំងក្រសាំង", "ភូមិសំរោង", "ភូមិចោមចៅ", "ភូមិកាកាប"],
  "សង្កាត់ចោមចៅទី១": ["ភូមិត្រពាំងថ្លឹង១", "ភូមិត្រពាំងថ្លឹង២", "ភូមិត្រពាំងថ្លឹង៣", "ភូមិទួលពង្រ"],
  "សង្កាត់ចោមចៅទី២": ["ភូមិព្រៃជីសាក់", "ភូមិព្រៃល្វា", "ភូមិកន្ទោក"],
  "សង្កាត់ចោមចៅទី៣": ["ភូមិចោមចៅ", "ភូមិព្រៃទា", "ភូមិព្រៃព្រីងខាងជើង", "ភូមិព្រៃព្រីងខាងត្បូង"],
  "សង្កាត់ភ្នំពេញថ្មី": ["ភូមិភ្នំពេញថ្មី", "ភូមិបាយ៉ាប", "ភូមិត្រពាំងឈូក"],
  "សង្កាត់ទឹកថ្លា": ["ភូមិទឹកថ្លា", "ភូមិស្លែងរលើង", "ភូមិផ្សារដេប៉ូ"],
  "សង្កាត់ស្ទឹងមានជ័យទី១": ["ភូមិទ្រា", "ភូមិថ្មី", "ភូមិដើមច័ន្ទ"],
  "សង្កាត់ទួលសង្កែទី១": ["ភូមិទួលសង្កែ", "ភូមិឃ្លាំងាំង", "ភូមិបាក់ខែង"],
  "សង្កាត់ព្រែកលៀប": ["ភូមិព្រែកលៀប", "ភូមិកើត", "ភូមិលិច", "ភូមិខ្ទរ"],
  "សង្កាត់បឹងកេងកងទី១": ["ភូមិ១", "ភូមិ២", "ភូមិ៣", "ភូមិ៤", "ភូមិ៥"],
  "សង្កាត់វាលវង់": ["ភូមិ១", "ភូមិ២", "ភូមិ៣", "ភូមិ៤"],

  // Battambang & Kandal
  "សង្កាត់ទួលតាឯក": ["ភូមិទួលតាឯក", "ភូមិអូរចារ", "ភូមិរតនៈ"],
  "សង្កាត់តាខ្មៅ": ["ភូមិព្រែកឫស្សី", "ភូមិដើមមៀន", "ភូមិកំពង់សំណាញ់", "ភូមិតាក្តុល"]
};

function initProvinces() {
  const provSelect = document.getElementById('addrProvince');
  if (!provSelect) return;

  provSelect.innerHTML = '<option value="">-- ជ្រើសរើស រាជធានី/ខេត្ត --</option>';
  Object.keys(cambodiaLocations).forEach(prov => {
    const opt = document.createElement('option');
    opt.value = prov;
    opt.textContent = prov;
    provSelect.appendChild(opt);
  });
}

function initPobProvinces() {
  const pobSelect = document.getElementById('pobProvince');
  if (!pobSelect) return;

  pobSelect.innerHTML = '<option value="">-- ជ្រើសរើស រាជធានី/ខេត្តកំណើត --</option>';
  Object.keys(cambodiaLocations).forEach(prov => {
    const opt = document.createElement('option');
    opt.value = prov;
    opt.textContent = prov;
    pobSelect.appendChild(opt);
  });
}

function onPobProvinceChange() {
  const pobProvSelect = document.getElementById('pobProvince');
  const pobDistSelect = document.getElementById('pobDistrict');
  const pobCommSelect = document.getElementById('pobCommuneSelect');
  if (!pobProvSelect || !pobDistSelect) return;

  const chosenProv = pobProvSelect.value;
  pobDistSelect.innerHTML = '<option value="">-- ជ្រើសរើស ក្រុង/ស្រុក/ខណ្ឌ --</option>';
  if (pobCommSelect) {
    pobCommSelect.innerHTML = '<option value="">-- ជ្រើសរើស ឃុំ/សង្កាត់ --</option>';
    pobCommSelect.disabled = true;
  }

  if (chosenProv && cambodiaLocations[chosenProv]) {
    cambodiaLocations[chosenProv].forEach(dist => {
      const opt = document.createElement('option');
      opt.value = dist;
      opt.textContent = dist;
      pobDistSelect.appendChild(opt);
    });
    pobDistSelect.disabled = false;
  } else {
    pobDistSelect.disabled = true;
  }
}

function onPobDistrictChange() {
  const pobDistSelect = document.getElementById('pobDistrict');
  const pobCommSelect = document.getElementById('pobCommuneSelect');
  if (!pobDistSelect || !pobCommSelect) return;

  const chosenDist = pobDistSelect.value;
  pobCommSelect.innerHTML = '<option value="">-- ជ្រើសរើស ឃុំ/សង្កាត់ --</option>';

  const communes = (chosenDist && cambodiaCommunes[chosenDist]) ? cambodiaCommunes[chosenDist] : [
    "ឃុំ/សង្កាត់ ទី១", "ឃុំ/សង្កាត់ ទី២", "ឃុំ/សង្កាត់ ទី៣", "ឃុំ/សង្កាត់ ទី៤"
  ];

  if (chosenDist) {
    communes.forEach(comm => {
      const opt = document.createElement('option');
      opt.value = comm;
      opt.textContent = comm;
      pobCommSelect.appendChild(opt);
    });
    pobCommSelect.disabled = false;
  } else {
    pobCommSelect.disabled = true;
  }
}

function onPobCommuneChange() {
  // Village input is always enabled for manual typing
}

function onProvinceChange() {
  const provSelect = document.getElementById('addrProvince');
  const distSelect = document.getElementById('addrDistrict');
  const commSelect = document.getElementById('addrCommuneSelect');
  if (!provSelect || !distSelect) return;

  const chosenProv = provSelect.value;
  distSelect.innerHTML = '<option value="">-- ជ្រើសរើស ក្រុង/ស្រុក/ខណ្ឌ --</option>';
  if (commSelect) {
    commSelect.innerHTML = '<option value="">-- ជ្រើសរើស ឃុំ/សង្កាត់ --</option>';
    commSelect.disabled = true;
  }

  if (chosenProv && cambodiaLocations[chosenProv]) {
    cambodiaLocations[chosenProv].forEach(dist => {
      const opt = document.createElement('option');
      opt.value = dist;
      opt.textContent = dist;
      distSelect.appendChild(opt);
    });
    distSelect.disabled = false;
  } else {
    distSelect.disabled = true;
  }
}

function onDistrictChange() {
  const distSelect = document.getElementById('addrDistrict');
  const commSelect = document.getElementById('addrCommuneSelect');
  if (!distSelect || !commSelect) return;

  const chosenDist = distSelect.value;
  commSelect.innerHTML = '<option value="">-- ជ្រើសរើស ឃុំ/សង្កាត់ --</option>';

  const communes = (chosenDist && cambodiaCommunes[chosenDist]) ? cambodiaCommunes[chosenDist] : [
    "ឃុំ/សង្កាត់ ទី១", "ឃុំ/សង្កាត់ ទី២", "ឃុំ/សង្កាត់ ទី៣", "ឃុំ/សង្កាត់ ទី៤"
  ];

  if (chosenDist) {
    communes.forEach(comm => {
      const opt = document.createElement('option');
      opt.value = comm;
      opt.textContent = comm;
      commSelect.appendChild(opt);
    });
    commSelect.disabled = false;
  } else {
    commSelect.disabled = true;
  }
}

function onCommuneChange() {
  // Village input is always enabled for manual typing
}

// Theme Switcher Logic
function initTheme() {
  const savedTheme = localStorage.getItem('app_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  const toggleBtn = document.getElementById('themeToggle');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('app_theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('themeToggle');

  if (btn) {
    btn.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun" style="color:#f59e0b;"></i>' : '<i class="fa-solid fa-moon"></i>';
  }
}

// Navigation Tab Switching
function switchTab(tabName) {
  const views = ['apply', 'track', 'admin'];

  views.forEach(v => {
    const sec = document.getElementById(v + 'View');
    const nav = document.getElementById('nav-' + v);

    if (sec && nav) {
      if (v === tabName) {
        sec.classList.add('active');
        nav.classList.add('active');
      } else {
        sec.classList.remove('active');
        nav.classList.remove('active');
      }
    }
  });

  if (tabName === 'admin') {
    renderAdminTable();
    renderDashboardMetrics();
    renderCharts();
  }
}

// Upload Image Preview
function previewImage(event) {
  const file = event.target?.files?.[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = function(e) {
      const preview = document.getElementById('photoPreview');
      if (preview && e.target?.result) preview.src = e.target.result;
    };
    reader.readAsDataURL(file);
    showToast('បានជ្រើសរើសរូបថត ៤x៦ ជោគជ័យ!', 'success');
  }
}

// Upload Document Preview (ID Card & Birth Certificate)
function onDocumentUpload(event, textElemId, badgeElemId, docName) {
  const file = event.target?.files?.[0];
  if (file) {
    const fileNameElem = document.getElementById(textElemId);
    const badgeElem = document.getElementById(badgeElemId);

    if (fileNameElem) {
      fileNameElem.textContent = `✓ បានភ្ជាប់៖ ${file.name}`;
      fileNameElem.style.color = 'var(--success)';
      fileNameElem.style.fontWeight = '700';
    }

    if (badgeElem) {
      badgeElem.innerHTML = `<i class="fa-solid fa-circle-check"></i> បានភ្ជាប់${docName}រួចរាល់`;
      badgeElem.style.background = 'rgba(22, 163, 74, 0.15)';
      badgeElem.style.color = '#16a34a';
    }

    showToast(`បានភ្ជាប់ ${docName} (${file.name}) ជោគជ័យ!`, 'success');
  }
}

// Auto-increment Application ID Generator (ADM-001, ADM-002, ADM-003...)
function generateNextStudentId() {
  let maxNum = 0;
  studentsData.forEach(s => {
    if (s.id) {
      const match = s.id.match(/\d+/g);
      if (match) {
        const num = parseInt(match[match.length - 1], 10);
        if (!isNaN(num) && num > maxNum) {
          maxNum = num;
        }
      }
    }
  });
  const nextNum = maxNum + 1;
  return `ADM-${String(nextNum).padStart(3, '0')}`;
}

// Handle Form Submission
function handleFormSubmit(e) {
  e.preventDefault();

  const newId = generateNextStudentId();
  const photoElem = document.getElementById('photoPreview');
  const photoSrc = photoElem ? photoElem.src : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';

  // Extract Place of Birth parts
  const pobProv = document.getElementById('pobProvince')?.value || '';
  const pobDist = document.getElementById('pobDistrict')?.value || '';
  const pobComm = document.getElementById('pobCommuneSelect')?.value || '';
  const pobVill = document.getElementById('pobVillageSelect')?.value || '';

  let pobParts = [];
  if (pobVill) pobParts.push(pobVill);
  if (pobComm) pobParts.push(pobComm);
  if (pobDist) pobParts.push(pobDist);
  if (pobProv) pobParts.push(pobProv);

  const fullPob = pobParts.join(', ') || (document.getElementById('pob')?.value || '').trim() || 'N/A';

  // Extract address parts from province/district/commune/village
  const prov = document.getElementById('addrProvince')?.value || '';
  const dist = document.getElementById('addrDistrict')?.value || '';
  const comm = document.getElementById('addrCommuneSelect')?.value || '';
  const vill = document.getElementById('addrVillageSelect')?.value || '';

  let addrParts = [];
  if (vill) addrParts.push(vill);
  if (comm) addrParts.push(comm);
  if (dist) addrParts.push(dist);
  if (prov) addrParts.push(prov);

  const fullAddress = addrParts.join(', ') || (document.getElementById('address')?.value || '').trim() || 'N/A';

  const newStudent = {
    id: newId,
    fullNameKh: (document.getElementById('fullNameKh')?.value || '').trim() || 'គ្មានឈ្មោះ',
    fullNameEn: (document.getElementById('fullNameEn')?.value || '').trim().toUpperCase() || 'N/A',
    gender: document.getElementById('gender')?.value || 'ប្រុស',
    dob: document.getElementById('dob')?.value || new Date().toISOString().split('T')[0],
    pob: fullPob,
    phone: (document.getElementById('phone')?.value || '').trim() || 'N/A',
    email: (document.getElementById('email')?.value || '').trim() || 'N/A',
    educationLevel: document.getElementById('educationLevel')?.value || 'N/A',
    gradYear: (document.getElementById('gradYear')?.value || '').trim() || 'N/A',
    targetGrade: document.getElementById('targetGrade')?.value || 'N/A',
    studyShift: document.getElementById('studyShift')?.value || 'N/A',
    prevSchool: (document.getElementById('prevSchool')?.value || '').trim() || 'N/A',
    guardianName: (document.getElementById('guardianName')?.value || '').trim() || 'N/A',
    guardianPhone: (document.getElementById('guardianPhone')?.value || '').trim() || 'N/A',
    address: fullAddress,
    photo: photoSrc,
    status: 'រង់ចាំពិនិត្យ',
    appliedDate: new Date().toISOString().split('T')[0],
    adminNotes: 'ពាក្យសុំបានទទួលតាមរយៈអនឡាញ។'
  };

  studentsData.unshift(newStudent);
  saveData();

  // Reset Form
  const form = document.getElementById('admissionForm');
  if (form) form.reset();
  const distSelect = document.getElementById('addrDistrict');
  if (distSelect) distSelect.disabled = true;

  const commSelect = document.getElementById('addrCommuneSelect');
  if (commSelect) { commSelect.innerHTML = '<option value="">-- ជ្រើសរើស ឃុំ/សង្កាត់ --</option>'; commSelect.disabled = true; }

  const villInput = document.getElementById('addrVillageSelect');
  if (villInput) { villInput.disabled = false; villInput.placeholder = 'វាយបញ្ចូលឈ្មោះភូមិ...'; }

  const pobDistSelect = document.getElementById('pobDistrict');
  if (pobDistSelect) pobDistSelect.disabled = true;

  const pobCommSelect = document.getElementById('pobCommuneSelect');
  if (pobCommSelect) { pobCommSelect.innerHTML = '<option value="">-- ជ្រើសរើស ឃុំ/សង្កាត់ --</option>'; pobCommSelect.disabled = true; }

  const pobVillInput = document.getElementById('pobVillageSelect');
  if (pobVillInput) { pobVillInput.disabled = false; pobVillInput.placeholder = 'វាយបញ្ចូលឈ្មោះភូមិកំណើត...'; }

  if (photoElem) photoElem.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';

  const idCardText = document.getElementById('idCardFileName');
  if (idCardText) { idCardText.textContent = 'ចុចទីនេះដើម្បីភ្ជាប់រូបថត ឬ ឯកសារ PDF'; idCardText.style.color = 'var(--text-muted)'; idCardText.style.fontWeight = 'normal'; }
  const idCardBadge = document.getElementById('idCardBadge');
  if (idCardBadge) { idCardBadge.innerHTML = '<i class="fa-solid fa-paperclip"></i> ភ្ជាប់អត្តសញ្ញាណប័ណ្ណ'; idCardBadge.style.background = 'rgba(2, 132, 199, 0.12)'; idCardBadge.style.color = '#0284c7'; }

  const birthCertText = document.getElementById('birthCertFileName');
  if (birthCertText) { birthCertText.textContent = 'ចុចទីនេះដើម្បីភ្ជាប់រូបថត ឬ ឯកសារ PDF'; birthCertText.style.color = 'var(--text-muted)'; birthCertText.style.fontWeight = 'normal'; }
  const birthCertBadge = document.getElementById('birthCertBadge');
  if (birthCertBadge) { birthCertBadge.innerHTML = '<i class="fa-solid fa-paperclip"></i> ភ្ជាប់សំបុត្រកំណើត'; birthCertBadge.style.background = 'rgba(22, 163, 74, 0.12)'; birthCertBadge.style.color = '#16a34a'; }

  const degreeCertText = document.getElementById('degreeCertFileName');
  if (degreeCertText) { degreeCertText.textContent = 'ចុចទីនេះដើម្បីភ្ជាប់រូបថត ឬ ឯកសារ PDF'; degreeCertText.style.color = 'var(--text-muted)'; degreeCertText.style.fontWeight = 'normal'; }
  const degreeCertBadge = document.getElementById('degreeCertBadge');
  if (degreeCertBadge) { degreeCertBadge.innerHTML = '<i class="fa-solid fa-paperclip"></i> ភ្ជាប់សញ្ញាបត្រទី១២'; degreeCertBadge.style.background = 'rgba(139, 92, 246, 0.12)'; degreeCertBadge.style.color = '#8b5cf6'; }

  showToast(`ដាក់ពាក្យបានជោគជ័យ ! កូដសម្គាល់របស់អ្នកគឺ: ${newId}`, 'success');

  // Switch to Track Status View
  switchTab('track');
  const trackIn = document.getElementById('trackInput');
  if (trackIn) trackIn.value = newId;
  searchStatus();
}

// Search Application Status Logic
function searchStatus() {
  const trackIn = document.getElementById('trackInput');
  if (!trackIn) return;
  const query = trackIn.value.trim().toLowerCase();
  const container = document.getElementById('trackResultContainer');
  const notFound = document.getElementById('trackNotFound');

  if (!query) {
    showToast('សូមវាយបញ្ចូលកូដ ឬ លេខទូរស័ព្ទ!', 'error');
    return;
  }

  const match = studentsData.find(s => {
    const sId = (s.id || '').toLowerCase();
    const sPhone = (s.phone || '').replace(/\s+/g, '');
    const cleanQuery = query.replace(/\s+/g, '');
    return sId === query || sPhone === cleanQuery;
  });

  if (match) {
    if (container) container.style.display = 'block';
    if (notFound) notFound.style.display = 'none';
    currentViewingId = match.id;

    const resName = document.getElementById('resultStudentName');
    const resCode = document.getElementById('resultAppCode');
    const resPob = document.getElementById('resPob');
    const resEduLevel = document.getElementById('resEduLevel');
    const resGradYear = document.getElementById('resGradYear');
    const resGrade = document.getElementById('resGrade');
    const resShift = document.getElementById('resShift');
    const resDate = document.getElementById('resDate');
    const resNotes = document.getElementById('resAdminNotes');

    const nameKh = match.fullNameKh || 'គ្មានឈ្មោះ';
    const nameEn = match.fullNameEn || 'N/A';

    if (resName) resName.textContent = `${nameKh} (${nameEn})`;
    if (resCode) resCode.textContent = match.id || 'N/A';
    if (resPob) resPob.textContent = match.pob || 'N/A';
    if (resEduLevel) resEduLevel.textContent = match.educationLevel || 'N/A';
    if (resGradYear) resGradYear.textContent = match.gradYear || 'N/A';
    if (resGrade) resGrade.textContent = match.targetGrade || 'N/A';
    if (resShift) resShift.textContent = match.studyShift || 'N/A';
    if (resDate) resDate.textContent = match.appliedDate || 'N/A';
    if (resNotes) resNotes.textContent = match.adminNotes || 'គ្មានចំណាំ';

    // Status Badge & Timeline update
    const badgeEl = document.getElementById('resultStatusBadge');
    const progressBar = document.getElementById('timelineProgressBar');
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');

    if (step1) step1.className = 'timeline-step completed';

    if (match.status === 'បានអនុម័ត') {
      if (badgeEl) badgeEl.innerHTML = `<span class="badge badge-approved"><i class="fa-solid fa-circle-check"></i> បានអនុម័ត (Approved)</span>`;
      if (progressBar) progressBar.style.width = '100%';
      if (step2) step2.className = 'timeline-step completed';

      if (step3) {
        step3.className = 'timeline-step completed';
        const txt = step3.querySelector('.step-text');
        if (txt) txt.textContent = 'ទទួលបានការអនុម័ត';
      }
    } else if (match.status === 'បដិសេធ') {
      if (badgeEl) badgeEl.innerHTML = `<span class="badge badge-rejected"><i class="fa-solid fa-circle-xmark"></i> បដិសេធ (Rejected)</span>`;
      if (progressBar) progressBar.style.width = '100%';
      if (step2) step2.className = 'timeline-step completed';

      if (step3) {
        step3.className = 'timeline-step active';
        const icon = step3.querySelector('.step-icon');
        const txt = step3.querySelector('.step-text');
        if (icon) icon.innerHTML = '<i class="fa-solid fa-xmark" style="color:var(--danger)"></i>';
        if (txt) txt.textContent = 'មិនបានអនុម័ត';
      }
    } else {
      if (badgeEl) badgeEl.innerHTML = `<span class="badge badge-pending"><i class="fa-solid fa-clock"></i> រង់ចាំពិនិត្យ (Pending)</span>`;
      if (progressBar) progressBar.style.width = '50%';
      if (step2) step2.className = 'timeline-step active';

      if (step3) {
        step3.className = 'timeline-step';
        const txt = step3.querySelector('.step-text');
        if (txt) txt.textContent = 'រង់ចាំការអនុម័ត';
      }
    }
  } else {
    if (container) container.style.display = 'none';
    if (notFound) notFound.style.display = 'block';
  }
}

// Render Admin Dashboard Metrics
function renderDashboardMetrics() {
  const total = studentsData.length;
  const pending = studentsData.filter(s => s.status === 'រង់ចាំពិនិត្យ').length;
  const approved = studentsData.filter(s => s.status === 'បានអនុម័ត').length;
  const rejected = studentsData.filter(s => s.status === 'បដិសេធ').length;

  const mTotal = document.getElementById('metricTotal');
  const mPending = document.getElementById('metricPending');
  const mApproved = document.getElementById('metricApproved');
  const mRejected = document.getElementById('metricRejected');

  if (mTotal) mTotal.textContent = total;
  if (mPending) mPending.textContent = pending;
  if (mApproved) mApproved.textContent = approved;
  if (mRejected) mRejected.textContent = rejected;
}

// Render Visual Bar Charts
function renderCharts() {
  // Chart 1: Majors
  const majorCounts = {};

  studentsData.forEach(s => {
    const rawGrade = s.targetGrade || 'N/A';
    const key = rawGrade.includes(' (') ? rawGrade.split(' (')[0] : rawGrade;
    majorCounts[key] = (majorCounts[key] || 0) + 1;
  });

  const majorContainer = document.getElementById('majorChartContainer');
  const maxMajor = Math.max(...Object.values(majorCounts), 1);

  let majorHtml = '';

  for (const [name, count] of Object.entries(majorCounts)) {
    const heightPercent = Math.round((count / maxMajor) * 100);
    const displayName = name.length > 12 ? name.substring(0, 10) + '...' : name;

    majorHtml += `<div class="chart-bar-group">
      <div class="chart-bar-track">
        <div class="chart-bar-fill" style="height: ${heightPercent}%;" title="${count} នាក់"></div>
      </div>
      <div class="chart-bar-label">${displayName} (${count})</div>
    </div>`;
  }

  if (majorContainer) majorContainer.innerHTML = majorHtml || '<p style="color:var(--text-muted); margin:auto;">គ្មានទិន្នន័យ</p>';

  // Chart 2: Shifts
  const shiftCounts = {};

  studentsData.forEach(s => {
    const rawShift = s.studyShift || 'N/A';
    const key = rawShift.includes(' (') ? rawShift.split(' (')[0] : rawShift;
    shiftCounts[key] = (shiftCounts[key] || 0) + 1;
  });

  const shiftContainer = document.getElementById('shiftChartContainer');
  const maxShift = Math.max(...Object.values(shiftCounts), 1);

  let shiftHtml = '';

  for (const [name, count] of Object.entries(shiftCounts)) {
    const heightPercent = Math.round((count / maxShift) * 100);

    shiftHtml += `<div class="chart-bar-group">
      <div class="chart-bar-track">
        <div class="chart-bar-fill" style="height: ${heightPercent}%; background: linear-gradient(to top, var(--secondary), #2dd4bf);" title="${count} នាក់"></div>
      </div>
      <div class="chart-bar-label">${name} (${count})</div>
    </div>`;
  }

  if (shiftContainer) shiftContainer.innerHTML = shiftHtml || '<p style="color:var(--text-muted); margin:auto;">គ្មានទិន្នន័យ</p>';
}

// Pagination State & Data Table Rendering
let currentPage = 1;
let pageSize = 25;
let searchDebounceTimer = null;

function onSearchInput() {
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(() => {
    currentPage = 1;
    renderAdminTable();
  }, 180);
}

function onFilterChange() {
  currentPage = 1;
  renderAdminTable();
}

function changePageSize(val) {
  pageSize = parseInt(val, 10) || 25;
  currentPage = 1;
  renderAdminTable();
}

function goToPage(page) {
  currentPage = page;
  renderAdminTable();
}

// Render Admin Data Table with High Performance Pagination
function renderAdminTable() {
  const tbody = document.getElementById('studentTableBody');
  if (!tbody) return;

  const searchVal = (document.getElementById('adminSearchInput')?.value || '').trim().toLowerCase();
  const statusVal = document.getElementById('statusFilter')?.value || 'ALL';
  const shiftVal = document.getElementById('shiftFilter')?.value || 'ALL';

  const filtered = studentsData.filter(s => {
    const matchSearch = (s.fullNameKh || '').toLowerCase().includes(searchVal) ||
      (s.fullNameEn || '').toLowerCase().includes(searchVal) ||
      (s.id || '').toLowerCase().includes(searchVal) ||
      (s.phone || '').includes(searchVal) ||
      (s.pob || '').toLowerCase().includes(searchVal) ||
      (s.address || '').toLowerCase().includes(searchVal);

    const matchStatus = statusVal === 'ALL' || s.status === statusVal;
    const matchShift = shiftVal === 'ALL' || s.studyShift === shiftVal;

    return matchSearch && matchStatus && matchShift;
  });

  const totalFiltered = filtered.length;
  const totalPages = Math.ceil(totalFiltered / pageSize) || 1;

  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalFiltered);
  const pageItems = filtered.slice(startIndex, endIndex);

  // Render Pagination Summary Text
  const summaryEl = document.getElementById('paginationSummary');
  if (summaryEl) {
    if (totalFiltered === 0) {
      summaryEl.textContent = 'បង្ហាញទិន្នន័យ 0 នៃសរុប 0 នាក់';
    } else {
      summaryEl.textContent = `បង្ហាញទិន្នន័យ ${startIndex + 1} - ${endIndex} នៃសរុប ${totalFiltered.toLocaleString()} នាក់ (ទំព័រ ${currentPage}/${totalPages})`;
    }
  }

  // Render Pagination Control Buttons
  renderPaginationButtons(totalPages);

  if (pageItems.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 2rem; color: var(--text-muted);"><i class="fa-solid fa-inbox" style="font-size: 2rem; display:block; margin-bottom:0.5rem;"></i>មិនមានទិន្នន័យស្របតាមការស្វែងរកឡើយ</td></tr>`;
    return;
  }

  tbody.innerHTML = pageItems.map(s => {
    let badgeClass = 'badge-pending';
    if (s.status === 'បានអនុម័ត') badgeClass = 'badge-approved';
    if (s.status === 'បដិសេធ') badgeClass = 'badge-rejected';

    const rawShift = s.studyShift || 'N/A';
    const shortShift = rawShift.includes(' (') ? rawShift.split(' (')[0] : rawShift;
    const photoUrl = s.photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';
    const nameKh = s.fullNameKh || 'គ្មានឈ្មោះ';

    return `<tr>
      <td>
        <div class="student-cell">
          <img src="${photoUrl}" class="student-avatar" alt="${nameKh}">
          <div class="student-meta">
            <span class="student-name">${nameKh}</span>
            <span class="student-code">${s.id || ''}</span>
          </div>
        </div>
      </td>
      <td>${s.gender || 'N/A'}</td>
      <td>${s.phone || 'N/A'}</td>
      <td><strong style="font-size:0.85rem;">${s.targetGrade || 'N/A'}</strong></td>
      <td><span style="font-size:0.85rem; color:var(--text-muted);">${shortShift}</span></td>
      <td>${s.appliedDate || 'N/A'}</td>
      <td><span class="badge ${badgeClass}">${s.status || 'រង់ចាំពិនិត្យ'}</span></td>
      <td style="text-align: right;">
        <div class="action-btn-group" style="justify-content: flex-end;">
          <button class="btn btn-secondary btn-sm" onclick="openDetailModal('${s.id}')" title="មើលលម្អិត & កែប្រែ">
            <i class="fa-solid fa-eye"></i>
          </button>
          <button class="btn btn-success btn-sm" onclick="quickUpdateStatus('${s.id}', 'បានអនុម័ត')" title="អនុម័ត">
            <i class="fa-solid fa-check"></i>
          </button>
          <button class="btn btn-danger btn-sm" onclick="quickUpdateStatus('${s.id}', 'បដិសេធ')" title="បដិសេធ">
            <i class="fa-solid fa-xmark"></i>
          </button>
          <button class="btn btn-secondary btn-sm" onclick="deleteStudent('${s.id}')" title="លុបទិន្នន័យ" style="color:var(--danger);">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

function renderPaginationButtons(totalPages) {
  const container = document.getElementById('paginationButtons');
  if (!container) return;

  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  let html = '';

  // Previous Button
  html += `<button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="goToPage(${currentPage - 1})" title="ទំព័រមុន"><i class="fa-solid fa-chevron-left"></i></button>`;

  // Page Numbers logic
  const maxVisiblePages = 5;
  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  if (endPage - startPage < maxVisiblePages - 1) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  if (startPage > 1) {
    html += `<button class="page-btn" onclick="goToPage(1)">1</button>`;
    if (startPage > 2) html += `<span style="padding:0 0.2rem; color:var(--text-muted);">...</span>`;
  }

  for (let p = startPage; p <= endPage; p++) {
    html += `<button class="page-btn ${p === currentPage ? 'active' : ''}" onclick="goToPage(${p})">${p}</button>`;
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) html += `<span style="padding:0 0.2rem; color:var(--text-muted);">...</span>`;
    html += `<button class="page-btn" onclick="goToPage(${totalPages})">${totalPages}</button>`;
  }

  // Next Button
  html += `<button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="goToPage(${currentPage + 1})" title="ទំព័របន្ទាប់"><i class="fa-solid fa-chevron-right"></i></button>`;

  container.innerHTML = html;
}

// Quick Status Update
function quickUpdateStatus(id, newStatus) {
  const student = studentsData.find(s => s.id === id);

  if (student) {
    student.status = newStatus;
    saveData();
    renderAdminTable();
    renderDashboardMetrics();
    renderCharts();

    showToast(`បានប្តូរស្ថានភាពរបស់ ${student.fullNameKh || 'សិស្ស'} ទៅជា "${newStatus}" !`, 'success');
  }
}

// Delete Student
function deleteStudent(id) {
  const student = studentsData.find(s => s.id === id);

  if (student && confirm(`តើអ្នកពិតជាចង់លុបទិន្នន័យពាក្យសុំរបស់ ${student.fullNameKh || 'សិស្ស'} ឬ?`)) {
    studentsData = studentsData.filter(s => s.id !== id);
    saveData();
    renderAdminTable();
    renderDashboardMetrics();
    renderCharts();
    showToast('បានលុបទិន្នន័យជោគជ័យ!', 'info');
  }
}

// Open Detail Modal & Printable Slip
function openDetailModal(id) {
  const s = studentsData.find(st => st.id === id);
  if (!s) return;

  currentViewingId = s.id;
  const modal = document.getElementById('detailModal');
  const content = document.getElementById('modalDetailContent');
  if (!modal || !content) return;

  let badgeClass = 'badge-pending';
  if (s.status === 'បានអនុម័ត') badgeClass = 'badge-approved';
  if (s.status === 'បដិសេធ') badgeClass = 'badge-rejected';

  const photoUrl = s.photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';
  const nameKh = s.fullNameKh || 'គ្មានឈ្មោះ';
  const nameEn = s.fullNameEn || 'N/A';

  content.innerHTML = `<!-- Printable Admission Receipt -->
  <div class="admission-slip">
    <div class="slip-header">
      <h2>វិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនសៀមរាប</h2>
      <p>ប័ណ្ណទទួលពាក្យសុំចុះឈ្មោះចូលរៀន (Official Admission Slip)</p>
    </div>
    <div style="display: flex; gap: 1.5rem; margin-bottom: 1.5rem; align-items: center;">
      <img src="${photoUrl}" style="width: 100px; height: 120px; object-fit: cover; border-radius: 8px; border: 1px solid #cbd5e1;">
      <div style="flex: 1;">
        <h3 style="font-size: 1.3rem; color:#0f172a; margin-bottom: 0.2rem;">${nameKh}</h3>
        <p style="font-size: 0.95rem; color:#475569; font-weight:700; font-family: monospace;">LATIN NAME: ${nameEn}</p>
        <div style="margin-top: 0.5rem;">
          <strong>កូដសម្គាល់៖</strong> <span style="color:var(--primary); font-weight:700; font-family:monospace; font-size:1.1rem;">${s.id || ''}</span>
        </div>
        <div style="margin-top: 0.3rem;">
          <strong>ស្ថានភាព៖</strong> <span class="badge ${badgeClass}">${s.status || 'រង់ចាំពិនិត្យ'}</span>
        </div>
      </div>
    </div>
    <div class="slip-details-grid">
      <div class="slip-field"><span class="slip-label">ភេទ (Gender):</span><span class="slip-value">${s.gender || 'N/A'}</span></div>
      <div class="slip-field"><span class="slip-label">ថ្ងៃខែឆ្នាំកំណើត:</span><span class="slip-value">${s.dob || 'N/A'}</span></div>
      <div class="slip-field"><span class="slip-label">ទីកន្លែងកំណើត:</span><span class="slip-value">${s.pob || 'N/A'}</span></div>
      <div class="slip-field"><span class="slip-label">កម្រិតវប្បធម៌:</span><span class="slip-value">${s.educationLevel || 'N/A'}</span></div>
      <div class="slip-field"><span class="slip-label">ឆ្នាំបញ្ចប់ទី១២:</span><span class="slip-value">${s.gradYear || 'N/A'}</span></div>
      <div class="slip-field"><span class="slip-label">លេខទូរស័ព្ទសិស្ស:</span><span class="slip-value">${s.phone || 'N/A'}</span></div>
      <div class="slip-field"><span class="slip-label">អ៊ីមែល:</span><span class="slip-value">${s.email || 'N/A'}</span></div>
      <div class="slip-field"><span class="slip-label">កម្រិត / ជំនាញជ្រើសរើស:</span><span class="slip-value">${s.targetGrade || 'N/A'}</span></div>
      <div class="slip-field"><span class="slip-label">វេនសិក្សា:</span><span class="slip-value">${s.studyShift || 'N/A'}</span></div>
      <div class="slip-field"><span class="slip-label">ឈ្មោះអាណាព្យាបាល:</span><span class="slip-value">${s.guardianName || 'N/A'} (${s.guardianPhone || 'N/A'})</span></div>
      <div class="slip-field"><span class="slip-label">ថ្ងៃដាក់ពាក្យ:</span><span class="slip-value">${s.appliedDate || 'N/A'}</span></div>
    </div>
    <div style="margin-bottom: 1rem; font-size: 0.9rem;">
      <span class="slip-label">អាសយដ្ឋាន៖</span>
      <div class="slip-value">${s.address || 'N/A'}</div>
    </div>
    <div class="slip-footer">
      <div class="qr-placeholder">
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(s.id || 'N/A')}" alt="QR Code">
      </div>
      <div class="signature-box">
        <div class="signature-line"></div>
        <span style="font-size:0.8rem; color:#475569; font-weight:600;">ហត្ថលេខា និង ត្រាប្រធានសាលា</span>
      </div>
    </div>
  </div>
  <!-- Admin Status Edit Section (No Print) -->
  <div class="no-print" style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--border-color);">
    <h4 style="font-size: 0.95rem; margin-bottom: 0.75rem;"><i class="fa-solid fa-sliders"></i> កែប្រែស្ថានភាព & កត់ចំណាំ Admin:</h4>
    <div style="display: flex; gap: 0.75rem; margin-bottom: 0.75rem;">
      <select class="form-control" id="modalStatusSelect" style="width: auto;">
        <option value="រង់ចាំពិនិត្យ" ${s.status === 'រង់ចាំពិនិត្យ' ? 'selected' : ''}>រង់ចាំពិនិត្យ (Pending)</option>
        <option value="បានអនុម័ត" ${s.status === 'បានអនុម័ត' ? 'selected' : ''}>បានអនុម័ត (Approved)</option>
        <option value="បដិសេធ" ${s.status === 'បដិសេធ' ? 'selected' : ''}>បដិសេធ (Rejected)</option>
      </select>
      <button class="btn btn-primary btn-sm" onclick="saveModalStatus()"><i class="fa-solid fa-floppy-disk"></i> រក្សាទុក</button>
    </div>
    <div class="form-group">
      <label class="form-label" style="font-size:0.85rem;">ចំណាំពី Admin (Admin Notes):</label>
      <textarea class="form-control" id="modalAdminNotes" style="min-height:60px;">${s.adminNotes || ''}</textarea>
    </div>
  </div>`;

  modal.classList.add('active');
}

function saveModalStatus() {
  if (!currentViewingId) return;
  const s = studentsData.find(st => st.id === currentViewingId);

  if (s) {
    const sel = document.getElementById('modalStatusSelect');
    const notes = document.getElementById('modalAdminNotes');
    if (sel) s.status = sel.value;
    if (notes) s.adminNotes = notes.value.trim();
    saveData();
    renderAdminTable();
    renderDashboardMetrics();
    renderCharts();
    closeModal();
    showToast('បានកែប្រែទិន្នន័យជោគជ័យ!', 'success');
  }
}

function closeModal() {
  const modal = document.getElementById('detailModal');
  if (modal) modal.classList.remove('active');
}

function printCurrentSlip() {
  if (currentViewingId) {
    openDetailModal(currentViewingId);

    setTimeout(() => {
      window.print();
    }, 300);
  }
}

// Export to CSV Function
function exportToCSV() {
  if (studentsData.length === 0) {
    showToast('គ្មានទិន្នន័យសម្រាប់ Export ទេ!', 'error');
    return;
  }

  const headers = [
    'ID',
    'Full Name (Khmer)',
    'Full Name (English)',
    'Gender',
    'DOB',
    'Place of Birth',
    'Education Level',
    'Grade 12 Grad Year',
    'Phone',
    'Email',
    'Major/Grade',
    'Shift',
    'Guardian Name',
    'Guardian Phone',
    'Applied Date',
    'Status',
    'Notes'
  ];

  const rows = studentsData.map(s => [
    `"${s.id || ''}"`,
    `"${s.fullNameKh || ''}"`,
    `"${s.fullNameEn || ''}"`,
    `"${s.gender || ''}"`,
    `"${s.dob || ''}"`,
    `"${s.pob || ''}"`,
    `"${s.educationLevel || ''}"`,
    `"${s.gradYear || ''}"`,
    `"${s.phone || ''}"`,
    `"${s.email || ''}"`,
    `"${s.targetGrade || ''}"`,
    `"${s.studyShift || ''}"`,
    `"${s.guardianName || ''}"`,
    `"${s.guardianPhone || ''}"`,
    `"${s.appliedDate || ''}"`,
    `"${s.status || ''}"`,
    `"${(s.adminNotes || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const downloadLink = document.createElement('a');
  downloadLink.setAttribute('href', url);
  downloadLink.setAttribute('download', `student_admissions_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);

  showToast('បានទាញយក CSV File រួចរាល់!', 'success');
}

// Toast Notifications
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  let icon = 'fa-info-circle';
  if (type === 'success') icon = 'fa-circle-check';
  if (type === 'error') icon = 'fa-circle-exclamation';

  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Load Data & Initialize App on Startup
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initProvinces();
  initPobProvinces();
  loadData();
  renderAdminTable();
  renderDashboardMetrics();
  renderCharts();

  const form = document.getElementById('admissionForm');
  if (form) {
    form.addEventListener('reset', () => {
      setTimeout(() => {
        const photoElem = document.getElementById('photoPreview');
        if (photoElem) photoElem.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';

        const idCardText = document.getElementById('idCardFileName');
        if (idCardText) { idCardText.textContent = 'រូបថត ឬ ឯកសារ PDF'; idCardText.style.color = 'var(--text-muted)'; idCardText.style.fontWeight = 'normal'; }
        const idCardBadge = document.getElementById('idCardBadge');
        if (idCardBadge) { idCardBadge.innerHTML = '<i class="fa-solid fa-paperclip"></i> ភ្ជាប់អត្តសញ្ញាណប័ណ្ណ'; idCardBadge.style.background = 'rgba(2, 132, 199, 0.12)'; idCardBadge.style.color = '#0284c7'; }

        const birthCertText = document.getElementById('birthCertFileName');
        if (birthCertText) { birthCertText.textContent = 'រូបថត ឬ ឯកសារ PDF'; birthCertText.style.color = 'var(--text-muted)'; birthCertText.style.fontWeight = 'normal'; }
        const birthCertBadge = document.getElementById('birthCertBadge');
        if (birthCertBadge) { birthCertBadge.innerHTML = '<i class="fa-solid fa-paperclip"></i> ភ្ជាប់សំបុត្រកំណើត'; birthCertBadge.style.background = 'rgba(22, 163, 74, 0.12)'; birthCertBadge.style.color = '#16a34a'; }

        const degreeCertText = document.getElementById('degreeCertFileName');
        if (degreeCertText) { degreeCertText.textContent = 'រូបថត ឬ ឯកសារ PDF'; degreeCertText.style.color = 'var(--text-muted)'; degreeCertText.style.fontWeight = 'normal'; }
        const degreeCertBadge = document.getElementById('degreeCertBadge');
        if (degreeCertBadge) { degreeCertBadge.innerHTML = '<i class="fa-solid fa-paperclip"></i> ភ្ជាប់សញ្ញាបត្រទី១២'; degreeCertBadge.style.background = 'rgba(139, 92, 246, 0.12)'; degreeCertBadge.style.color = '#8b5cf6'; }
      }, 0);
    });
  }
});