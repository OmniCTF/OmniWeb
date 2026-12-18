import Link from '@/components/Link'
import Window from '@/components/Window'
import { genPageMetadata } from 'app/seo'
import { ArrowRight, ArrowUpRight, BookOpen, Flag, Users } from 'lucide-react'

export const metadata = genPageMetadata({
  title: 'Cybersecurity',
  description:
    'OmniCTF is a hands-on cybersecurity competition and learning community spanning web, pwn, reversing, forensics, cryptography, and OSINT.',
})

const disciplines = [
  ['Web', 'Application security and realistic vulnerability chains'],
  ['Pwn', 'Binary exploitation and low-level primitives'],
  ['Reverse engineering', 'Understanding software and its hidden behavior'],
  ['Forensics', 'Investigating artifacts, memory, and network traffic'],
  ['Cryptography', 'Breaking assumptions through applied attacks'],
  ['OSINT', 'Finding and verifying information from open sources'],
]

export default function CybersecurityPage() {
  return (
    <div className="w-full space-y-3 p-[var(--hypr-gap-out)]">
      <Window title="~/cybersecurity" meta="focus area" focus bodyClassName="p-6 sm:p-10 lg:p-14">
        <div className="text-accent mb-5 flex items-center gap-2 text-xs font-semibold tracking-widest uppercase">
          <Flag className="h-4 w-4" aria-hidden />
          OmniCTF / focus areas
        </div>
        <h1 className="text-fg text-3xl leading-tight font-semibold sm:text-5xl">
          Cybersecurity at OmniCTF
        </h1>
        <p className="text-dim mt-6 max-w-[72ch] text-sm leading-relaxed sm:text-base">
          OmniCTF is a cybersecurity capture-the-flag competition built around hands-on challenges,
          teamwork, and sharing what we learn. Competitors solve technical problems across several
          security disciplines, then share approaches through writeups and community sessions.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/about"
            className="bg-accent text-accent-ink hover:bg-accent-strong inline-flex items-center gap-2 rounded px-4 py-2.5 text-sm font-semibold transition-colors"
          >
            About OmniCTF <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/ai-ml-in-cybersecurity"
            className="border-line-strong text-fg hover:border-accent inline-flex items-center rounded border px-4 py-2.5 text-sm transition-colors"
          >
            AI/ML in Cybersecurity
          </Link>
        </div>
      </Window>

      <Window title="challenge-disciplines" meta="hands-on security" bodyClassName="p-6 sm:p-8">
        <h2 className="text-fg text-xl font-semibold sm:text-2xl">What we work on</h2>
        <p className="text-dim mt-3 max-w-[70ch] text-sm leading-relaxed">
          Challenges turn security concepts into problems that participants can investigate,
          exploit, and explain.
        </p>
        <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {disciplines.map(([name, description]) => (
            <div key={name} className="border-line bg-inset rounded border p-4">
              <h3 className="text-fg text-sm font-semibold">{name}</h3>
              <p className="text-mute mt-2 text-xs leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </Window>

      <div className="grid gap-3 lg:grid-cols-2">
        <Window title="community" meta="people" bodyClassName="p-6 sm:p-8">
          <Users className="text-accent mb-4 h-6 w-6" aria-hidden />
          <h2 className="text-fg text-xl font-semibold">A community of builders and solvers</h2>
          <p className="text-dim mt-3 text-sm leading-relaxed">
            Our organizers, challenge authors, and competitors bring different security specialties
            together. The competition gives them a shared place to test skills and learn from one
            another.
          </p>
          <Link
            href="/members"
            className="text-accent mt-6 inline-flex items-center gap-2 text-sm hover:underline"
          >
            Meet the team <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </Window>
        <Window title="knowledge-sharing" meta="public resources" bodyClassName="p-6 sm:p-8">
          <BookOpen className="text-accent mb-4 h-6 w-6" aria-hidden />
          <h2 className="text-fg text-xl font-semibold">Learning in the open</h2>
          <p className="text-dim mt-3 text-sm leading-relaxed">
            Public writeups document the reasoning and techniques behind challenges. Workshops bring
            practitioners into the conversation, including a session on agentic hacking with AI
            models.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link href="/blog" className="text-accent hover:underline">
              Read writeups ↗
            </Link>
            <Link href="/#workshops-speakers" className="text-accent hover:underline">
              See workshops ↗
            </Link>
          </div>
        </Window>
      </div>
    </div>
  )
}
