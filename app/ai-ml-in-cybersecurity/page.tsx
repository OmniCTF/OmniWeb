import Link from '@/components/Link'
import Window from '@/components/Window'
import { WORKSHOPS } from '@/data/workshops'
import { genPageMetadata } from 'app/seo'
import { ArrowRight, ArrowUpRight, Bot, BookOpen, ShieldCheck } from 'lucide-react'

export const metadata = genPageMetadata({
  title: 'AI/ML in Cybersecurity',
  description:
    'How OmniCTF brings AI and machine learning topics into hands-on cybersecurity education, workshops, and challenge-based learning.',
})

const aiWorkshop = WORKSHOPS.find((workshop) => workshop.id === 'agentic-hacking')

export default function AiMlInCybersecurityPage() {
  return (
    <div className="w-full space-y-3 p-[var(--hypr-gap-out)]">
      <Window
        title="~/ai-ml-in-cybersecurity"
        meta="focus area"
        focus
        bodyClassName="p-6 sm:p-10 lg:p-14"
      >
        <div className="text-accent mb-5 flex items-center gap-2 text-xs font-semibold tracking-widest uppercase">
          <Bot className="h-4 w-4" aria-hidden />
          OmniCTF / focus areas
        </div>
        <h1 className="text-fg max-w-[19ch] text-3xl leading-tight font-semibold sm:text-5xl">
          AI/ML in Cybersecurity
        </h1>
        <p className="text-dim mt-6 max-w-[72ch] text-sm leading-relaxed sm:text-base">
          At OmniCTF, we work with LilaFold to explore how small machine learning models can help
          defenders spot suspicious activity on Linux systems.
        </p>
        <Link
          href="/cybersecurity"
          className="text-accent mt-5 inline-flex items-center gap-2 text-sm hover:underline"
        >
          Our cybersecurity work <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Window>

      <div className="grid gap-3 lg:grid-cols-2">
        <Window title="researcher" meta="OmniCTF" bodyClassName="p-6 sm:p-8">
          <section id="marasescu-mihnea-luca" className="scroll-mt-24">
            <h2 className="text-fg text-xl font-semibold sm:text-2xl">Marasescu Mihnea-Luca</h2>
            <p className="text-dim mt-2">
              Principal Investigator — AI/ML &amp; Cybersecurity Research
            </p>
            <a
              href="mailto:team@omnictf.com"
              className="text-accent mt-2 inline-block hover:underline"
            >
              team@omnictf.com
            </a>
            <h3 className="text-mute mt-6 text-xs tracking-widest uppercase">Published CVEs</h3>
            <ul className="text-accent mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {['CVE-2026-39903', 'CVE-2026-39921', 'CVE-2026-39922'].map((id) => (
                <li key={id}>
                  <a className="hover:underline" href={`https://www.cve.org/CVERecord?id=${id}`}>
                    {id}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </Window>
        <Window title="collaboration" meta="OmniCTF × LilaFold" bodyClassName="p-6 sm:p-8">
          <h2 className="text-fg text-xl font-semibold sm:text-2xl">LilaFold’s Lala L1-Lite</h2>
          <p className="text-dim mt-3 max-w-[70ch] text-sm leading-relaxed">
            Can a model small enough to run on a CPU flag individual steps in an attack? LilaFold
            tested a model with 3.3 million parameters on Linux hosts in a lab.
          </p>
          <div className="text-accent mt-5 flex flex-wrap gap-5 text-sm">
            <a href="https://lilafold.io/blog/lala-l1/" className="hover:underline">
              Read the benchmark ↗
            </a>
            <a href="https://huggingface.co/LilaFold/lala-l1" className="hover:underline">
              LilaFold/lala-l1 ↗
            </a>
          </div>
        </Window>
      </div>

      <Window title="organization" bodyClassName="grid gap-6 p-6 sm:p-8 lg:grid-cols-2">
        <section>
          <h2 className="text-mute text-xs tracking-widest uppercase">Operator</h2>
          <p className="text-dim mt-3 max-w-[65ch] text-sm leading-relaxed">
            <Link href="/" className="text-accent font-semibold hover:underline">
              OmniCTF
            </Link>{' '}
            is a cybersecurity competition and brand operated by{' '}
            <strong className="text-fg">ASOCIAȚIA OMNICYBR</strong>, a Romanian nonprofit
            association.
          </p>
        </section>
        <section>
          <h2 className="text-mute text-xs tracking-widest uppercase">Registration</h2>
          <p className="text-dim mt-3 max-w-[65ch] text-sm leading-relaxed">
            CIF: 55377548 · Registered in the Register of Associations and Foundations under no.
            85/30.07.2026
          </p>
        </section>
      </Window>

      <div className="grid gap-3 lg:grid-cols-2">
        <Window title="featured-session" meta="AI + security" bodyClassName="p-6 sm:p-8">
          <Bot className="text-accent mb-5 h-6 w-6" aria-hidden />
          <p className="text-mute text-xs tracking-widest uppercase">Workshop</p>
          <h2 className="text-fg mt-3 text-xl leading-snug font-semibold sm:text-2xl">
            {aiWorkshop?.title ?? 'Agentic hacking with uncensored AI models'}
          </h2>
          <p className="text-dim mt-4 text-sm leading-relaxed">
            This practitioner-led workshop at OmniCTF brings AI agents into the security
            conversation.
          </p>
          {aiWorkshop && (
            <p className="text-mute mt-5 text-sm">Speaker: {aiWorkshop.speaker.name}</p>
          )}
          <Link
            href="/#workshops-speakers"
            className="text-accent mt-6 inline-flex items-center gap-2 text-sm hover:underline"
          >
            View workshops and speakers <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </Window>

        <Window title="how-it-connects" meta="OmniCTF" bodyClassName="p-6 sm:p-8">
          <ShieldCheck className="text-accent mb-5 h-6 w-6" aria-hidden />
          <p className="text-mute text-xs tracking-widest uppercase">The wider program</p>
          <h2 className="text-fg mt-3 text-xl leading-snug font-semibold sm:text-2xl">
            Grounded in cybersecurity practice
          </h2>
          <p className="text-dim mt-4 text-sm leading-relaxed">
            Our event spans web security, reverse engineering, forensics, binary exploitation,
            cryptography, and OSINT. The AI workshop sits alongside those disciplines, giving the
            community a place to examine emerging tools in the context of security problems.
          </p>
          <Link
            href="/about"
            className="text-accent mt-6 inline-flex items-center gap-2 text-sm hover:underline"
          >
            About OmniCTF <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </Window>
      </div>

      <Window title="public-work" meta="learn by doing" bodyClassName="p-6 sm:p-8">
        <BookOpen className="text-accent mb-4 h-6 w-6" aria-hidden />
        <h2 className="text-fg text-xl font-semibold sm:text-2xl">Explore our public work</h2>
        <p className="text-dim mt-3 max-w-[70ch] text-sm leading-relaxed">
          See the challenges, technical writeups, and people behind OmniCTF. These public resources
          show the cybersecurity work that provides the foundation for our AI discussions.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <Link href="/blog" className="text-accent hover:underline">
            Read writeups ↗
          </Link>
          <Link href="/members" className="text-accent hover:underline">
            Meet the team ↗
          </Link>
          <a
            href="https://github.com/OmniCTF"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            GitHub projects ↗
          </a>
        </div>
      </Window>
    </div>
  )
}
