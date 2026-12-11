import {useState} from 'react';
import {Clock} from 'lucide-react';
import {SCHEDULE_ROWS, type ScheduleRow} from '../data/madrasahData';

type ScheduleFilter = 'all' | ScheduleRow['id'];
type ResidentialMode = 'residential' | 'non-residential' | 'daycare';

const SCHEDULE_TABS: {id: ScheduleFilter; label: string}[] = [
  {id: 'all', label: 'সকল শ্রেণি'},
  {id: 'play-nursery', label: 'প্লে – নার্সারি'},
  {id: 'one-eight', label: '১ম – ৮ম ও দাখিল'},
  {id: 'hifz', label: 'হিফজুল কুরআন'},
];

const RESIDENTIAL_DETAILS: Record<
  ResidentialMode,
  {title: string; subtitle: string; description: string}
> = {
  residential: {
    title: 'আবাসিক ব্যবস্থা',
    subtitle: 'পূর্ণকালীন তত্ত্বাবধান ও সুশৃঙ্খল ছাত্রাবাস',
    description:
      'শিক্ষার্থীদের থাকা, স্বাস্থ্যসম্মত তিন বেলা খাবার, পাঁচ ওয়াক্ত নামাজ জামাতের সাথে আদায় এবং ফজর থেকে এশা পর্যন্ত উস্তাদদের সরাসরি তত্ত্বাবধানে পড়াশোনার সম্পূর্ণ ব্যবস্থা।',
  },
  'non-residential': {
    title: 'অনাবাসিক ব্যবস্থা',
    subtitle: 'প্রাতঃকালীন পাঠদান ও বিকেল কোচিং',
    description:
      'বাসা থেকে এসে নির্ধারিত সকাল (৮:০০–১১:০০ বা ৮:০০–১:০০) ও বিকেলের (৪:০০–৭:০০) কোচিংয়ে অংশগ্রহণ করে ডিজিটাল হাজিরা ও অভিভাবক সমন্বয়ের মাধ্যমে নিয়মিত পড়াশোনা।',
  },
  daycare: {
    title: 'ডে-কেয়ার সুবিধা',
    subtitle: 'কর্মজীবী অভিভাবকদের সন্তানদের জন্য নিরাপদ দিবা-যত্ন',
    description:
      'সকাল থেকে সন্ধ্যা পর্যন্ত সার্বক্ষণিক CCTV তদারকির আওতায় নিরাপদ অবস্থান, নামাজ ও খাবারের বিরতিসহ শ্রেণির পড়া এবং বিকেল কোচিংয়ে সম্পূর্ণ যত্ন।',
  },
};

export function ScheduleSection() {
  const [selectedSchedule, setSelectedSchedule] =
    useState<ScheduleFilter>('all');
  const [residentialMode, setResidentialMode] =
    useState<ResidentialMode>('residential');

  const visibleRows =
    selectedSchedule === 'all'
      ? SCHEDULE_ROWS
      : SCHEDULE_ROWS.filter((row) => row.id === selectedSchedule);

  const activeMode = RESIDENTIAL_DETAILS[residentialMode];

  return (
    <section
      id="schedule"
      className="border-b border-gray-200 bg-gray-50 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Schedule Filter Tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-base font-semibold text-secondary-700">
              দৈনিক পাঠদান ও কোচিং রুটিন
            </p>
            <h2
              className="mt-2 font-display text-[26px] font-bold tracking-[-0.02em] text-gray-900 sm:text-4xl"
              style={{textWrap: 'balance'}}
            >
              শ্রেণিভিত্তিক <span className="text-primary-700">ক্লাস সূচি</span>{' '}
              ও সময়সীমা
            </h2>
            <p className="mt-3 text-base leading-[1.7] text-gray-600 sm:text-lg">
              সকালের মূল একাডেমিক পাঠদানের পাশাপাশি বিকেল কোচিংয়ের মাধ্যমে
              শিক্ষার্থীদের দৈনিক পড়া শ্রেণিকক্ষেই সম্পন্ন করানো হয়।
            </p>
          </div>

          <div
            role="tablist"
            aria-label="ক্লাস সূচি ফিল্টার"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-gray-200 bg-white p-1.5 self-start lg:self-auto"
          >
            {SCHEDULE_TABS.map((tab) => {
              const active = selectedSchedule === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedSchedule(tab.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-600 ${
                    active
                      ? 'bg-primary-600 text-white shadow-xs'
                      : 'text-gray-700 hover:bg-primary-50 hover:text-primary-800'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Tabular Schedule Grid */}
        <div className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]">
          {/* Desktop Table Header */}
          <div className="hidden grid-cols-12 gap-4 border-b border-gray-200 bg-primary-50/70 px-6 py-4 text-[15px] font-semibold text-primary-900 md:grid">
            <div className="col-span-3">শ্রেণি / বিভাগ</div>
            <div className="col-span-3">সকালের ক্লাস</div>
            <div className="col-span-3">মধ্যবর্তী বিরতি</div>
            <div className="col-span-3">বিকেল কোচিং / বিশেষ সূচি</div>
          </div>

          <div className="divide-y divide-gray-200">
            {visibleRows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-1 gap-4 px-5 py-5 transition-colors hover:bg-gray-50/70 sm:px-6 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3">
                  <div className="flex items-center gap-2 text-gray-900">
                    <Clock className="h-5 w-5 shrink-0 text-primary-600" />
                    <h3 className="font-display text-xl font-bold">
                      {row.classGroup}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-gray-600 md:hidden">
                    {row.note}
                  </p>
                </div>

                <div className="md:col-span-3">
                  <span className="block text-sm font-medium text-gray-500 md:hidden">
                    সকালের ক্লাস
                  </span>
                  <span className="text-lg font-bold text-gray-900 tabular-nums">
                    {row.morningTime}
                  </span>
                </div>

                <div className="md:col-span-3">
                  <span className="block text-sm font-medium text-gray-500 md:hidden">
                    মধ্যবর্তী বিরতি
                  </span>
                  <span className="text-base font-semibold text-secondary-700">
                    {row.breakLabel}
                  </span>
                </div>

                <div className="md:col-span-3">
                  <span className="block text-sm font-medium text-gray-500 md:hidden">
                    বিকেল কোচিং / সূচি
                  </span>
                  <span className="text-lg font-bold text-primary-700 tabular-nums">
                    {row.afternoonTime}
                  </span>
                </div>

                <div className="hidden md:col-span-12 md:block">
                  <p className="border-t border-gray-100 pt-3 text-base text-gray-600">
                    {row.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Residential / Non-Residential / Day-Care Gradient Banner */}
        <div className="mt-8 rounded-xl border border-primary-800 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-950 p-5 text-white shadow-sm sm:mt-10 sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-secondary-200">
                অভিভাবকদের সুবিধানুযায়ী শাখা নির্বাচন
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                আবাসিক · অনাবাসিক · ডে-কেয়ার সুবিধা
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {(
                  [
                    {id: 'residential', label: 'আবাসিক'},
                    {id: 'non-residential', label: 'অনাবাসিক'},
                    {id: 'daycare', label: 'ডে-কেয়ার'},
                  ] as const
                ).map((mode) => {
                  const isActive = residentialMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setResidentialMode(mode.id)}
                      className={`min-h-[42px] rounded-lg border px-4 py-2 text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-secondary-200 ${
                        isActive
                          ? 'border-secondary-200 bg-secondary-500 text-gray-900'
                          : 'border-primary-700 bg-primary-950/60 text-primary-100 hover:border-primary-500 hover:bg-primary-800'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-primary-700 pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="text-sm font-semibold text-secondary-200">
                {activeMode.subtitle}
              </p>
              <h4 className="mt-1 font-display text-xl font-bold text-white">
                {activeMode.title}
              </h4>
              <p className="mt-2 text-base leading-[1.7] text-primary-100 sm:text-[17px]">
                {activeMode.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
