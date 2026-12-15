import { Layout } from '@/components/Layout';
import { Users, GraduationCap, Microscope, Heart, ArrowRight } from 'lucide-react';

import _C from '@/content/participate.json';
import { hydrate, img } from '@/lib/content';
const C: any = _C;
const T: Record<string, string> = C.text;
const ICONS: Record<string, any> = { Users, GraduationCap, Microscope, Heart, ArrowRight };
const stationEarth = img(C.images.stationEarth);


const opportunities = hydrate(C.data.opportunities, ICONS);


export default function Participate() {
  return (
    <Layout>
      {/* Hero */}
      <section data-ev-id="ev_06ab37e3f5" className="relative py-32 overflow-hidden">
        <div data-ev-id="ev_5cdaf97cd2"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${stationEarth})` }} />

        <div data-ev-id="ev_4c87abbd7f" className="absolute inset-0 bg-gradient-to-b from-[#0a2a3a]/80 via-[#0a2a3a]/70 to-[#1a3a47]/90" />
        
        <div data-ev-id="ev_38f1502145" className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 data-ev-id="ev_68803723c9" className="text-4xl md:text-5xl font-semibold text-white mb-6">{T["participate"]}</h1>
          <p data-ev-id="ev_8511258634" className="text-xl text-[#7DD3E8] max-w-2xl mx-auto">{T["we-are-always-looking-for-curious"]}</p>
        </div>
      </section>

      {/* Opportunities */}
      <section data-ev-id="ev_58a701fabb" className="py-20 bg-gradient-to-b from-[#1a3a47] to-[#0a2a3a]">
        <div data-ev-id="ev_20f5591561" className="max-w-6xl mx-auto px-6">
          <h2 data-ev-id="ev_d4f91879a3" className="text-2xl md:text-3xl font-semibold text-white text-center mb-12">{T["opportunities"]}</h2>
          
          <div data-ev-id="ev_591b89e140" className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {opportunities.map((opp, index) =>
            <div data-ev-id="ev_0336bdb04b"
            key={index}
            className="bg-white/10 backdrop-blur-sm p-8 rounded-lg border border-white/20">

                <opp.icon className="w-10 h-10 text-[#7DD3E8] mb-4" />
                <h3 data-ev-id="ev_382c479736" className="text-xl font-semibold text-white mb-3">
                  {opp.title}
                </h3>
                <p data-ev-id="ev_72fa384373" className="text-white/70 mb-6">
                  {opp.description}
                </p>
                <div data-ev-id="ev_88121f0172">
                  <h4 data-ev-id="ev_938184d50c" className="text-sm font-semibold text-[#7DD3E8] mb-3">{T["what-we-re-looking-for"]}</h4>
                  <ul data-ev-id="ev_16d97ebb6a" className="flex flex-col gap-2">
                    {opp.requirements.map((req, i) =>
                  <li data-ev-id="ev_ff2372a341" key={i} className="flex items-start gap-2 text-sm text-white/60">
                        <span data-ev-id="ev_d9d49440d3" className="w-1.5 h-1.5 bg-[#7DD3E8] rounded-full mt-1.5 flex-shrink-0" />
                        {req}
                      </li>
                  )}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section data-ev-id="ev_02bab8ace8" className="py-20 bg-[#0a2a3a]">
        <div data-ev-id="ev_340c536177" className="max-w-4xl mx-auto px-6">
          <h2 data-ev-id="ev_edd42f64fa" className="text-2xl md:text-3xl font-semibold text-white text-center mb-12">{T["how-to-get-involved"]}</h2>
          
          <div data-ev-id="ev_91f0be57cf" className="bg-white/10 backdrop-blur-sm p-8 rounded-lg border border-white/20">
            <div data-ev-id="ev_e7300bd78b" className="flex flex-col gap-6">
              <div data-ev-id="ev_b062a0decb" className="flex items-start gap-4">
                <div data-ev-id="ev_ee8285b826" className="w-8 h-8 bg-[#7DD3E8] text-[#0a2a3a] rounded-full flex items-center justify-center flex-shrink-0 font-semibold">{T["1"]}</div>
                <div data-ev-id="ev_2e5791777b">
                  <h3 data-ev-id="ev_13372c36fb" className="font-semibold text-white mb-1">{T["reach-out"]}</h3>
                  <p data-ev-id="ev_b8986aab60" className="text-sm text-white/70">{T["send-us-an-email-introducing-yourself"]}</p>
                </div>
              </div>
              
              <div data-ev-id="ev_9bada61f1c" className="flex items-start gap-4">
                <div data-ev-id="ev_e69945d7a1" className="w-8 h-8 bg-[#7DD3E8] text-[#0a2a3a] rounded-full flex items-center justify-center flex-shrink-0 font-semibold">{T["2"]}</div>
                <div data-ev-id="ev_cc0982abcd">
                  <h3 data-ev-id="ev_e86768a248" className="font-semibold text-white mb-1">{T["share-your-work"]}</h3>
                  <p data-ev-id="ev_f44b326c96" className="text-sm text-white/70">{T["include-any-relevant-work-projects-or"]}</p>
                </div>
              </div>
              
              <div data-ev-id="ev_3d4eb0b7e6" className="flex items-start gap-4">
                <div data-ev-id="ev_d84bf7a41e" className="w-8 h-8 bg-[#7DD3E8] text-[#0a2a3a] rounded-full flex items-center justify-center flex-shrink-0 font-semibold">{T["3"]}</div>
                <div data-ev-id="ev_50551bc952">
                  <h3 data-ev-id="ev_be0f9ea5ca" className="font-semibold text-white mb-1">{T["connect"]}</h3>
                  <p data-ev-id="ev_fa324ee0ca" className="text-sm text-white/70">{T["we-ll-schedule-a-conversation-to"]}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section data-ev-id="ev_ffa4029342" className="py-20 bg-gradient-to-b from-[#0a2a3a] to-[#1a3a47]">
        <div data-ev-id="ev_1d50418d91" className="max-w-4xl mx-auto px-6 text-center">
          <h2 data-ev-id="ev_9e7510a3e5" className="text-2xl md:text-3xl font-semibold text-white mb-4">{T["ready-to-join"]}</h2>
          <p data-ev-id="ev_bff1716ba4" className="text-white/70 mb-8 max-w-xl mx-auto">{T["we-d-love-to-hear-from"]}</p>
          <a data-ev-id="ev_4c1036b74a"
          href={T["href-contact"]}
          className="inline-flex items-center gap-2 px-8 py-3 bg-[#7DD3E8] text-[#0a2a3a] font-medium rounded-full hover:bg-[#5DBCD2] transition-colors duration-300">{T["contact-us"]}<ArrowRight size={18} />
          </a>
        </div>
      </section>
    </Layout>);

}