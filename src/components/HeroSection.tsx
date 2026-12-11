import {useState} from 'react';
import {ArrowDownRight, BookOpen} from 'lucide-react';
import {HERO_IMAGE, MADRASAH_INFO} from '../data/madrasahData';

const INSTITUTIONAL_FACTS = [
  {
    label: 'প্রতিষ্ঠা ও পরিচালনা',
    value: `${MADRASAH_INFO.established} সাল · ${MADRASAH_INFO.founderName}`,
  },
  {
    label: 'আবাসন ও পঠন ব্যবস্থা',
    value: 'আবাসিক · অনাবাসিক · ডে-কেয়ার',
  },
  {
    label: 'ক্যাম্পাস নিরাপত্তা',
    value: 'সার্বক্ষণিক CCTV ক্যামেরায় পর্যবেক্ষণ',
  },
  {
    label: 'উপস্থিতি তদারকি',
    value: 'ডিজিটাল ডিভাইসের মাধ্যমে হাজিরা নিশ্চিত',
  },
];

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative overflow-hidden border-b border-gray-200 bg-gradient-to-b from-primary-50/70 via-gray-50 to-white pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Proposition */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {/* Quiet unboxed metadata line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-base font-medium text-gray-600">
                <span className="font-semibold text-secondary-700">
                  {MADRASAH_INFO.slogan}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  প্রতিষ্ঠিত {MADRASAH_INFO.established}
                </span>
                <span aria-hidden="true">·</span>
                <span>চট্টগ্রাম</span>
              </div>

              <h1
                className="mt-3 font-display font-bold tracking-[-0.02em] text-gray-900"
                style={{
                  fontSize: 'clamp(2rem, 4.2vw, 3.35rem)',
                  lineHeight: 1.24,
                  textWrap: 'balance',
                }}
              >
                <span className="text-primary-700">মারকাজুত তামরীন</span>{' '}
                মাদরাসা চট্টগ্রাম
              </h1>

              <p className="mt-2 text-base font-medium text-primary-800">
                {MADRASAH_INFO.nameEn}
              </p>

              <p className="mt-4 max-w-xl text-base leading-[1.75] text-gray-700 sm:text-lg">
                {MADRASAH_INFO.founderTitle}{' '}
                <strong className="font-semibold text-primary-900">
                  {MADRASAH_INFO.founderName}
                </strong>{' '}
                কর্তৃক প্রতিষ্ঠিত একটি নির্ভরযোগ্য দ্বীনি ও আধুনিক শিক্ষা প্রতিষ্ঠান।
                সহীহ নূরানী, ইবতেদায়ী, দাখিল এবং স্বতন্ত্র আদর্শ হিফজুল কুরআন
                শিক্ষার সমন্বয়ে আমরা গড়ে তুলছি নৈতিকতা ও আদর্শে সমৃদ্ধ নতুন
                প্রজন্ম।
              </p>
            </div>

            {/* Primary CTA & Tarsheed-style Secondary Button */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#admission-form"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-primary-600 px-6 py-3 text-base font-semibold text-white shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] transition-colors duration-150 hover:bg-primary-700 sm:w-auto sm:text-[17px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
              >
                <span>ভর্তির আবেদন করুন</span>
                <ArrowDownRight className="h-5 w-5 text-secondary-100" />
              </a>

              <a
                href="#departments"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg border border-primary-800 bg-white px-6 py-3 text-base font-semibold text-primary-800 shadow-[inset_0px_-2px_8px_0px_rgba(14,147,132,0.22)] transition-colors duration-150 hover:bg-primary-50 sm:w-auto sm:text-[17px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
              >
                শিক্ষা বিভাগ দেখুন
              </a>
            </div>
          </div>

          {/* Right Column: Dominant 16:9 Focal Visual */}
          <div className="lg:col-span-6">
            <figure className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="relative aspect-video w-full flex-1 overflow-hidden bg-primary-950 lg:aspect-auto lg:min-h-[360px]">
                {!imgError ? (
                  <img
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-primary-900 to-primary-950 p-8 text-center text-white">
                    <BookOpen className="h-10 w-10 text-secondary-200" />
                    <p className="mt-3 font-display text-xl font-semibold">
                      {MADRASAH_INFO.nameBn}
                    </p>
                    <p className="mt-1 text-base text-primary-100">
                      {MADRASAH_INFO.slogan}
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 bg-primary-50/50 px-4 py-3 text-sm text-gray-700 sm:px-5">
                <span>
                  নূরানী · ইবতেদায়ী ও দাখিল · স্বতন্ত্র হিফজুল কুরআন
                </span>
                <span className="font-semibold text-primary-800 whitespace-nowrap shrink-0">
                  ইপিজেড, চট্টগ্রাম
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Deep Teal Institutional Strip */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-primary-800 overflow-hidden rounded-xl border border-primary-800 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-950 text-white shadow-sm sm:mt-10 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {INSTITUTIONAL_FACTS.map((fact) => (
            <div key={fact.label} className="p-4 sm:p-5">
              <p className="text-sm font-semibold text-secondary-200">
                {fact.label}
              </p>
              <p className="mt-1.5 text-base font-semibold leading-snug text-white tabular-nums">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
