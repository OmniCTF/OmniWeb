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
          OmniCTF brings AI topics into a practical cybersecurity setting. We connect discussion of
          AI tools with the hands-on problem solving, technical scrutiny, and peer learning at the
          heart of our capture-the-flag event.
        </p>
        <p className="text-dim mt-4 max-w-[72ch] text-sm leading-relaxed sm:text-base">
          We are doing AI/ML in cybersecurity in collaboration with{' '}
          <a
            href="https://lilafold.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            LilaFold
          </a>
          .
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/#workshops-speakers"
            className="bg-accent text-accent-ink hover:bg-accent-strong inline-flex items-center gap-2 rounded px-4 py-2.5 text-sm font-semibold transition-colors"
          >
            See the workshop <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/cybersecurity"
            className="border-line-strong text-fg hover:border-accent inline-flex items-center rounded border px-4 py-2.5 text-sm transition-colors"
          >
            Our cybersecurity work
          </Link>
        </div>
      </Window>

      <Window title="collaboration" meta="OmniCTF × LilaFold" bodyClassName="p-6 sm:p-8">
        <p className="text-mute text-xs tracking-widest uppercase">AI/ML in cybersecurity</p>
        <h2 className="text-fg mt-3 text-xl font-semibold sm:text-2xl">Working with LilaFold</h2>
        <p className="text-dim mt-3 max-w-[70ch] text-sm leading-relaxed">
          OmniCTF is doing AI/ML in cybersecurity in collaboration with LilaFold. This work sits
          alongside our public security workshops, challenges, and technical writeups.
        </p>
        <a
          href="https://lilafold.io/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent mt-5 inline-flex items-center gap-2 text-sm hover:underline"
        >
          Visit lilafold.io <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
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
