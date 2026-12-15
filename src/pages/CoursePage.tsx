import { Layout } from '@/components/Layout';
import { ArrowRight, BookOpen, Users } from 'lucide-react';

import _C from '@/content/course.json';
import { hydrate, img } from '@/lib/content';
const C: any = _C;
const T: Record<string, string> = C.text;
const ICONS: Record<string, any> = { ArrowRight, BookOpen, Users };
const shipHangar = img(C.images.shipHangar);


const PATREON_URL = hydrate(C.data.PATREON_URL, ICONS);

const tiers = hydrate(C.data.tiers, ICONS);


export default function CoursePage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${shipHangar})` }} />

        <div className="absolute inset-0 bg-gradient-to-b from-[#0a2a3a]/80 via-[#0a2a3a]/70 to-[#1a3a47]/90" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-white mb-6">{T["philosophers-in-the-verse"]}</h1>
          <p className="text-xl text-[#7DD3E8] max-w-2xl mx-auto">{T["a-philosophy-course-for-people-who"]}</p>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-gradient-to-b from-[#1a3a47] to-[#0a2a3a]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-white text-center mb-8">{T["how-it-works"]}</h2>
          <p className="text-white/80 text-lg leading-relaxed text-center max-w-3xl mx-auto">{T["each-week-takes-one-claim-from"]}</p>
        </div>
      </section>

      {/* Two ways to join */}
      <section className="py-20 bg-[#0a2a3a]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-white text-center mb-12">{T["two-ways-to-join"]}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tiers.map((tier) =>
            <div
              key={tier.name}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-lg border border-white/20 flex flex-col gap-3">

                <tier.icon className="w-10 h-10 text-[#7DD3E8]" />
                <h3 className="text-xl font-semibold text-white">{tier.name}</h3>
                <p className="text-[#7DD3E8] font-medium">{tier.price}</p>
                <p className="text-white/70">{tier.description}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* This term */}
      <section className="py-20 bg-gradient-to-b from-[#0a2a3a] to-[#1a3a47]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">{T["this-term-personal-identity"]}</h2>
          <p className="text-white/80 text-lg leading-relaxed max-w-3xl mx-auto mb-10">{T["eight-weeks-on-what-a-person"]}{' '}
            <a href={T["href-tolle-lege"]} className="text-[#7DD3E8] underline hover:text-white">{T["tolle-lege"]}</a>{' '}{T["page"]}</p>
          <a
            href={PATREON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#7DD3E8] text-[#0a2a3a] font-medium rounded-full hover:bg-[#5DBCD2] transition-colors duration-300">{T["join-on-patreon"]}<ArrowRight size={18} />
          </a>
          <p className="text-white/50 text-sm mt-12 max-w-2xl mx-auto">{T["mihlab-is-an-independent-fan-project"]}</p>
        </div>
      </section>
    </Layout>);

}
