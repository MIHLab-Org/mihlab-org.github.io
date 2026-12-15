import { Link } from 'react-router';
import { Mail, Twitter, Github } from 'lucide-react';
import _C from '@/content/footer.json';
import { hydrate, img } from '@/lib/content';
const C: any = _C;
const T: Record<string, string> = C.text;
const ICONS: Record<string, any> = { Mail, Twitter, Github };



export function Footer() {
  return (
    <footer data-ev-id="ev_ce84c34fae" className="bg-[#0a1929] border-t border-[#7DD3E8]/10">
      <div data-ev-id="ev_2b7b685a19" className="max-w-7xl mx-auto px-6 py-16">
        <div data-ev-id="ev_e5d8e7dded" className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Lab Info */}
          <div data-ev-id="ev_1ea444df2f">
            <div data-ev-id="ev_b8e5c114e8" className="flex items-center gap-3 mb-4">
              <svg data-ev-id="ev_1590297965" viewBox="0 0 50 50" className="w-10 h-10 text-[#7DD3E8]">
                <circle data-ev-id="ev_69098bdd50" cx="25" cy="25" r="4" fill="currentColor" />
                <circle data-ev-id="ev_4fcfad1f9e" cx="25" cy="25" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <circle data-ev-id="ev_7d62420bd1" cx="25" cy="25" r="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <circle data-ev-id="ev_1b6da81220" cx="25" cy="25" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <line data-ev-id="ev_abfddd6463" x1="25" y1="3" x2="25" y2="12" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span data-ev-id="ev_a3ed971686" className="text-lg font-semibold text-white">{T["mihlab"]}</span>
            </div>
            <p data-ev-id="ev_2d5e68bd3d" className="text-sm text-[#a0c4d4] leading-relaxed">{T["the-moral-imagination-and-hope-laboratory"]}</p>
            <p data-ev-id="ev_e97edaad17" className="text-sm text-[#6b8a99] mt-2">{T["philosophy-for-the-real-world"]}</p>
          </div>

          {/* Contact */}
          <div data-ev-id="ev_3e42f8220f">
            <h3 data-ev-id="ev_b0fd9121d1" className="text-lg font-semibold text-white mb-4">{T["contact-us"]}</h3>
            <div data-ev-id="ev_dfccffcd89" className="flex flex-col gap-3 text-sm text-[#a0c4d4]">
              <a data-ev-id="ev_090d5b0d55" href={T["href-mailto-montaque-mihlab-org"]} className="hover:text-[#7DD3E8] transition-colors flex items-center gap-2">
                <Mail size={16} />{T["montaque-mihlab-org"]}</a>
              <div data-ev-id="ev_b3f8fd4d81" className="flex items-center gap-4 mt-2">
                <a data-ev-id="ev_9e81843ae4" href={T["href-item"]} className="hover:text-[#7DD3E8] transition-colors">
                  <Twitter size={20} />
                </a>
                <a data-ev-id="ev_7520dd6b8c" href={T["href-https-github-com-mihlab-org"]} target="_blank" rel="noopener noreferrer" aria-label={T["aria-label-mihlab-on-github"]} className="hover:text-[#7DD3E8] transition-colors">
                  <Github size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Get Involved */}
          <div data-ev-id="ev_da500c8d53">
            <h3 data-ev-id="ev_ea2006cae0" className="text-lg font-semibold text-white mb-4">{T["get-involved"]}</h3>
            <div data-ev-id="ev_77e138fcce" className="flex flex-col gap-2 text-sm">
              <Link to={T["to-participate"]} className="text-[#a0c4d4] hover:text-[#7DD3E8] transition-colors">{T["join-as-a-researcher"]}</Link>
              <Link to={T["to-participate-2"]} className="text-[#a0c4d4] hover:text-[#7DD3E8] transition-colors">{T["collaborate-with-us"]}</Link>
              <Link to={T["to-participate-3"]} className="text-[#a0c4d4] hover:text-[#7DD3E8] transition-colors">{T["participate-in-research"]}</Link>
            </div>
          </div>
        </div>

        <div data-ev-id="ev_dabd54a6cb" className="border-t border-[#7DD3E8]/10 mt-12 pt-8 text-center text-sm text-[#6b8a99]">
          <p data-ev-id="ev_3cd571d3c9">© {new Date().getFullYear()}{T["the-moral-imagination-and-hope-laboratory-2"]}</p>
        </div>
      </div>
    </footer>);

}