export interface DepartmentItem {
  id: 'noorani' | 'ebtedayee' | 'hifz';
  index: string;
  title: string;
  classes: string;
  board: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface ScheduleRow {
  id: 'play-nursery' | 'one-eight' | 'hifz';
  classGroup: string;
  morningTime: string;
  breakLabel: string;
  afternoonTime: string;
  note: string;
}

export interface AdmissionDoc {
  id: string;
  title: string;
  detail: string;
}

export interface CampusInfo {
  id: 'campus-1' | 'campus-2';
  code: string;
  name: string;
  address: string;
  floors: string;
  area: string;
  facilities: string;
}

export const MADRASAH_INFO = {
  nameBn: 'মারকাজুত তামরীন মাদরাসা চট্টগ্রাম',
  shortName: 'মারকাজুত তামরীন',
  nameEn: 'Markajut Tamrin Madrasah Chattogram',
  slogan: 'একটি আদর্শ জাতি গঠনে',
  established: '২০২০',
  founderTitle: 'প্রতিষ্ঠাতা পরিচালক',
  founderName: 'হাফেজ মাওলানা আব্দুল্লাহ আল মামুন',
  modes: ['আবাসিক', 'অনাবাসিক', 'ডে-কেয়ার'],
  contacts: {
    directorPhone: '01864-354212',
    directorWhatsapp: '8801864354212',
    officePhone: '01616-238381',
    officeWhatsapp: '8801616238381',
    email: 'furhadul87@gmail.com',
    facebookName: 'Abdullah al mamun',
    madrasahFacebookUrl:
      'https://www.facebook.com/profile.php?id=61584362054943',
    directorFacebookUrl: 'https://www.facebook.com/sanim.sanim.1044',
  },
  logoUrl:
    'https://res.cloudinary.com/vgmdtwb8/image/upload/v1796745215/WhatsApp_Image_2026-12-08_at_9.47.04_PM.jpg',
  directorPhotoUrl:
    'https://res.cloudinary.com/vgmdtwb8/image/upload/v1796745225/WhatsApp_Image_2026-12-08_at_9.52.49_PM.jpg',
  designer: {
    nameEn: 'Mostafizur Rahman',
    nameBn: 'মোস্তাফিজুর রহমান',
    roleEn: 'Teacher, Markajut Tamrin Madrasah',
    roleBn: 'শিক্ষক, অত্র মাদরাসা',
    phone: '01408440180',
    whatsapp: '8801408440180',
    photoUrl:
      'https://res.cloudinary.com/vgmdtwb8/image/upload/c_fill,g_face,w_320,h_320,q_95,f_auto/v1797002378/WhatsApp_Image_2026-12-11_at_9.18.17_PM.jpg',
  },
};

export function buildWhatsAppUrl(phoneIntl: string, message: string): string {
  return `https://wa.me/${phoneIntl}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_madrasah_quran_1796657356368.jpg',
  alt: 'মারকাজুত তামরীন মাদরাসার শান্তিপূর্ণ শ্রেণিকক্ষে শিক্ষার্থীরা কাঠের রেহালে পবিত্র কুরআন তিলাওয়াত করছে',
};

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'noorani',
    index: '০১',
    title: 'নূরানী বিভাগ',
    classes: 'প্লে থেকে ৩য় শ্রেণি পর্যন্ত',
    board: 'নূরানী তালীমুল কুরআন বোর্ড চট্টগ্রাম কর্তৃক পরিচালিত',
    summary:
      'শিশুবয়স থেকেই মাখরাজ ও তাজবীদসহ বিশুদ্ধ কুরআন তিলাওয়াতের হাতেখড়ি, মাসনুন দোয়া ও আমল শিক্ষার পাশাপাশি বাংলা, ইংরেজি ও গণিতের দৃঢ় বুনিয়াদ।',
    highlights: [
      'নূরানী কায়দা ও মাশকের মাধ্যমে বিশুদ্ধ উচ্চারণ',
      'প্লে থেকে ৩য় শ্রেণি পর্যন্ত ধাপে ধাপে সাধারণ শিক্ষা',
      'হাতের লেখা ও নৈতিক আদব-কায়দার নিয়মিত অনুশীলন',
    ],
    image:
      'https://res.cloudinary.com/vgmdtwb8/image/upload/v1796827284/WhatsApp_Image_2026-12-09_at_8.29.20_PM.jpg',
    imageAlt: 'নূরানী কায়দা ও পবিত্র কুরআন পাঠের শ্রেণিকক্ষ ও শিক্ষার্থীরা',
    featured: true,
  },
  {
    id: 'ebtedayee',
    index: '০২',
    title: 'ইবতেদায়ী ও দাখিল বিভাগ',
    classes: '৪র্থ শ্রেণি থেকে ৯ম (দাখিল ১ম) · পর্যায়ক্রমে ১০ম শ্রেণি',
    board: 'বাংলাদেশ মাদরাসা শিক্ষাবোর্ড ঢাকা কর্তৃক পরিচালিত',
    summary:
      'ইবতেদায়ী ৪র্থ–৫ম শ্রেণি থেকে দাখিল ১ম/৯ম শ্রেণি (পর্যায়ক্রমে ১০ম শ্রেণি) পর্যন্ত সরকারি বোর্ড কারিকুলাম অনুযায়ী আরবি, কুরআন-হাদিস ও আধুনিক সাধারণ বিষয়ে পাঠদান।',
    highlights: [
      'বোর্ড সিলেবাস অনুসারে বিষয়ভিত্তিক নিয়মিত পাঠদান',
      'অতিরিক্ত বিকেল কোচিংয়ে দুর্বল শিক্ষার্থীদের বিশেষ যত্ন',
      'সাপ্তাহিক ও মাসিক মূল্যায়ন পরীক্ষার মাধ্যমে অগ্রগতি যাচাই',
    ],
    image:
      'https://res.cloudinary.com/vgmdtwb8/image/upload/v1797001063/WhatsApp_Image_2026-12-11_at_8.43.22_PM.jpg',
    imageAlt: 'ইবতেদায়ী ও দাখিল বিভাগের শ্রেণিকক্ষ ও পাঠদান কার্যক্রম',
  },
  {
    id: 'hifz',
    index: '০৩',
    title: 'স্বতন্ত্র আদর্শ হিফজুল কুরআন বিভাগ',
    classes: 'নাজেরা ও পূর্ণাঙ্গ হিফজ',
    board: 'হুফফাজুল কুরআন ফাউন্ডেশন বাংলাদেশ কর্তৃক পরিচালিত',
    summary:
      'জাতীয় ও আন্তর্জাতিক মানের হাফেজ গড়ে তুলতে তাজবীদ, লাহান ও হুফফাজুল কুরআন ফাউন্ডেশনের নির্ধারিত পদ্ধতিতে সবক, সাতসবক ও আমুখতার নিবিড় তত্ত্বাবধান।',
    highlights: [
      'প্রথমে সহীহ নাজেরা সম্পন্ন করে হিফজ শুরু',
      'সবক, সাতসবক ও আমুখতার দৈনিক নির্ধারিত রুটিন',
      'আবাসিক পরিবেশে অভিজ্ঞ হাফেজ উস্তাদদের সার্বক্ষণিক তদারকি',
    ],
    image:
      'https://res.cloudinary.com/vgmdtwb8/image/upload/v1796827039/WhatsApp_Image_2026-12-03_at_8.36.00_PM.jpg',
    imageAlt: 'স্বতন্ত্র আদর্শ হিফজুল কুরআন বিভাগের শান্ত অধ্যয়ন কক্ষ ও শিক্ষার্থী',
    featured: true,
  },
];

export const CAMPUS_FACILITIES = [
  {
    index: 'ক',
    title: 'সার্বক্ষণিক CCTV দ্বারা তদারকি',
    description:
      'প্রতিটি শ্রেণিকক্ষ, করিডোর ও প্রবেশপথ সার্বক্ষণিক ক্লোজড সার্কিট ক্যামেরার মাধ্যমে পর্যবেক্ষণ করা হয়, যাতে শিক্ষার্থীদের নিরাপত্তা ও শৃঙ্খলা নিশ্চিত থাকে।',
  },
  {
    index: 'খ',
    title: 'ডিজিটাল ডিভাইসে হাজিরা নিশ্চিত',
    description:
      'অত্যাধুনিক ডিজিটাল ডিভাইসের মাধ্যমে শিক্ষার্থীদের মাদরাসায় প্রবেশ ও প্রস্থানের সঠিক উপস্থিতি রেকর্ড ও তদারকি করা হয়।',
  },
  {
    index: 'গ',
    title: 'আবাসিক · অনাবাসিক · ডে-কেয়ার',
    description:
      'অভিভাবকদের সুবিধার্থে পূর্ণাঙ্গ আবাসিক ছাত্রাবাস, নিয়মিত অনাবাসিক শাখা এবং কর্মজীবী অভিভাবকদের সন্তানদের জন্য নিরাপদ ডে-কেয়ার ব্যবস্থা রয়েছে।',
  },
];

export const SCHEDULE_ROWS: ScheduleRow[] = [
  {
    id: 'play-nursery',
    classGroup: 'প্লে – নার্সারি',
    morningTime: 'সকাল ৮:০০ – ১১:০০',
    breakLabel: 'নামাজ ও খাবার বিরতি',
    afternoonTime: 'বিকেল ৪:০০ – ৭:০০ (কোচিং)',
    note: 'শিশুদের উপযোগী আনন্দদায়ক পরিবেশে প্রাতঃকালীন পাঠদান ও বিকেলে বিশেষ অনুশীলন।',
  },
  {
    id: 'one-eight',
    classGroup: '১ম – ৮ম (ও দাখিল)',
    morningTime: 'সকাল ৮:০০ – ১:০০',
    breakLabel: 'নামাজ ও খাবার বিরতি',
    afternoonTime: 'বিকেল ৪:০০ – ৭:০০ (কোচিং)',
    note: 'দুপুরের বিরতি পর্যন্ত মূল শ্রেণি পাঠদান এবং বিকেলে বিষয়ভিত্তিক কোচিং ও বাড়ির কাজ তদারকি।',
  },
  {
    id: 'hifz',
    classGroup: 'স্বতন্ত্র হিফজুল কুরআন',
    morningTime: 'আবাসিক সূচি অনুযায়ী',
    breakLabel: 'নামাজ, খাবার ও বিশ্রাম বিরতি',
    afternoonTime: 'আবাসিক সূচি অনুযায়ী (ফজর – এশা)',
    note: 'ফজর থেকে এশা পর্যন্ত সবক, সাতসবক, আমুখতা ও প্রয়োজনীয় সাধারণ শিক্ষার সমন্বিত আবাসিক সূচি।',
  },
];

export const ADMISSION_DOCUMENTS: AdmissionDoc[] = [
  {
    id: 'student-photo',
    title: 'শিক্ষার্থীর ৩ কপি পাসপোর্ট সাইজের ছবি',
    detail: 'সদ্য তোলা স্পষ্ট রঙিন পাসপোর্ট সাইজের ছবি।',
  },
  {
    id: 'birth-cert',
    title: 'শিক্ষার্থীর জন্মনিবন্ধন সনদের কপি',
    detail: 'অনলাইন/ডিজিটাল জন্মনিবন্ধন সনদের স্পষ্ট ফটোকপি।',
  },
  {
    id: 'guardian-photo',
    title: '২ জন অভিভাবকের ২ কপি করে ছবি',
    detail: 'মাতা-পিতা বা বৈধ ২ জন অভিভাবকের পাসপোর্ট সাইজের ছবি।',
  },
  {
    id: 'guardian-nid',
    title: 'অভিভাবকের জাতীয় পরিচয়পত্রের ফটোকপি',
    detail: 'উক্ত ২ জন অভিভাবকের জাতীয় পরিচয়পত্রের (NID) স্পষ্ট ফটোকপি।',
  },
];

export const CAMPUSES: CampusInfo[] = [
  {
    id: 'campus-1',
    code: 'ক্যাম্পাস – ০১',
    name: 'বাইতুল জান্নাত জামে মসজিদ কমপ্লেক্স',
    floors: '২য় – ৬ষ্ঠ তলা',
    address: 'বাইতুল জান্নাত জামে মসজিদ, ২য়–৬ষ্ঠ তলা',
    area: 'ইপিজেড, চট্টগ্রাম',
    facilities: 'নূরানী, হিফজ ও আবাসিক ব্যবস্থাপনা',
  },
  {
    id: 'campus-2',
    code: 'ক্যাম্পাস – ০২',
    name: 'ওয়াদুদ মঞ্জিল–২ ভবন',
    floors: 'নিচ তলা ও ৬ষ্ঠ তলা',
    address: 'ওয়াদুদ মঞ্জিল-২ (নিচ তলা ও ৬ষ্ঠ তলা), আকমল আলী রোড',
    area: 'ইপিজেড, চট্টগ্রাম',
    facilities: 'ইবতেদায়ী, দাখিল, অনাবাসিক ও ডে-কেয়ার শাখা',
  },
];
