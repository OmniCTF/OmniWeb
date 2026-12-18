import { genPageMetadata } from 'app/seo'
import ProfileForm from './profile-form'

export const metadata = genPageMetadata({
  title: 'AI/ML in Cybersecurity',
  description: 'Link your OmniCTF institutional profile for the AI/ML in Cybersecurity program.',
})

export default function AiMlInCybersecurityPage() {
  return <ProfileForm programName="AI/ML in Cybersecurity" />
}
