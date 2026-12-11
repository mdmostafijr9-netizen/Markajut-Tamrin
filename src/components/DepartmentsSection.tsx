import {useState} from 'react';
import {
  BookOpenCheck,
  Check,
  Fingerprint,
  Home,
  ImagePlus,
  ShieldCheck,
} from 'lucide-react';
import {
  CAMPUS_FACILITIES,
  DEPARTMENTS,
  type DepartmentItem,
} from '../data/madrasahData';

type DepartmentFilter = 'all' | DepartmentItem['id'];

const FILTER_OPTIONS: {id: DepartmentFilter; label: string}[] = [
  {id: 'all', label: 'সকল বিভাগ'},
  {id: 'noorani', label: 'নূরানী বিভাগ'},
  {id: 'ebtedayee', label: 'ইবতেদায়ী ও দাখিল'},
  {id: 'hifz', label: 'হিফজুল কুরআন'},
];

const FACILITY_ICONS = {
  ক: ShieldCheck,
  খ: Fingerprint,
  গ: Home,
};

export function DepartmentsSection() {
  const [activeFilter, setActiveFilter] = useState<DepartmentFilter>('all');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleDepartments =
    activeFilter === 'all'
      ? DEPARTMENTS
      : DEPARTMENTS.filter((dept) => dept.id === activeFilter);

  return (
    <section
      id="departments"
      className="border-b border-gray-200 bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col gap-6 border-b border-gray-200 pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-base font-semibold text-secondary-700">
              বোর্ড অনুমোদিত ও সুশৃঙ্খল পাঠ্যক্রম
            </p>
            <h2
              className="mt-2 font-display text-[26px] font-bold tracking-[-0.02em] text-gray-900 sm:text-4xl"
              style={{textWrap: 'balance'}}
            >
              আমাদের <span className="text-primary-700">শিক্ষা বিভাগ</span> ও
              পরিচালনা বোর্ড
            </h2>
            <p className="mt-3 text-base leading-[1.7] text-gray-600 sm:text-lg">
              নূরানী থেকে দাখিল এবং স্বতন্ত্র হিফজুল কুরআন—প্রতিটি বিভাগ স্বীকৃত
              জাতীয় বোর্ডের কারিকুলাম ও অভিজ্ঞ শিক্ষকমণ্ডলীর তত্ত্বাবধানে
              পরিচালিত হয়।
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="শিক্ষা বিভাগ ফিল্টার"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 p-1.5 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-600 ${
                    isActive
                      ? 'bg-primary-600 text-white shadow-xs'
                      : 'text-gray-700 hover:bg-primary-50 hover:text-primary-800'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div
          className={`mt-8 grid grid-cols-1 gap-6 sm:mt-10 ${
            visibleDepartments.length === 1
              ? 'lg:grid-cols-1 max-w-4xl'
              : 'lg:grid-cols-12'
          }`}
        >
          {visibleDepartments.map((dept) => {
            const isFullSpanCard =
              visibleDepartments.length === 1 || dept.id === 'hifz';
            const colSpanClass =
              visibleDepartments.length === 1
                ? ''
                : dept.id === 'noorani'
                  ? 'lg:col-span-7'
                  : dept.id === 'ebtedayee'
                    ? 'lg:col-span-5'
                    : 'lg:col-span-12';

            return (
              <article
                key={dept.id}
                className={`${colSpanClass} flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] transition-shadow duration-200 hover:shadow-md ${
                  isFullSpanCard && dept.image !== undefined ? 'lg:flex-row' : ''
                }`}
              >
                {/* Visual Area / Photo Template Slot */}
                {dept.image !== undefined && (
                  <div
                    className={`relative overflow-hidden ${
                      dept.image && !brokenImages[dept.id]
                        ? 'bg-primary-950'
                        : 'border-b border-gray-200 bg-primary-50/70 lg:border-b-0'
                    } ${
                      isFullSpanCard
                        ? 'aspect-[4/3] lg:aspect-auto lg:min-h-[340px] lg:w-[44%] lg:shrink-0'
                        : 'aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[280px]'
                    }`}
                  >
                    {dept.image && !brokenImages[dept.id] ? (
                      <img
                        src={dept.image}
                        alt={dept.imageAlt || dept.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [dept.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover object-[center_25%]"
                      />
                    ) : !dept.image ? (
                      <div className="flex h-full w-full items-center justify-center p-5">
                        <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-primary-300 bg-white/80 p-5 text-center">
                          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                            <ImagePlus className="h-6 w-6" />
                          </span>
                          <p className="mt-3 font-display text-lg font-bold text-primary-900">
                            {dept.title} — ছবির টেমপ্লেট
                          </p>
                          <p className="mt-1 text-sm text-gray-600">
                            শ্রেণিকক্ষ বা শিক্ষার্থীদের ছবি যুক্ত করার নির্ধারিত স্থান
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-gradient-to-br from-primary-800 to-primary-950 p-6 text-center text-white">
                        <BookOpenCheck className="h-9 w-9 text-secondary-200" />
                        <p className="mt-2 font-display text-lg font-semibold">
                          {dept.title}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Content Body */}
                <div className="flex flex-1 flex-col justify-between bg-white p-5 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-semibold text-gray-600">
                      <span className="text-secondary-700 tabular-nums">
                        {dept.index}. বিভাগ
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{dept.classes}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-gray-900 sm:text-2xl">
                      {dept.title}
                    </h3>

                    <p className="mt-1.5 text-base font-semibold text-primary-700">
                      {dept.board}
                    </p>

                    <p className="mt-3 text-base leading-[1.7] text-gray-700 sm:text-[17px]">
                      {dept.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-gray-200 pt-4">
                      {dept.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-base leading-[1.6] text-gray-700"
                        >
                          <Check className="mt-1 h-4 w-4 shrink-0 text-primary-600" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {dept.id === 'ebtedayee' && (
                    <div className="mt-6 rounded-lg border border-primary-200 bg-primary-50/70 p-4 text-[15px] leading-relaxed text-gray-700">
                      <span className="font-semibold text-primary-900">
                        শ্রেণি বিন্যাস:
                      </span>{' '}
                      ইবতেদায়ী ১ম থেকে দাখিল ১ম (৪র্থ – ৯ম শ্রেণি) পর্যন্ত
                      চলমান এবং পর্যায়ক্রমে ১০ম শ্রেণি (দাখিল পরীক্ষা) পর্যন্ত
                      উন্নীত।
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Security & Residential Facility Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-3">
          {CAMPUS_FACILITIES.map((item) => {
            const Icon =
              FACILITY_ICONS[item.index as keyof typeof FACILITY_ICONS];
            return (
              <div
                key={item.index}
                className="rounded-xl border border-gray-200 bg-gray-50 p-5 transition-colors duration-150 hover:border-primary-200 hover:bg-white sm:p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-600 text-white shadow-xs">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-[1.7] text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
