import Image from "next/image";
import Link from "next/link";

import { AudioPreviewPlayer } from "@/components/AudioPreviewPlayer";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const services = [
  {
    number: "01",
    title: "Publishing, thoughtfully managed",
    description: "A clear workflow for preparing, organizing, and tracking every title in your catalog.",
  },
  {
    number: "02",
    title: "Earnings with context",
    description: "Keep account balances and transaction history together, with the details that explain each change.",
  },
  {
    number: "03",
    title: "One considered workspace",
    description: "A calm, organized view for authors and the teams supporting their publishing work.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f7f6f2] text-[#2e2c27]">
      <SiteHeader />

      <main>
        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:gap-14 sm:px-8 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch lg:px-12 lg:py-28">
          <div className="flex max-w-3xl flex-col justify-center lg:-translate-y-[150px]">
            <p className="text-[10px] font-medium uppercase leading-5 tracking-[0.16em] text-[#9a805d] sm:text-xs sm:tracking-[0.3em]">Self-publish print and digital books, and reach millions of readers around the world on Amazon.</p>
            <h1 className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#302e29] sm:mt-7 sm:text-6xl lg:text-7xl">
              Welcome to Kindle Direct Publishing.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#6e6b64] sm:mt-7 sm:text-lg sm:leading-8">
              KDP provides you with free and simple tools to self-publish your book in more than 10 countries in over 45 languages.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-10 sm:gap-x-8">
              <Link
                href="/publish"
                className="inline-flex min-h-11 items-center gap-3 border-b border-[#9a805d] pb-2 text-sm font-medium text-[#383630] transition hover:border-[#554a38]"
              >
                Explore publishing <span aria-hidden="true">→</span>
              </Link>
              <Link href="/earn" className="inline-flex min-h-11 items-center text-sm text-[#6e6b64] transition hover:text-[#302e29]">
                Understand earnings
              </Link>
            </div>
          </div>

          <figure className="flex h-full min-w-0 flex-col lg:ml-8">
            <div className="relative flex min-h-[270px] items-center justify-center sm:min-h-[330px] lg:min-h-[350px]">
              <div className="relative aspect-square h-[250px] overflow-hidden rounded-full border-4 border-white bg-transparent shadow-[0_14px_34px_rgba(48,46,41,0.16)] sm:h-[300px] lg:h-[320px]">
                <Image
                  src="/images/linda-sumas-blatt.png"
                  alt="Linda Sumas Blatt"
                  fill
                  priority
                  sizes="(max-width: 640px) 250px, (max-width: 1024px) 300px, 320px"
                  className="object-contain"
                />
              </div>
              <p className="absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap border border-[#d8d1c3] bg-[#fbfaf8] px-3 py-2 text-[9px] font-medium uppercase tracking-[0.22em] text-[#302e29] shadow-sm sm:left-2 sm:top-2 sm:translate-x-0 sm:text-[10px]">
                Featured Author
              </p>
            </div>

            <figcaption className="mt-5 flex flex-1 flex-col border-t border-[#d8d1c3] pt-5 sm:mt-6 sm:pt-6">
              <p className="font-serif text-2xl leading-tight text-[#302e29] sm:text-3xl">Linda Sumas Blatt</p>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#6e6b64] sm:text-[15px]">
                Linda Sumas Blatt was born and raised in South Orange, New Jersey, and is the daughter of Greek immigrants. A proud mother and grandmother, she now calls Chatham, New Jersey, home. She shared twenty-nine years of marriage with her loving husband, Jim.
                <br />
                Through her storytelling, Linda shares meaningful experiences and heartwarming adventures that readers of all ages can enjoy.
              </p>
              <dl className="mt-4 grid gap-1 text-xs leading-5 text-[#77736c] sm:grid-cols-2">
                <div>
                  <dt className="font-medium uppercase tracking-[0.14em] text-[#9a805d]">Book</dt>
                  <dd>Buzz Beau Blatt the Wonder Cat</dd>
                </div>
                <div>
                  <dt className="font-medium uppercase tracking-[0.14em] text-[#9a805d]">Illustrator</dt>
                  <dd>Olga Anagnostis</dd>
                </div>
              </dl>
              <div className="mt-5 flex flex-col gap-3">
                <a
                  href="https://buzzbeauthewondercat.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center border border-[#9a805d] px-4 text-sm font-medium text-[#383630] transition hover:border-[#554a38] hover:bg-[#f1f0eb]"
                >
                  Visit Author&apos;s Website
                </a>
                <a
                  href="https://www.amazon.com/dp/B0HS95C5GF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center bg-[#302e29] px-4 text-sm font-medium text-white transition hover:bg-[#4a4841]"
                >
                  View Book on Amazon
                </a>
              </div>
              <div className="mt-4">
                <AudioPreviewPlayer src="/images/audiobook-preview.mp3" />
              </div>
            </figcaption>
          </figure>
        </section>

        <section className="border-y border-[#e7e4dc] bg-white">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <div className="mb-8 max-w-xl sm:mb-12">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#9a805d]">What we offer</p>
              <h2 className="mt-4 font-serif text-2xl font-normal leading-tight text-[#302e29] sm:mt-5 sm:text-4xl">
                Be your own publisher
                KDP gives you control over your book&apos;s content, design, price, audience, and advertising.
              </h2>
            </div>
            <div className="grid gap-8 sm:gap-10 md:grid-cols-3 md:divide-x md:divide-[#e7e4dc]">
              {services.map((service, index) => (
                <article key={service.number} className={index === 0 ? "md:pr-8" : "md:px-8"}>
                  <p className="text-xs tracking-[0.2em] text-[#9a805d]">{service.number}</p>
                  <h3 className="mt-5 font-serif text-2xl font-normal leading-snug text-[#302e29]">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#77736c]">{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:gap-10 sm:px-8 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-12 lg:py-24">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#9a805d]">Kindle Direct Publishing</p>
            <h2 className="mt-4 max-w-lg font-serif text-2xl font-normal leading-tight text-[#302e29] sm:mt-5 sm:text-4xl">
              Less clutter. More clarity for the work that matters.
            </h2>
          </div>
          <div className="border-t border-[#d8d1c3] pt-6 sm:pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="max-w-2xl text-base leading-8 text-[#6e6b64]">
              From a title’s status to the record behind an account balance, KDPlus keeps essential publishing information organized and easy to review.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#55524b]">
              <span>Publishing workflows</span>
              <span>Account oversight</span>
              <span>Transaction history</span>
            </div>
            <Link
              href="/help"
              className="mt-7 inline-flex min-h-11 items-center gap-3 border-b border-[#9a805d] pb-2 text-sm font-medium text-[#383630] transition hover:border-[#554a38] sm:mt-9"
            >
              Visit the help center <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
