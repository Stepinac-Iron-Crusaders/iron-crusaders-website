import { Link } from "react-router-dom";
import { AnimatedPage } from "../components/AnimatedPage";
// import { PlaceholderImage } from "../components/PlaceholderImage";
import SponsorsGrid from "../components/SponsorsGrid";
import { SPONSORS, TIERS } from "../data/sponsors";
import { MagneticWrap, MagneticButton } from "../components/MagneticButton";
// import { GoFundMeEmbed } from "../components/GoFundMeEmbed";

const DONORS = [
  { name: "Justin Paulino", amount: 10 },
  { name: "Kimberly Sussman", amount: 100 },
  { name: "Diana Camacho", amount: 140 },
  { name: "Quamar Naqash", amount: 20 },
  { name: "Jacquelyn Hernandez", amount: 100 },
  { name: "Srilakshmi Jonnalagadda", amount: 200 },
  { name: "Wilson Ramos", amount: 40 },
  { name: "Carolina Bustamante-filacouris", amount: 40 },
  { name: "Frank Massaregli", amount: 200 },
  { name: "Tino D'Abruzzo", amount: 25 },
  { name: "Anonymous", amount: 500 },
  { name: "Renny Alex", amount: 200 },
  { name: "Anonymous", amount: 500 },
  { name: "Karen Rebholz", amount: 460 },
  { name: "Shane Reiff", amount: 250 },
  { name: "Veronica Smith", amount: 250 },
  { name: "Ann Di Zenzo-Munchoff", amount: 250 },
  { name: "Michael Harris", amount: 240 },
  { name: "Joel Gomez", amount: 200 },
  { name: "Angelina Young", amount: 200 },
  { name: "Aidan Kilcoyne", amount: 200 },
  { name: "Patricia Robinson", amount: 190 },
  { name: "Ravinder Annamaneni", amount: 175 },
  { name: "Kristi Keith", amount: 150 },
  { name: "Dharani Arya", amount: 150 },
  { name: "Meghan Munchoff", amount: 150 },
  { name: "David Nieves", amount: 150 },
  { name: "Lisa Otto", amount: 150 },
  { name: "Marianela Rodriguez", amount: 100 },
  { name: "Ashok Kesani", amount: 100 },
  { name: "Helen Brosnan", amount: 100 },
  { name: "Carlos Gonzalez", amount: 100 },
  { name: "Helen Brosnan", amount: 100 },
  { name: "Alex Giardini", amount: 100 },
  { name: "Anonymous", amount: 100 },
  { name: "Anna Rooney", amount: 100 },
  { name: "Sylvie Estrella", amount: 100 },
  { name: "Vivian Himmelstein", amount: 100 },
  { name: "Kevin Skehill", amount: 100 },
  { name: "Jean Rooney", amount: 100 },
  { name: "Barbara Rooney", amount: 100 },
  { name: "Stephen Reiff", amount: 100 },
  { name: "Valinda Brady", amount: 100 },
  { name: "Helen Brosnan", amount: 100 },
  { name: "David Gold", amount: 100 },
  { name: "Stephen Nichols", amount: 100 },
  { name: "Melanie Kilcoyne", amount: 100 },
  { name: "Gertrude Boyle", amount: 100 },
  { name: "Luis Gonzalez", amount: 100 },
  { name: "Peter Ponga", amount: 100 },
  { name: "Christina Clarke", amount: 100 },
  { name: "Siobhan Kilcoyne", amount: 100 },
  { name: "Marie Flynn", amount: 100 },
  { name: "Declan Delahunty", amount: 100 },
  { name: "Sridhar Balusu", amount: 100 },
  { name: "Jonathan Keogh", amount: 100 },
  { name: "Michael Estatico", amount: 100 },
  { name: "Christine Conlan", amount: 100 },
  { name: "Adam DiZenzo", amount: 100 },
  { name: "Kerri Peyton", amount: 100 },
  { name: "Helen Brosnan", amount: 100 },
  { name: "Sharon Keogh", amount: 100 },
  { name: "Marie Redfield", amount: 100 },
  { name: "Liz Burke", amount: 100 },
  { name: "Kethan Dixon", amount: 100 },
  { name: "Danielle Dedivani", amount: 100 },
  { name: "Anonymous", amount: 100 },
  { name: "Sarah Tiller", amount: 100 },
  { name: "Liam McCartney", amount: 100 },
  { name: "Monica Carman", amount: 100 },
  { name: "Sara Varghese", amount: 100 },
  { name: "Rufus Chacko John", amount: 100 },
  { name: "Stephanie Yordan", amount: 100 },
  { name: "Luke Malachi", amount: 80 },
  { name: "Thomas Gernon", amount: 75 },
  { name: "Annmarie Baldanti", amount: 75 },
  { name: "Julio Agosto", amount: 75 },
  { name: "Anonymous", amount: 75 },
  { name: "Alex Andrews", amount: 60 },
  { name: "Yudelka Alba", amount: 50 },
  { name: "Anonymous", amount: 50 },
  { name: "Angela Devora Rivas", amount: 50 },
  { name: "Aida Rivas-Gold", amount: 50 },
  { name: "Anonymous", amount: 50 },
  { name: "Anthony Coppola", amount: 50 },
  { name: "Jason Crilley", amount: 50 },
  { name: "Mark Giardini", amount: 50 },
  { name: "Sailaja Ganga", amount: 50 },
  { name: "Ginimol Joseph", amount: 50 },
  { name: "Ryan Keogh", amount: 50 },
  { name: "Gabrielle Robinson", amount: 50 },
  { name: "Pam Moxey", amount: 50 },
  { name: "Mary Ellen Skehill", amount: 50 },
  { name: "Anil Abraham", amount: 50 },
  { name: "Alex Andrews", amount: 50 },
  { name: "Gisela Santana", amount: 50 },
  { name: "Jen, Kevin, and Colin Liebertz", amount: 50 },
  { name: "Loretta Maloney", amount: 50 },
  { name: "Christopher Gummadi", amount: 50 },
  { name: "Zania Anderson", amount: 50 },
  { name: "Arun Menezes", amount: 50 },
  { name: "Samantha Acunto", amount: 50 },
  { name: "Anonymous", amount: 50 },
  { name: "Ugo Chiulli", amount: 50 },
  { name: "Jacob Kurian", amount: 50 },
  { name: "Hilda Gonzalez", amount: 50 },
  { name: "Randall Nieves", amount: 50 },
  { name: "Sarita Dixon", amount: 50 },
  { name: "Paul Quadras", amount: 50 },
  { name: "Colleen Meehan", amount: 50 },
  { name: "Constance Brodeur Sassi", amount: 50 },
  { name: "Jesse Hernandez", amount: 50 },
  { name: "Julianna Estatico", amount: 50 },
  { name: "Ann Cedrone", amount: 50 },
  { name: "Steven Skehill", amount: 50 },
  { name: "Debra Forte", amount: 50 },
  { name: "Paul Carty", amount: 50 },
  { name: "Finney Thomas", amount: 50 },
  { name: "Angela Epstein", amount: 50 },
  { name: "Denise Miata", amount: 50 },
  { name: "Komal Juneja", amount: 50 },
  { name: "Doug Moody", amount: 50 },
  { name: "Theodore Otto", amount: 50 },
  { name: "Katelyn O'Connor", amount: 50 },
  { name: "Anonymous", amount: 30 },
  { name: "Anonymous", amount: 30 },
  { name: "Pamela Dolan", amount: 30 },
  { name: "Carmela DiRienzo", amount: 30 },
  { name: "Girrard Del Pilar", amount: 25 },
  { name: "Theresa Cayton", amount: 25 },
  { name: "Girrard Del Pilar", amount: 25 },
  { name: "Georgina Cabreja", amount: 25 },
  { name: "Chris Giardini", amount: 25 },
  { name: "Angel Alsina", amount: 25 },
  { name: "Ashok Datia", amount: 25 },
  { name: "Patricia McGrath", amount: 25 },
  { name: "Kathleen DeRogatis", amount: 25 },
  { name: "Nicole Nicholas", amount: 25 },
  { name: "Stephanie Knox", amount: 25 },
  { name: "Laurie Rebholz", amount: 25 },
  { name: "Joseph Uthuppan", amount: 25 },
  { name: "Amanda Munchoff", amount: 25 },
  { name: "Norma Melendez", amount: 20 },
  { name: "Mark Wurden", amount: 20 },
  { name: "Anonymous", amount: 20 },
  { name: "Gina Tomassi", amount: 20 },
  { name: "Keelan O'Cleirigh", amount: 20 },
  { name: "Vaishali Desai", amount: 20 },
  { name: "Tanya Ruiz", amount: 10 },
  
  
  
  
  
  
];

export default function Sponsors() {
  return (
        <AnimatedPage>
<>
      <section className="relative overflow-hidden border-b border-zinc-800 bg-zinc-950">
        <div aria-hidden="true" className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-red-600/40 to-transparent" />
        <div className="mx-auto max-w-[1280px] px-4 py-12 lg:px-8 lg:py-16">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="text-zinc-700">/</span>
            <span className="text-zinc-300">Sponsors</span>
          </div>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-8 bg-red-600" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-red-500">Partners • 501(c)(3) Tax-Deductible</span>
              </div>
              <h1 className="text-[36px] font-black uppercase leading-[0.9] tracking-[-0.03em] text-white sm:text-[52px]">
                Sponsor
                <br />
                <span className="text-zinc-500">Us</span>
              </h1>
              <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-zinc-400">
                Every dollar goes to materials, machining, travel, and outreach — directly into student learning. Join 11 companies and families funding the 2025–26 season.
              </p>
              <div className="mt-6 flex gap-3">
                <MagneticWrap>
                  <Link
                    to="/contact?subject=Sponsorship"
                    data-cursor="hover"
                    className="inline-flex items-center justify-center bg-red-600 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_6px_20px_rgba(220,38,38,0.35)] transition-colors hover:bg-red-700"
                  >
                    Sponsor via Form →
                  </Link>
                </MagneticWrap>
                <MagneticWrap strength={0.28}>
                  <MagneticButton
                    onClick={() => document.getElementById("tiers")?.scrollIntoView({ behavior: "smooth" })}
                    className="border border-zinc-700 bg-zinc-900 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-zinc-800 hover:border-zinc-600"
                  >
                    View Tiers
                  </MagneticButton>
                </MagneticWrap>
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wide text-zinc-600">W-9 + receipt on request • Contact: engineeringclub@stepinac.org</p>
            </div>
            <div className="border border-zinc-800 bg-zinc-900 p-6">
              <h3 className="text-xs font-black uppercase tracking-[0.12em] text-white">Where Your Gift Goes</h3>
              <div className="mt-4 space-y-4">
                {[
                  { label: "Robot Materials & Fab", pct: 10, cost: "$11k" },
                  { label: "Travel & Regionals", pct: 0, cost: "$11k" },
                  { label: "Apparel", pct: 0, cost: "$600" },
                  { label: "Outreach & STEM", pct: 0, cost: "$1k" },
                ].map((r) => (
                  <div key={r.label}>
                    <div className="flex justify-between font-mono text-xs">
                      <span className="text-zinc-400">{r.label}</span>
                      <span className="font-bold text-white">{r.cost}</span>
                    </div>
                    <div className="mt-1 h-1.5 bg-zinc-800">
                      <div className="h-full bg-red-600" style={{ width: `${r.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-zinc-800 pt-4 text-center font-mono text-xs text-zinc-500">Season budget ~$31k • Transparent accounting</div>
            </div>
          </div>
        </div>
      </section>

      <section id="tiers" className="border-b border-zinc-800 bg-zinc-900">
        <div className="mx-auto max-w-[1280px] px-4 py-12 lg:px-8 lg:py-14">
          <h2 className="text-[28px] font-black uppercase tracking-[-0.02em] text-white">Sponsorship Tiers</h2>
          <p className="mt-2 text-sm text-zinc-400">All tiers include website listing and thank-you social post. Higher tiers stack all lower perks.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {TIERS.map((t) => (
              <div key={t.name} className="flex flex-col border border-zinc-800 bg-zinc-950">
                <div className={`px-5 py-3 text-center font-mono text-xs font-black uppercase tracking-[0.12em] ${t.accent}`}>{t.name} • {t.price}</div>
                <div className="flex-1 p-6">
                  <ul className="space-y-2">
                    {t.perks.map((p) => (
                      <li key={p} className="flex gap-2 text-sm text-zinc-300"><span className="mt-2 h-1 w-1 shrink-0 bg-red-600" /> {p}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-6 pt-0">
                  <MagneticWrap className="w-full">
                    <Link
                      to={`/contact?tier=${encodeURIComponent(t.name)}`}
                      data-cursor="hover"
                      className="block w-full border border-zinc-700 bg-zinc-900 py-3 text-center text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-zinc-800 hover:border-zinc-600"
                    >
                      Choose {t.name}
                    </Link>
                  </MagneticWrap>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-800 bg-zinc-950">
        <div className="mx-auto max-w-[1280px] px-4 py-12 lg:px-8 lg:py-14">
          <div className="mx-auto max-w-2xl border border-zinc-800 bg-zinc-900 p-6 text-center lg:p-8">
            <h2 className="text-sm font-black uppercase tracking-[0.08em] text-white">Ready to Sponsor?</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">Email us with the subject "Sponsorship — (tier)" and we'll follow up within 24 hours with a W-9, receipt, and next steps.</p>
            <MagneticWrap>
              <Link
                to="/contact?subject=Sponsorship%20%E2%80%94%20Tier%20Inquiry"
                data-cursor="hover"
                className="mt-6 inline-flex items-center justify-center bg-red-600 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_8px_24px_rgba(220,38,38,0.35)] transition-colors hover:bg-red-700"
              >
                Contact via Form →
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-800 bg-zinc-950">
        <div className="mx-auto max-w-[1280px] px-4 py-12 lg:px-8 lg:py-14">
          <div className="mx-auto max-w-4xl">
            
            <div className="text-center">
              <div className="mb-3 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-red-600" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-red-500">
                  Individual Support
                </span>
                <span className="h-px w-8 bg-red-600" aria-hidden="true" />
              </div>
      
              <h2 className="text-[28px] font-black uppercase tracking-[-0.02em] text-white sm:text-[34px]">
                Support the Iron Crusaders
              </h2>
      
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
                Not a company? You can still help us build our robot, compete,
                and bring STEM opportunities to our community.
              </p>
            </div>
      
            {/* GoFundMe */}
            <div className="mx-auto mt-8 max-w-[650px] overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl">
              <div className="border-b border-zinc-800 bg-zinc-950 px-5 py-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500">
                    FUNDRAISING CAMPAIGN
                  </span>
      
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-red-500">
                    #11815
                  </span>
                </div>
              </div>
      
              <div className="flex justify-center bg-white p-2 sm:p-4">
                <iframe
                  src="https://www.gofundme.com/f/help-the-iron-crusaders-make-robotics-accessible-4-all-teams/widget/medium"
                  className="h-[225px] w-full max-w-[600px] border-0"
                  title="Support the Iron Crusaders on GoFundMe"
                />
              </div>
            </div>
      
            <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-600">
              Donations processed securely through GoFundMe
            </p>
            {/* Donor Roll */}
            <div className="mx-auto mt-8 max-w-[650px] border border-zinc-800 bg-zinc-900">
              <div className="border-b border-zinc-800 bg-zinc-950 px-5 py-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500">
                    INDIVIDUAL SUPPORTERS
                  </span>
            
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-red-500">
                    THANK YOU
                  </span>
                </div>
              </div>
            
              {DONORS.length > 0 ? (
                <div className="relative h-[220px] overflow-hidden bg-zinc-950">
                  {/* Top fade */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 bg-gradient-to-b from-zinc-950 to-transparent"
                  />
            
                  {/* Bottom fade */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-12 bg-gradient-to-t from-zinc-950 to-transparent"
                  />
            
                  <div className="donor-scroll absolute left-0 right-0 top-0">
                    {[...DONORS, ...DONORS].map((donor, index) => (
                      <div
                        key={`${donor.name}-${donor.amount}-${index}`}
                        className="flex items-center justify-between border-b border-zinc-900 px-5 py-4"
                      >
                        <div className="flex items-center gap-3">
                          <span className="h-1.5 w-1.5 bg-red-600" />
            
                          <span className="font-mono text-sm font-medium text-zinc-300">
                            {donor.name}
                          </span>
                        </div>
            
                        <span className="font-mono text-sm font-bold text-white">
                          ${donor.amount.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
            
                  <style>{`
                    @keyframes donorScroll {
                      from {
                        transform: translateY(0);
                      }
            
                      to {
                        transform: translateY(-50%);
                      }
                    }
            
                    .donor-scroll {
                      animation: donorScroll 18s linear infinite;
                    }
            
                    .donor-scroll:hover {
                      animation-play-state: paused;
                    }
            
                    @media (prefers-reduced-motion: reduce) {
                      .donor-scroll {
                        animation: none;
                      }
                    }
                  `}</style>
                </div>
              ) : (
                <div className="flex h-[120px] items-center justify-center bg-zinc-950">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-zinc-600">
                    Support the Iron Crusaders Today
                  </span>
                </div>
              )}
            </div>
      
          </div>
        </div>
      </section>
  
      <section className="border-b border-zinc-800 bg-zinc-950">
        <div className="mx-auto max-w-[1280px] px-4 py-12 lg:px-8 lg:py-14">
          <h2 className="text-center font-mono text-xs font-bold uppercase tracking-[0.12em] text-zinc-500">Our Sponsors</h2>
          <div className="mt-8">
            <SponsorsGrid sponsors={SPONSORS} />
          </div>
          <div className="mt-10 flex flex-col items-center gap-3">
            <p className="text-sm text-zinc-400">Want to see your logo here next season?</p>
            <MagneticWrap>
              <Link
                to="/contact?tier=Crusader"
                data-cursor="hover"
                className="inline-flex items-center justify-center bg-white px-8 py-3 text-xs font-black uppercase tracking-[0.14em] text-zinc-900 shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-colors hover:bg-zinc-100"
              >
                Become a Sponsor
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </section>

      {/*
      <section className="bg-zinc-900">
        <div className="mx-auto max-w-[1280px] px-4 py-8 lg:px-8">
          <PlaceholderImage label="SPONSOR BANNER & ROBOT LOGO PREVIEW PLACEHOLDER" className="aspect-[3/1]" />
        </div>
      </section>
      */}
  
    </>
    </AnimatedPage>
  );
}
