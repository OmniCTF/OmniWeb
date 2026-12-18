import { genPageMetadata } from 'app/seo'
import ProfileForm from '../ai-ml-in-cybersecurity/profile-form'

export const metadata = genPageMetadata({
  title: 'Cybersecurity',
  description: 'Link your OmniCTF institutional profile for the Cybersecurity program.',
})

export default function CybersecurityPage() {
  return <ProfileForm programName="Cybersecurity" />
}
