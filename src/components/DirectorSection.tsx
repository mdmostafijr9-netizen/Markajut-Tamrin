import {useState} from 'react';
import {ExternalLink, MessageCircle, PhoneCall, UserCheck} from 'lucide-react';
import {MADRASAH_INFO, buildWhatsAppUrl} from '../data/madrasahData';

export function DirectorSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="director"
      className="border-b border-gray-200 bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Director Portrait Template Slot */}
            <div className="bg-primary-950 lg:col-span-5">
              <div className="relative aspect-[4/4] w-full overflow-hidden sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px]">
                {!imgError ? (
                  <img
                    src={MADRASAH_INFO.directorPhotoUrl}
                    alt={`${MADRASAH_INFO.founderTitle} ${MADRASAH_INFO.founderName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] w-full flex-col items-center justify-center bg-gradient-to-br from-primary-900 to-primary-950 p-8 text-center text-white">
                    <UserCheck className="h-12 w-12 text-secondary-200" />
                    <p className="mt-3 font-display text-xl font-bold">
                      {MADRASAH_INFO.founderName}
                    </p>
                    <p className="mt-1 text-sm text-primary-100">
                      {MADRASAH_INFO.founderTitle}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Director Profile & Message */}
            <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <p className="text-base font-semibold text-secondary-700">
                  {MADRASAH_INFO.founderTitle} · প্রতিষ্ঠিত{' '}
                  {MADRASAH_INFO.established}
                </p>

                <h2
                  className="mt-2 font-display text-[26px] font-bold tracking-[-0.02em] text-gray-900 sm:text-3xl"
                  style={{textWrap: 'balance'}}
                >
                  {MADRASAH_INFO.founderName}
                </h2>

                <p className="mt-1.5 text-base font-semibold text-primary-700">
                  {MADRASAH_INFO.nameBn}
                </p>

                <div className="mt-5 space-y-4 border-t border-gray-200 pt-5 text-base leading-[1.75] text-gray-700 sm:text-[17px]">
                  <p>
                    “{MADRASAH_INFO.slogan}” — এই মূল লক্ষ্যকে সামনে রেখে ২০২০
                    সালে চট্টগ্রাম ইপিজেড এলাকায়{' '}
                    <strong className="font-semibold text-gray-900">
                      মারকাজুত তামরীন মাদরাসার
                    </strong>{' '}
                    যাত্রা শুরু হয়। আমাদের উদ্দেশ্য কেবল পাঠ্যবই মুখস্থ করানো
                    নয়; বরং সহীহ কুরআন তিলাওয়াত, আমল-আখলাক এবং আধুনিক বোর্ড
                    শিক্ষার সমন্বয়ে একজন আদর্শ মানুষ গড়ে তোলা।
                  </p>
                  <p>
                    নূরানী, ইবতেদায়ী, দাখিল ও স্বতন্ত্র হিফজুল কুরআন—প্রতিটি
                    শাখায় সার্বক্ষণিক CCTV তদারকি, ডিজিটাল হাজিরা এবং আবাসিক,
                    অনাবাসিক ও ডে-কেয়ার সুবিধার মাধ্যমে আমরা অভিভাবকদের আস্থার
                    সাথে সন্তানদের নিরাপদ ও মানসম্মত শিক্ষা নিশ্চিত করছি।
                  </p>
                </div>
              </div>

              {/* Direct Contact Actions for Director */}
              <div className="mt-7 flex flex-col gap-3 border-t border-gray-200 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div>
                  <span className="block text-sm font-medium text-gray-500">
                    পরিচালকের সাথে সরাসরি যোগাযোগ
                  </span>
                  <a
                    href={`tel:${MADRASAH_INFO.contacts.directorPhone.replace(/-/g, '')}`}
                    className="text-xl font-bold text-primary-900 hover:text-primary-700 tabular-nums"
                  >
                    {MADRASAH_INFO.contacts.directorPhone}
                  </a>
                </div>

                <div className="flex flex-wrap gap-2.5 sm:items-center">
                  <a
                    href={`tel:${MADRASAH_INFO.contacts.directorPhone.replace(/-/g, '')}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-primary-800 bg-white px-4 py-2.5 text-[15px] font-semibold text-primary-800 transition-colors hover:bg-primary-50 whitespace-nowrap"
                  >
                    <PhoneCall className="h-4 w-4" />
                    <span>সরাসরি কল</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      MADRASAH_INFO.contacts.directorWhatsapp,
                      `আসসালামু আলাইকুম হযরত, ${MADRASAH_INFO.nameBn}-এ ভর্তি বিষয়ে আপনার সাথে কথা বলতে চাই।`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-[15px] font-semibold text-white shadow-xs transition-colors hover:bg-primary-700 whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 text-secondary-100" />
                    <span>WhatsApp-এ মেসেজ</span>
                  </a>
                  <a
                    href={MADRASAH_INFO.contacts.directorFacebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-[15px] font-semibold text-gray-800 transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-800 whitespace-nowrap"
                  >
                    <ExternalLink className="h-4 w-4 text-primary-600" />
                    <span>পরিচালকের ফেসবুক</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
