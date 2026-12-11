import {useEffect, useState, type FormEvent} from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  History,
  MessageCircle,
  PhoneCall,
  Printer,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  ADMISSION_DOCUMENTS,
  MADRASAH_INFO,
  buildWhatsAppUrl,
} from '../data/madrasahData';
import {MadrasahLogo} from './MadrasahLogo';

interface FormState {
  studentName: string;
  fatherName: string;
  guardianPhone: string;
  address: string;
  department: string;
  mode: string;
  campus: string;
}

interface SavedApplication extends FormState {
  applicationId: string;
  submittedAtLabel: string;
  docsReadyCount: number;
}

const STORAGE_KEY = 'mtm_saved_applications_v1';

const INITIAL_FORM: FormState = {
  studentName: '',
  fatherName: '',
  guardianPhone: '',
  address: '',
  department: 'নূরানী বিভাগ (প্লে – ৩য় শ্রেণি)',
  mode: 'আবাসিক',
  campus: 'ক্যাম্পাস-১ (বাইতুল জান্নাত জামে মসজিদ)',
};

const DEPARTMENT_OPTIONS = [
  'নূরানী বিভাগ (প্লে – নার্সারি)',
  'নূরানী বিভাগ (প্লে – ৩য় শ্রেণি)',
  'ইবতেদায়ী বিভাগ (৪র্থ – ৫ম শ্রেণি)',
  'দাখিল বিভাগ (৬ষ্ঠ – ৯ম শ্রেণি)',
  'স্বতন্ত্র আদর্শ হিফজুল কুরআন (নাজেরা)',
  'স্বতন্ত্র আদর্শ হিফজুল কুরআন (হিফজ)',
];

function generateApplicationId(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `MTM-2026-${randomPart}`;
}

function formatBengaliDateTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('bn-BD', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  } catch {
    return date.toLocaleString();
  }
}

function formatWhatsAppAdmissionText(app: SavedApplication): string {
  return [
    `*আসসালামু আলাইকুম — ${MADRASAH_INFO.nameBn}*`,
    `অনলাইন প্রাথমিক ভর্তি আবেদন`,
    `------------------------`,
    `আবেদন নং: ${app.applicationId}`,
    `তারিখ: ${app.submittedAtLabel}`,
    `শিক্ষার্থীর নাম: ${app.studentName}`,
    `পিতা/অভিভাবকের নাম: ${app.fatherName}`,
    `অভিভাবকের মোবাইল: ${app.guardianPhone}`,
    app.address ? `বর্তমান ঠিকানা: ${app.address}` : '',
    `কাঙ্ক্ষিত বিভাগ: ${app.department}`,
    `আবাসন ব্যবস্থা: ${app.mode}`,
    `পছন্দের ক্যাম্পাস: ${app.campus}`,
    `প্রস্তুত কাগজপত্র: ${app.docsReadyCount}/${ADMISSION_DOCUMENTS.length}টি`,
    `------------------------`,
    `প্রয়োজনীয় কাগজপত্রসহ সাক্ষাৎকারের সময় জানার অনুরোধ রইল।`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function AdmissionSection() {
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [activeReceipt, setActiveReceipt] = useState<SavedApplication | null>(
    null,
  );
  const [savedApps, setSavedApps] = useState<SavedApplication[]>([]);
  const [showSavedList, setShowSavedList] = useState(false);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedApplication[];
        if (Array.isArray(parsed)) {
          setSavedApps(parsed);
        }
      }
    } catch {
      // Ignore storage parsing errors
    }
  }, []);

  useEffect(() => {
    const handleAfterPrint = () => {
      document.body.classList.remove('printing-receipt');
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('afterprint', handleAfterPrint);
      document.body.classList.remove('printing-receipt');
    };
  }, []);

  const persistApplications = (nextList: SavedApplication[]) => {
    setSavedApps(nextList);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore quota/storage restrictions
    }
  };

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) => ({...prev, [id]: !prev[id]}));
  };

  const completedCount = ADMISSION_DOCUMENTS.filter(
    (doc) => checkedDocs[doc.id],
  ).length;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedStudent = form.studentName.trim();
    const trimmedFather = form.fatherName.trim();
    const cleanedPhone = form.guardianPhone.replace(/[\s-]/g, '');

    if (trimmedStudent.length < 2) {
      setErrorMsg('অনুগ্রহ করে শিক্ষার্থীর সঠিক নাম লিখুন।');
      return;
    }

    if (trimmedFather.length < 2) {
      setErrorMsg('অনুগ্রহ করে পিতা বা অভিভাবকের নাম লিখুন।');
      return;
    }

    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanedPhone)) {
      setErrorMsg(
        'অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 018XXXXXXXX)।',
      );
      return;
    }

    const newApplication: SavedApplication = {
      ...form,
      studentName: trimmedStudent,
      fatherName: trimmedFather,
      guardianPhone: cleanedPhone,
      address: form.address.trim(),
      applicationId: generateApplicationId(),
      submittedAtLabel: formatBengaliDateTime(new Date()),
      docsReadyCount: completedCount,
    };

    const updated = [newApplication, ...savedApps].slice(0, 10);
    persistApplications(updated);
    setErrorMsg('');
    setActiveReceipt(newApplication);
  };

  const handlePrintReceipt = () => {
    document.body.classList.add('printing-receipt');
    window.print();
    window.setTimeout(() => {
      document.body.classList.remove('printing-receipt');
    }, 1000);
  };

  const handleCopyApplication = async () => {
    if (!activeReceipt) return;
    try {
      await navigator.clipboard.writeText(
        formatWhatsAppAdmissionText(activeReceipt),
      );
      setCopiedReceipt(true);
      window.setTimeout(() => setCopiedReceipt(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDeleteSaved = (applicationId: string) => {
    const next = savedApps.filter((a) => a.applicationId !== applicationId);
    persistApplications(next);
    if (activeReceipt?.applicationId === applicationId) {
      setActiveReceipt(null);
    }
  };

  const whatsappMessage = activeReceipt
    ? formatWhatsAppAdmissionText(activeReceipt)
    : '';

  return (
    <section
      id="admission"
      className="border-b border-gray-200 bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="print-exclude flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-base font-semibold text-secondary-700">
              ভর্তি প্রস্তুতি ও অনলাইন আবেদন
            </p>
            <h2
              className="mt-2 font-display text-[26px] font-bold tracking-[-0.02em] text-gray-900 sm:text-4xl"
              style={{textWrap: 'balance'}}
            >
              ভর্তির{' '}
              <span className="text-primary-700">প্রয়োজনীয় কাগজপত্র</span>,
              হোয়াটসঅ্যাপ ও রসিদ
            </h2>
            <p className="mt-3 text-base leading-[1.7] text-gray-600 sm:text-lg">
              ফরম পূরণ করে সাথে সাথেই প্রিন্টযোগ্য আবেদন রসিদ সংগ্রহ করুন এবং
              এক ক্লিকে সরাসরি পরিচালক বা অফিসের হোয়াটসঅ্যাপে পাঠিয়ে দিন।
            </p>
          </div>

          {savedApps.length > 0 && (
            <button
              type="button"
              onClick={() => setShowSavedList((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-primary-200 bg-primary-50/70 px-4 py-2 text-[15px] font-semibold text-primary-800 transition-colors hover:bg-primary-100 whitespace-nowrap shrink-0"
            >
              <History className="h-4 w-4 text-secondary-700" />
              <span className="tabular-nums">
                সংরক্ষিত আবেদন ({savedApps.length})
              </span>
            </button>
          )}
        </div>

        {/* Saved Applications Drawer */}
        {showSavedList && savedApps.length > 0 && (
          <div className="print-exclude mt-6 rounded-xl border border-primary-200 bg-gray-50 p-5">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <h3 className="font-display text-lg font-bold text-gray-900">
                এই ব্রাউজারে সংরক্ষিত সাম্প্রতিক আবেদনসমূহ
              </h3>
              <button
                type="button"
                onClick={() => setShowSavedList(false)}
                className="text-sm font-semibold text-gray-600 hover:text-primary-700"
              >
                বন্ধ করুন
              </button>
            </div>
            <div className="mt-3 divide-y divide-gray-200">
              {savedApps.map((item) => (
                <div
                  key={item.applicationId}
                  className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-base font-semibold text-gray-900">
                      {item.studentName}{' '}
                      <span className="font-normal text-gray-500 tabular-nums">
                        · {item.applicationId}
                      </span>
                    </p>
                    <p className="mt-0.5 text-sm text-gray-600 tabular-nums">
                      {item.department} · {item.mode} · {item.guardianPhone}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveReceipt(item);
                        setShowSavedList(false);
                      }}
                      className="min-h-[40px] rounded-lg border border-primary-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-primary-800 hover:bg-primary-50 whitespace-nowrap"
                    >
                      রসিদ দেখুন
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSaved(item.applicationId)}
                      aria-label="আবেদন মুছুন"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 lg:grid-cols-12">
          {/* Left Column: Interactive Admission Document Checklist */}
          <div className="print-exclude lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-gray-200 bg-gray-50 p-5 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-gray-200 pb-4">
                  <h3 className="font-display text-xl font-bold text-gray-900 sm:text-2xl">
                    ভর্তির জন্য যা যা প্রয়োজন
                  </h3>
                  <span className="text-sm font-semibold text-primary-700 tabular-nums">
                    প্রস্তুত: {completedCount} / {ADMISSION_DOCUMENTS.length}
                  </span>
                </div>

                <p className="mt-4 text-base text-gray-600">
                  ভর্তির সময় অফিসে জমা দেওয়ার জন্য নিচের প্রতিটি কাগজ প্রস্তুত
                  থাকলে টিক দিয়ে যাচাই করুন:
                </p>

                <ul className="mt-5 divide-y divide-gray-200 border-y border-gray-200">
                  {ADMISSION_DOCUMENTS.map((doc) => {
                    const isChecked = Boolean(checkedDocs[doc.id]);
                    return (
                      <li key={doc.id}>
                        <label className="flex cursor-pointer items-start gap-3.5 py-4 transition-colors hover:bg-white/70">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleDoc(doc.id)}
                            className="mt-1 h-5 w-5 shrink-0 rounded border-gray-400 text-primary-600 accent-primary-600"
                          />
                          <div>
                            <span
                              className={`block text-base font-semibold transition-colors sm:text-[17px] ${
                                isChecked
                                  ? 'text-primary-700 line-through decoration-primary-600/50'
                                  : 'text-gray-900'
                              }`}
                            >
                              {doc.title}
                            </span>
                            <span className="mt-0.5 block text-sm leading-relaxed text-gray-600">
                              {doc.detail}
                            </span>
                          </div>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-6 space-y-3 rounded-xl border border-primary-200 bg-primary-50/80 p-4 text-base leading-relaxed text-gray-700">
                <p>
                  <strong className="font-semibold text-primary-900">
                    সরাসরি হোয়াটসঅ্যাপ সহায়তা:
                  </strong>{' '}
                  ফরম পূরণ ছাড়াও যে কোনো তথ্যের জন্য সরাসরি মেসেজ করতে পারেন।
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      MADRASAH_INFO.contacts.directorWhatsapp,
                      `আসসালামু আলাইকুম, ${MADRASAH_INFO.nameBn}-এ ভর্তি সংক্রান্ত তথ্য জানতে চাই।`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-primary-700 bg-white px-3.5 py-2 text-sm font-semibold text-primary-800 transition-colors hover:bg-primary-600 hover:text-white whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>পরিচালক (WhatsApp)</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      MADRASAH_INFO.contacts.officeWhatsapp,
                      `আসসালামু আলাইকুম, ${MADRASAH_INFO.nameBn}-এর অফিস থেকে ভর্তি তথ্য জানতে চাই।`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-primary-700 bg-white px-3.5 py-2 text-sm font-semibold text-primary-800 transition-colors hover:bg-primary-600 hover:text-white whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>অফিস (WhatsApp)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Admission Form OR Printable Official Receipt */}
          <div id="admission-form" className="lg:col-span-7">
            <div className="print-receipt-container h-full rounded-xl border border-gray-200 bg-white p-5 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] sm:p-8">
              {!activeReceipt ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="border-b border-gray-200 pb-4">
                    <h3 className="font-display text-xl font-bold text-gray-900 sm:text-2xl">
                      অনলাইন প্রাথমিক ভর্তি ফরম
                    </h3>
                    <p className="mt-1 text-base text-gray-600">
                      তথ্য জমা দিলে স্বয়ংক্রিয়ভাবে আবেদন নম্বরসহ প্রিন্টযোগ্য
                      রসিদ এবং হোয়াটসঅ্যাপ মেসেজ তৈরি হবে।
                    </p>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-base font-medium text-red-800"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="studentName"
                        className="block text-base font-semibold text-gray-800"
                      >
                        শিক্ষার্থীর পূর্ণ নাম <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="studentName"
                        type="text"
                        required
                        value={form.studentName}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            studentName: e.target.value,
                          }))
                        }
                        placeholder="যেমন: মুহাম্মাদ আবদুর রহমান"
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-base text-gray-900 placeholder:text-gray-400 focus:border-primary-600 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fatherName"
                        className="block text-base font-semibold text-gray-800"
                      >
                        পিতা / অভিভাবকের নাম <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="fatherName"
                        type="text"
                        required
                        value={form.fatherName}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            fatherName: e.target.value,
                          }))
                        }
                        placeholder="যেমন: জনাব আবুল কালাম"
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-base text-gray-900 placeholder:text-gray-400 focus:border-primary-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="guardianPhone"
                        className="block text-base font-semibold text-gray-800"
                      >
                        অভিভাবকের মোবাইল নম্বর <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="guardianPhone"
                        type="tel"
                        required
                        value={form.guardianPhone}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            guardianPhone: e.target.value,
                          }))
                        }
                        placeholder="018XXXXXXXX"
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-base text-gray-900 tabular-nums placeholder:text-gray-400 focus:border-primary-600 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="address"
                        className="block text-base font-semibold text-gray-800"
                      >
                        বর্তমান ঠিকানা
                      </label>
                      <input
                        id="address"
                        type="text"
                        value={form.address}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            address: e.target.value,
                          }))
                        }
                        placeholder="যেমন: আকমল আলী রোড, ইপিজেড"
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-base text-gray-900 placeholder:text-gray-400 focus:border-primary-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="department"
                        className="block text-base font-semibold text-gray-800"
                      >
                        কাঙ্ক্ষিত বিভাগ ও শ্রেণি
                      </label>
                      <select
                        id="department"
                        value={form.department}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            department: e.target.value,
                          }))
                        }
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-base text-gray-900 focus:border-primary-600 focus:bg-white focus:outline-none"
                      >
                        {DEPARTMENT_OPTIONS.map((opt) => (
                          <option key={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="mode"
                        className="block text-base font-semibold text-gray-800"
                      >
                        আবাসন ব্যবস্থা
                      </label>
                      <select
                        id="mode"
                        value={form.mode}
                        onChange={(e) =>
                          setForm((prev) => ({...prev, mode: e.target.value}))
                        }
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-base text-gray-900 focus:border-primary-600 focus:bg-white focus:outline-none"
                      >
                        <option>আবাসিক</option>
                        <option>অনাবাসিক</option>
                        <option>ডে-কেয়ার</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="campus"
                      className="block text-base font-semibold text-gray-800"
                    >
                      পছন্দের ক্যাম্পাস
                    </label>
                    <select
                      id="campus"
                      value={form.campus}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, campus: e.target.value}))
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-lg border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-base text-gray-900 focus:border-primary-600 focus:bg-white focus:outline-none"
                    >
                      <option>ক্যাম্পাস-১ (বাইতুল জান্নাত জামে মসজিদ)</option>
                      <option>ক্যাম্পাস-২ (ওয়াদুদ মঞ্জিল-২, আকমল আলী রোড)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 min-h-[48px] w-full rounded-lg bg-primary-600 px-6 py-3.5 text-[17px] font-semibold text-white shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] transition-colors duration-150 hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                  >
                    আবেদন সংরক্ষণ ও রসিদ তৈরি করুন
                  </button>
                </form>
              ) : (
                <div className="flex h-full flex-col justify-between space-y-6">
                  <div>
                    {/* Official Print Header */}
                    <div className="hidden border-b-2 border-primary-900 pb-4 text-center print:block">
                      <div className="flex justify-center">
                        <MadrasahLogo size="md" variant="light" />
                      </div>
                      <p className="mt-2 text-xs font-semibold text-secondary-700">
                        {MADRASAH_INFO.slogan}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-primary-900">
                        {MADRASAH_INFO.nameBn}
                      </h3>
                      <p className="mt-0.5 text-xs text-gray-600">
                        ক্যাম্পাস-১: বাইতুল জান্নাত জামে মসজিদ, ২য়–৬ষ্ঠ তলা ·
                        ক্যাম্পাস-২: ওয়াদুদ মঞ্জিল-২, আকমল আলী রোড, ইপিজেড,
                        চট্টগ্রাম
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-primary-900 tabular-nums">
                        পরিচালক: {MADRASAH_INFO.contacts.directorPhone} · অফিস:{' '}
                        {MADRASAH_INFO.contacts.officePhone}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4 print:mt-4">
                      <div className="flex items-center gap-2.5 text-primary-700">
                        <CheckCircle2 className="print-exclude h-6 w-6 shrink-0" />
                        <div>
                          <h3 className="font-display text-xl font-bold text-gray-900 sm:text-2xl">
                            প্রাথমিক ভর্তি আবেদন রসিদ
                          </h3>
                          <p className="text-sm text-gray-600 tabular-nums">
                            আবেদন নং: {activeReceipt.applicationId} ·{' '}
                            {activeReceipt.submittedAtLabel}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="print-exclude mt-3 text-base leading-relaxed text-gray-600">
                      আবেদন রসিদটি সংরক্ষিত হয়েছে। নিচের বাটনে ক্লিক করে সরাসরি
                      হোয়াটসঅ্যাপে পাঠান অথবা প্রিন্ট করে অফিসে জমা দিন।
                    </p>

                    <dl className="mt-4 divide-y divide-gray-200 rounded-lg border border-gray-200 bg-gray-50 px-4 text-base print:bg-white">
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-gray-600">শিক্ষার্থীর নাম</dt>
                        <dd className="text-right font-semibold text-gray-900">
                          {activeReceipt.studentName}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-gray-600">পিতা / অভিভাবক</dt>
                        <dd className="text-right font-semibold text-gray-900">
                          {activeReceipt.fatherName}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-gray-600">মোবাইল নম্বর</dt>
                        <dd className="font-semibold text-gray-900 tabular-nums">
                          {activeReceipt.guardianPhone}
                        </dd>
                      </div>
                      {activeReceipt.address && (
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="text-gray-600">বর্তমান ঠিকানা</dt>
                          <dd className="text-right font-medium text-gray-900">
                            {activeReceipt.address}
                          </dd>
                        </div>
                      )}
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-gray-600">বিভাগ ও শ্রেণি</dt>
                        <dd className="text-right font-semibold text-primary-800">
                          {activeReceipt.department}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-gray-600">আবাসন ও ক্যাম্পাস</dt>
                        <dd className="text-right font-semibold text-gray-900">
                          {activeReceipt.mode} · {activeReceipt.campus}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-gray-600">প্রস্তুত কাগজপত্র</dt>
                        <dd className="font-semibold text-primary-700 tabular-nums">
                          {activeReceipt.docsReadyCount} /{' '}
                          {ADMISSION_DOCUMENTS.length} টি যাচাইকৃত
                        </dd>
                      </div>
                    </dl>

                    {/* Official Print-Only Signatures */}
                    <div className="hidden pt-6 print:block">
                      <p className="text-xs leading-relaxed text-gray-600">
                        বিঃদ্রঃ চূড়ান্ত ভর্তির সময় শিক্ষার্থীর ৩ কপি ছবি,
                        জন্মনিবন্ধন কপি এবং ২ জন অভিভাবকের ২ কপি ছবি ও এনআইডি
                        ফটোকপিসহ এই রসিদটি মাদরাসা অফিসে জমা দিতে হবে।
                      </p>
                      <div className="mt-14 flex items-center justify-between text-xs font-semibold text-gray-900">
                        <div className="border-t border-gray-900 px-6 pt-1.5">
                          অভিভাবকের স্বাক্ষর
                        </div>
                        <div className="border-t border-gray-900 px-6 pt-1.5">
                          অফিস কর্তৃপক্ষ / পরিচালকের স্বাক্ষর
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Actions */}
                  <div className="print-exclude space-y-3 pt-2">
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <a
                        href={buildWhatsAppUrl(
                          MADRASAH_INFO.contacts.directorWhatsapp,
                          whatsappMessage,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-center text-[15px] font-semibold text-white shadow-xs transition-colors hover:bg-primary-700"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0 text-secondary-100" />
                        <span>পরিচালকের WhatsApp-এ পাঠান</span>
                      </a>

                      <a
                        href={buildWhatsAppUrl(
                          MADRASAH_INFO.contacts.officeWhatsapp,
                          whatsappMessage,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-primary-700 bg-primary-50/70 px-4 py-2.5 text-center text-[15px] font-semibold text-primary-800 transition-colors hover:bg-primary-100"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span>অফিসের WhatsApp-এ পাঠান</span>
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handlePrintReceipt}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-[15px] font-semibold text-gray-800 transition-colors hover:bg-gray-50 sm:w-auto sm:flex-1 whitespace-nowrap"
                      >
                        <Printer className="h-4 w-4 text-secondary-600" />
                        <span>আবেদন রসিদ প্রিন্ট করুন</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCopyApplication}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-[15px] font-medium text-gray-700 transition-colors hover:bg-gray-50 whitespace-nowrap"
                      >
                        {copiedReceipt ? (
                          <>
                            <Check className="h-4 w-4 text-primary-600" />
                            <span>কপি হয়েছে</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            <span>কপি</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`tel:${MADRASAH_INFO.contacts.directorPhone.replace(/-/g, '')}`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-[15px] font-medium text-gray-700 transition-colors hover:bg-gray-50 whitespace-nowrap"
                      >
                        <PhoneCall className="h-4 w-4 text-primary-600" />
                        <span>কল</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveReceipt(null);
                          setForm(INITIAL_FORM);
                        }}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-[15px] font-medium text-gray-700 transition-colors hover:bg-gray-50 whitespace-nowrap"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>নতুন আবেদন</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
