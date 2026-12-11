import {useState} from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  UserCheck,
} from 'lucide-react';
import {
  CAMPUSES,
  MADRASAH_INFO,
  buildWhatsAppUrl,
} from '../data/madrasahData';
import {MadrasahLogo} from './MadrasahLogo';

export function CampusFooterSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [designerImgError, setDesignerImgError] = useState(false);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently
    }
  };

  return (
    <>
      {/* Campuses & Contact Section */}
      <section id="campus" className="bg-gray-50 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-base font-semibold text-secondary-700">
              পরিচিতি ও যোগাযোগ
            </p>
            <h2
              className="mt-2 font-display text-[26px] font-bold tracking-[-0.02em] text-gray-900 sm:text-4xl"
              style={{textWrap: 'balance'}}
            >
              আমাদের <span className="text-primary-700">ক্যাম্পাস সমূহ</span> ও
              সরাসরি যোগাযোগ
            </h2>
            <p className="mt-3 text-base leading-[1.7] text-gray-600 sm:text-lg">
              চট্টগ্রাম ইপিজেড এলাকায় দুটি সুশৃঙ্খল ক্যাম্পাসে আমাদের শিক্ষা
              কার্যক্রম পরিচালিত হচ্ছে।
            </p>
          </div>

          {/* 2-Column Campus Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-2">
            {CAMPUSES.map((campus) => (
              <div
                key={campus.id}
                className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] transition-shadow duration-200 hover:shadow-md sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-gray-200 pb-4">
                    <span className="text-base font-semibold text-secondary-700">
                      {campus.code}
                    </span>
                    <span className="text-sm font-medium text-gray-500">
                      {campus.area}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-gray-900 sm:text-2xl">
                    {campus.name}
                  </h3>

                  <div className="mt-3 flex items-start gap-2.5 text-base leading-relaxed text-gray-700">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary-600" />
                    <span>
                      {campus.address}, {campus.area}
                    </span>
                  </div>
                </div>

                <div className="mt-6 border-t border-gray-200 pt-4 text-[15px] text-gray-600">
                  <span className="font-semibold text-primary-800">
                    পরিচালিত কার্যক্রম:
                  </span>{' '}
                  {campus.facilities}
                </div>
              </div>
            ))}
          </div>

          {/* Direct Contact Directory */}
          <div className="mt-8 grid grid-cols-1 divide-y divide-gray-200 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            {/* Director Phone + WhatsApp */}
            <div className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                  <UserCheck className="h-4 w-4 text-secondary-600" />
                  <span>প্রতিষ্ঠাতা পরিচালক</span>
                </div>
                <p className="mt-1.5 text-base font-semibold text-primary-900">
                  {MADRASAH_INFO.founderName}
                </p>
                <a
                  href={`tel:${MADRASAH_INFO.contacts.directorPhone.replace(/-/g, '')}`}
                  className="mt-1 inline-block text-xl font-bold text-gray-900 hover:text-primary-700 tabular-nums"
                >
                  {MADRASAH_INFO.contacts.directorPhone}
                </a>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={buildWhatsAppUrl(
                    MADRASAH_INFO.contacts.directorWhatsapp,
                    `আসসালামু আলাইকুম, ${MADRASAH_INFO.nameBn}-এ ভর্তি বিষয়ে কথা বলতে চাই।`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-[15px] font-semibold text-primary-700 hover:underline"
                >
                  <MessageCircle className="h-4 w-4 text-primary-600" />
                  <span>হোয়াটসঅ্যাপ</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('director', MADRASAH_INFO.contacts.directorPhone)
                  }
                  className="inline-flex min-h-[36px] items-center gap-1 text-[15px] font-medium text-gray-600 hover:text-primary-700 hover:underline"
                >
                  {copiedKey === 'director' ? (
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
              </div>
            </div>

            {/* Office Phone + WhatsApp */}
            <div className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                  <Phone className="h-4 w-4 text-secondary-600" />
                  <span>মাদরাসা অফিস</span>
                </div>
                <p className="mt-1.5 text-base font-medium text-gray-600">
                  ভর্তি ও সাধারণ তথ্য
                </p>
                <a
                  href={`tel:${MADRASAH_INFO.contacts.officePhone.replace(/-/g, '')}`}
                  className="mt-1 inline-block text-xl font-bold text-gray-900 hover:text-primary-700 tabular-nums"
                >
                  {MADRASAH_INFO.contacts.officePhone}
                </a>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={buildWhatsAppUrl(
                    MADRASAH_INFO.contacts.officeWhatsapp,
                    `আসসালামু আলাইকুম, ${MADRASAH_INFO.nameBn}-এর অফিস থেকে তথ্য জানতে চাই।`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-[15px] font-semibold text-primary-700 hover:underline"
                >
                  <MessageCircle className="h-4 w-4 text-primary-600" />
                  <span>হোয়াটসঅ্যাপ</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('office', MADRASAH_INFO.contacts.officePhone)
                  }
                  className="inline-flex min-h-[36px] items-center gap-1 text-[15px] font-medium text-gray-600 hover:text-primary-700 hover:underline"
                >
                  {copiedKey === 'office' ? (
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
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                  <Mail className="h-4 w-4 text-secondary-600" />
                  <span>ইমেইল</span>
                </div>
                <a
                  href={`mailto:${MADRASAH_INFO.contacts.email}`}
                  className="mt-2 inline-block break-all text-base font-semibold text-primary-800 hover:underline"
                >
                  {MADRASAH_INFO.contacts.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy('email', MADRASAH_INFO.contacts.email)
                }
                className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 self-start text-[15px] font-medium text-primary-700 hover:underline"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>ইমেইল কপি হয়েছে</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>ইমেইল কপি করুন</span>
                  </>
                )}
              </button>
            </div>

            {/* Facebook Pages (Madrasah & Director) */}
            <div className="flex flex-col justify-between p-5">
              <div>
                <p className="text-sm font-semibold text-gray-500">
                  অফিশিয়াল ফেসবুক পেজ
                </p>
                <div className="mt-2.5 space-y-2.5">
                  <a
                    href={MADRASAH_INFO.contacts.madrasahFacebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-[15px] font-semibold text-primary-900 transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700"
                  >
                    <span>মাদরাসার ফেসবুক পেজ</span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-primary-600" />
                  </a>
                  <a
                    href={MADRASAH_INFO.contacts.directorFacebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-[15px] font-semibold text-primary-900 transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700"
                  >
                    <span>পরিচালক ({MADRASAH_INFO.contacts.facebookName})</span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-primary-600" />
                  </a>
                </div>
              </div>
              <p className="mt-3 text-xs text-gray-500">
                প্রতিষ্ঠানের নিয়মিত আপডেট ও যোগাযোগের জন্য ভিজিট করুন।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Institutional Deep Teal Footer */}
      <footer className="border-t-4 border-secondary-500 bg-primary-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-primary-800 pb-8 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <MadrasahLogo size="lg" variant="dark" />
              <div>
                <p className="text-sm font-semibold text-secondary-200">
                  {MADRASAH_INFO.slogan}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  {MADRASAH_INFO.nameBn}
                </h3>
                <p className="mt-1 text-sm text-primary-100/80">
                  {MADRASAH_INFO.nameEn} · প্রতিষ্ঠিত {MADRASAH_INFO.established}
                </p>
              </div>
            </div>

            <nav
              aria-label="ফুটার নেভিগেশন"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base text-primary-100"
            >
              <a href="#departments" className="hover:text-secondary-200">
                বিভাগসমূহ
              </a>
              <a href="#schedule" className="hover:text-secondary-200">
                ক্লাস সূচি
              </a>
              <a href="#director" className="hover:text-secondary-200">
                পরিচালক
              </a>
              <a href="#admission" className="hover:text-secondary-200">
                ভর্তি তথ্য
              </a>
              <a href="#campus" className="hover:text-secondary-200">
                ক্যাম্পাস ও যোগাযোগ
              </a>
            </nav>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 text-sm text-primary-200 md:flex-row md:items-center">
            <p>
              © {MADRASAH_INFO.established}–২০২৬ {MADRASAH_INFO.nameBn}।
              সর্বস্বত্ব সংরক্ষিত।
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={`tel:${MADRASAH_INFO.contacts.directorPhone.replace(/-/g, '')}`}
                className="inline-flex items-center gap-1.5 font-semibold text-secondary-200 hover:text-white hover:underline tabular-nums"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>পরিচালক: {MADRASAH_INFO.contacts.directorPhone}</span>
              </a>
              <a
                href={MADRASAH_INFO.contacts.madrasahFacebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary-100 hover:text-secondary-200 hover:underline"
              >
                <span>মাদরাসার ফেসবুক</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={MADRASAH_INFO.contacts.directorFacebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary-100 hover:text-secondary-200 hover:underline"
              >
                <span>পরিচালকের ফেসবুক</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Bottom Designer Credit Bar */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-primary-800 bg-primary-900/55 p-4 sm:flex-row sm:items-center sm:p-5">
            <div className="flex items-center gap-4">
              {/* Larger Clear Designer Portrait Frame */}
              {MADRASAH_INFO.designer.photoUrl && !designerImgError ? (
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-secondary-200/70 bg-primary-950 shadow-sm">
                  <img
                    src={MADRASAH_INFO.designer.photoUrl}
                    alt={MADRASAH_INFO.designer.nameEn}
                    referrerPolicy="no-referrer"
                    onError={() => setDesignerImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : (
                <span
                  aria-hidden="true"
                  className="inline-flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-2 border-dashed border-primary-600 bg-primary-950/60 text-base font-bold tracking-wider text-secondary-200"
                >
                  MR
                </span>
              )}

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary-200">
                  Designed by
                </p>
                <p className="mt-0.5 font-display text-lg font-bold text-white sm:text-xl">
                  {MADRASAH_INFO.designer.nameEn}
                </p>
                <p className="mt-0.5 text-sm text-primary-100/90">
                  {MADRASAH_INFO.designer.roleEn}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
              <a
                href={buildWhatsAppUrl(
                  MADRASAH_INFO.designer.whatsapp,
                  `আসসালামু আলাইকুম, ${MADRASAH_INFO.nameBn}-এর ওয়েবসাইট বিষয়ে যোগাযোগ করতে চাই।`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp-এ মেসেজ করুন"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-primary-700 bg-primary-950/80 px-4 py-2 text-[15px] font-semibold text-secondary-200 transition-colors hover:border-secondary-200 hover:bg-primary-800 hover:text-white sm:w-auto tabular-nums"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-primary-200" />
                <span>{MADRASAH_INFO.designer.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
