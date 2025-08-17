import Image from "next/image";
import TestimonialsCarousel from "../components/TestimonialsCarousel";
import SocialMediaLinks from "../components/SocialMediaLinks";

export default function Home() {
  return (
    <main className="min-h-screen text-white dark:text-neutral-100 relative transition-colors duration-300">
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl leading-tight md:text-[50px] md:font-extrabold dark:text-white transition-colors duration-300">
              Professional Softwares and Premiums
            </h1>
            <p className="mt-7 text-xl text-neutral-300 max-w-2xl dark:text-neutral-200 transition-colors duration-300">
              One-stop solution for evertything.
            </p>
            <div className="mt-10 flex flex-wrap gap-6 items-center">
              <div className="flex items-center gap-4">
                <span className="text-neutral-300 dark:text-neutral-200 text-sm font-medium">Follow us:</span>
                <SocialMediaLinks size="lg" />
              </div>
              <a
                href="#get-started"
                className="ml-auto rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition dark:border-neutral-600 dark:text-neutral-100 dark:hover:bg-white/20"
              >
                Get Started
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { label: "Total Traders", value: "1K+ traders" },
                { label: "Trades Taken", value: "100+ Learning Resources" },
                { label: "Matches Completed", value: "GPT-5 access to ask questions" },
                { label: "Tournaments Held", value: "Help Forum" },
              ].map((s) => (
                <div key={s.label} className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 dark:border-neutral-700 dark:bg-neutral-800/50 transition-colors duration-300">
                  <div className="text-2xl font-semibold text-white dark:text-neutral-100 transition-colors duration-300">{s.value}</div>
                </div>
              ))}
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {[
                { title: "Most Competitive Prices", desc: "" },
                { title: "Cutting-edge technical analysis", desc: "" },
                { title: "Track Strategies", desc: "" },
                { title: "Community Learning", desc: "" },
              ].map((f) => (
                <div key={f.title} className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/5 p-4 dark:border-neutral-700 dark:bg-neutral-800/50 transition-colors duration-300">
                  <span className="mt-1 inline-block h-2 w-2 flex-none rounded-full bg-emerald-400 dark:bg-emerald-500" />
                  <div>
                    <div className="text-sm font-medium text-white dark:text-neutral-100 transition-colors duration-300">{f.title}</div>
                    <div className="text-sm text-neutral-300 dark:text-neutral-200 transition-colors duration-300">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsCarousel />

      <section className="border-t border-neutral-900/50 bg-white/5">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-xl font-medium text-neutral-200">
            Top Premiums, Easy Access
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {[
              { src: "https://ugc.same-assets.com/xntDDikmwbgVVERqepJzv6A0CCdkWwxp.jpeg", name: "Chart Champions" },
              { src: "https://ugc.same-assets.com/nWlJvUJarE78QCi63qXcL1PMxSbO6dQs.jpeg", name: "Exochart Desktop Pro " },
              { src: "https://ugc.same-assets.com/ps95GK-IfgjG8djby-TYFhwbWCEZ36Mq.png", name: "Pro Traders Lounge" },
              { src: "https://ext.same-assets.com/1159941532/1902774596.jpeg", name: "Credible Academy" },
              { src: "https://ext.same-assets.com/1159941532/2901502568.jpeg", name: "TraderSZ" },
              { src: "https://ext.same-assets.com/1159941532/722921890.jpeg", name: "Yo Crypto Platinum" },
              { src: "https://ext.same-assets.com/1159941532/2516144120.png", name: "Dans Signals" },
              { src: "https://ext.same-assets.com/1159941532/437907161.png", name: "Trading by CF" },
              { src: "https://ext.same-assets.com/1159941532/1640121722.jpeg", name: "Margin Whales" },
              { src: "https://ext.same-assets.com/1159941532/1342270112.jpeg", name: "Crypto Zone VIP" },
              { src: "https://ext.same-assets.com/1159941532/2881319521.png", name: "Crypto King" },
              { src: "https://ext.same-assets.com/1159941532/289527164.jpeg", name: "The Birb Nest" },
              { src: "https://ext.same-assets.com/1159941532/3059663317.jpeg", name: "The Crypto Hounds" },
              { src: "https://ext.same-assets.com/1159941532/2954232116.jpeg", name: "The Hunt" },
              { src: "https://ext.same-assets.com/1159941532/4088475068.jpeg", name: "21M Technicals" },
              { src: "https://ugc.same-assets.com/0fk1I7XiOIZHPCbiylQ9h8RwkTsL8mgO.jpeg", name: "Caixa Trading" },
              { src: "https://ugc.same-assets.com/xl_RbwfhXM5pu29w9DrpiZzLuzhnn6vN.jpeg", name: "Haven Group" },
              { src: "https://ext.same-assets.com/1159941532/870417094.png", name: "Warsnop ICF" },
              { src: "https://ext.same-assets.com/1159941532/2407259232.png", name: "Platter VIP" },
              { src: "https://ext.same-assets.com/1159941532/3961314525.jpeg", name: "Klondike PRO" },
              { src: "https://ext.same-assets.com/1159941532/982377683.jpeg", name: "Whales Guide" },
              { src: "https://ext.same-assets.com/1159941532/1684895320.png", name: "Bitmex Premium" },
              { src: "https://ext.same-assets.com/1159941532/3901026379.jpeg", name: "Crypto VIP Signals" },
              { src: "https://ext.same-assets.com/1159941532/2213053348.jpeg", name: "Ritesh Trades" },
              { src: "https://ext.same-assets.com/1159941532/2435921417.png", name: "Utopia Trading" },
              { src: "https://ext.same-assets.com/1159941532/2129424307.png", name: "Corgi Calls" },
              { src: "https://ext.same-assets.com/1159941532/1174720029.jpeg", name: "Ken Charts" },
              { src: "https://ext.same-assets.com/1159941532/3658969275.png", name: "Doctor Profit" },
              { src: "https://ext.same-assets.com/1159941532/2894105260.jpeg", name: "Rose Premium" },
              { src: "https://ext.same-assets.com/1159941532/2179604625.jpeg", name: "Crypto Cove" },
              { src: "https://ext.same-assets.com/1159941532/3053139934.png", name: "The Bulls" },
              { src: "https://ext.same-assets.com/1159941532/390599703.jpeg", name: "Universal Signals PRO" },
              { src: "https://ext.same-assets.com/1159941532/1177884191.jpeg", name: "Traders Grid" },
              { src: "https://ext.same-assets.com/1159941532/1742573608.png", name: "Signal Express" },
              { src: "https://ext.same-assets.com/1159941532/4006297615.jpeg", name: "Trade Devils" },
              { src: "https://ext.same-assets.com/1159941532/3177441654.png", name: "Crypto Coin Coach" },
            ].map((c) => (
              <div key={c.name} className="group rounded-lg border border-neutral-800 bg-neutral-950/40 p-4 hover:border-neutral-700">
                <div className="relative mx-auto aspect-square w-20 overflow-hidden rounded-md">
                  <Image src={c.src} alt={c.name} fill className="object-cover" />
                </div>
                <p className="mt-3 truncate text-center text-sm text-neutral-300">
                  {c.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
