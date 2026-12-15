import { Layout } from '@/components/Layout';
import { Mail, MapPin, Twitter, Github, MessageCircle } from 'lucide-react';
import { useState } from 'react';

import _C from '@/content/contact.json';
import { hydrate, img } from '@/lib/content';
const C: any = _C;
const T: Record<string, string> = C.text;
const ICONS: Record<string, any> = { Mail, MapPin, Twitter, Github, MessageCircle };
const earthOrbit = img(C.images.earthOrbit);


export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Sends the message to the MIHLab Hub (it arrives as an Inquiry). If the Hub can't be
  // reached, it falls back to opening the visitor's own email app, addressed to Montaque.
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [honeypot, setHoneypot] = useState('');
  const openEmailApp = () => {
    const subject = formData.subject || `Message from ${formData.name || 'the MIHLab website'}`;
    const body = `${formData.message}\n\n— ${formData.name}${formData.email ? ` (${formData.email})` : ''}`;
    window.location.href =
      `mailto:montaque@mihlab.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const hub = (C.data.HUB_URL || '').replace(/\/$/, '');
    if (!hub) return openEmailApp();
    setStatus('sending');
    try {
      const res = await fetch(`${hub}/api/method/mihlab_hub.api.submit_inquiry`, {
        method: 'POST',
        body: new URLSearchParams({ ...formData, website: honeypot }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('idle');
      openEmailApp();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <Layout>
      {/* Hero */}
      <section data-ev-id="ev_dbeb87ee85" className="relative py-32 overflow-hidden">
        <div data-ev-id="ev_d2779da84e"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${earthOrbit})` }} />

        <div data-ev-id="ev_fb2ecb1792" className="absolute inset-0 bg-gradient-to-b from-[#0a2a3a]/80 via-[#0a2a3a]/70 to-[#1a3a47]/90" />
        
        <div data-ev-id="ev_a2d1d4724e" className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 data-ev-id="ev_5fa3f0c831" className="text-4xl md:text-5xl font-semibold text-white mb-6">{T["contact"]}</h1>
          <p data-ev-id="ev_9099c03808" className="text-xl text-[#7DD3E8] max-w-2xl mx-auto">{T["get-in-touch-with-the-mihlab"]}</p>
        </div>
      </section>

      {/* Contact Content */}
      <section data-ev-id="ev_ea1d5de379" className="py-20 bg-gradient-to-b from-[#1a3a47] to-[#0a2a3a]">
        <div data-ev-id="ev_e6deecaf32" className="max-w-6xl mx-auto px-6">
          <div data-ev-id="ev_892202f6f4" className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div data-ev-id="ev_ea7beef372">
              <h2 data-ev-id="ev_feaff4367f" className="text-2xl font-semibold text-white mb-8">{T["get-in-touch"]}</h2>
              
              <div data-ev-id="ev_28a36c4abb" className="flex flex-col gap-6">
                <div data-ev-id="ev_bd2d397d8e" className="flex items-start gap-4">
                  <div data-ev-id="ev_e672a4c14e" className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/20">
                    <Mail className="w-6 h-6 text-[#7DD3E8]" />
                  </div>
                  <div data-ev-id="ev_73fda9d387">
                    <h3 data-ev-id="ev_3921b60374" className="font-semibold text-white mb-1">{T["email"]}</h3>
                    <a data-ev-id="ev_60632e9af2" href={T["href-mailto-montaque-mihlab-org"]} className="text-white/70 hover:text-[#7DD3E8] transition-colors">{T["montaque-mihlab-org"]}</a>
                  </div>
                </div>
                
                <div data-ev-id="ev_ab5a694c73" className="flex items-start gap-4">
                  <div data-ev-id="ev_74187d5067" className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/20">
                    <MessageCircle className="w-6 h-6 text-[#7DD3E8]" />
                  </div>
                  <div data-ev-id="ev_6a28a1f20f">
                    <h3 data-ev-id="ev_8e1b75cbbb" className="font-semibold text-white mb-1">{T["discord"]}</h3>
                    <p data-ev-id="ev_43a8ebbd3a" className="text-white/70">{T["join-our-community-for-discussions"]}</p>
                  </div>
                </div>
                
                <div data-ev-id="ev_3961880d1d" className="flex items-start gap-4">
                  <div data-ev-id="ev_6292c3ec90" className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/20">
                    <MapPin className="w-6 h-6 text-[#7DD3E8]" />
                  </div>
                  <div data-ev-id="ev_fce468ee2c">
                    <h3 data-ev-id="ev_f38d3a409e" className="font-semibold text-white mb-1">{T["location"]}</h3>
                    <p data-ev-id="ev_52def5e934" className="text-white/70">{T["virtual-lab-with-global-collaborators"]}</p>
                  </div>
                </div>
              </div>
              
              {/* Social Links */}
              <div data-ev-id="ev_a76dda4295" className="mt-10">
                <h3 data-ev-id="ev_d251b5b2ef" className="font-semibold text-white mb-4">{T["follow-us"]}</h3>
                <div data-ev-id="ev_ae36727610" className="flex items-center gap-4">
                  <a data-ev-id="ev_e9a0a37804"
                  href={T["href-item"]}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-[#7DD3E8] hover:bg-white/20 transition-colors border border-white/20">

                    <Twitter size={20} />
                  </a>
                  <a data-ev-id="ev_ef7265a219"
                  href={T["href-https-github-com-mihlab-org"]} target="_blank" rel="noopener noreferrer" aria-label={T["aria-label-mihlab-on-github"]}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-[#7DD3E8] hover:bg-white/20 transition-colors border border-white/20">

                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div data-ev-id="ev_8629934918" className="bg-white/10 backdrop-blur-sm p-8 rounded-lg border border-white/20">
              <h2 data-ev-id="ev_ef21e1eeb1" className="text-2xl font-semibold text-white mb-6">{T["send-a-message"]}</h2>
              
              <form data-ev-id="ev_b2309bd2f5" onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div data-ev-id="ev_086e9ce26d">
                  <label data-ev-id="ev_a4699404e2" htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">{T["name"]}</label>
                  <input data-ev-id="ev_4da6cc9613"
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7DD3E8] focus:border-transparent text-white placeholder-white/40"
                  placeholder={T["placeholder-your-name"]} />

                </div>
                
                <div data-ev-id="ev_850d6abb72">
                  <label data-ev-id="ev_1529b48ada" htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">{T["email-2"]}</label>
                  <input data-ev-id="ev_2209d8bf7e"
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7DD3E8] focus:border-transparent text-white placeholder-white/40"
                  placeholder={T["placeholder-your-email-com"]} />

                </div>
                
                <div data-ev-id="ev_75df73cc1d">
                  <label data-ev-id="ev_64252a6d86" htmlFor="subject" className="block text-sm font-medium text-white/80 mb-2">{T["subject"]}</label>
                  <select data-ev-id="ev_fc6003c0e0"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7DD3E8] focus:border-transparent text-white">

                    <option data-ev-id="ev_2bd439d118" value="" className="bg-[#1a3a47]">{T["select-a-topic"]}</option>
                    <option data-ev-id="ev_0e24019b7f" value="collaboration" className="bg-[#1a3a47]">{T["research-collaboration"]}</option>
                    <option data-ev-id="ev_dc852ba779" value="join" className="bg-[#1a3a47]">{T["join-the-lab"]}</option>
                    <option data-ev-id="ev_0f6d5bfafb" value="participate" className="bg-[#1a3a47]">{T["research-participation"]}</option>
                    <option data-ev-id="ev_afd49bad5e" value="media" className="bg-[#1a3a47]">{T["media-inquiry"]}</option>
                    <option data-ev-id="ev_b756bc32f8" value="other" className="bg-[#1a3a47]">{T["other"]}</option>
                  </select>
                </div>
                
                <div data-ev-id="ev_a8dc967da6">
                  <label data-ev-id="ev_6b099fd302" htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">{T["message"]}</label>
                  <textarea data-ev-id="ev_2a320a9ac2"
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7DD3E8] focus:border-transparent text-white placeholder-white/40 resize-none"
                  placeholder={T["placeholder-tell-us-about-your"]} />

                </div>
                
                <input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />
                {status === 'sent' && <p className="text-[#7DD3E8]">{T["form-sent"]}</p>}
                <button data-ev-id="ev_64d6d65f50"
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-3 bg-[#7DD3E8] text-[#0a2a3a] font-medium rounded-lg hover:bg-[#5DBCD2] transition-colors">{T["send-message"]}</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>);

}