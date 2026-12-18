'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import styles from './profile-form.module.css'

const steps = ['Eligibility', 'Email', 'Profile', 'Review']

function getProfileUrl(value: string): URL | null {
  try {
    const url = new URL(value.trim())
    const host = url.hostname.toLowerCase()
    if (
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      (host !== 'omnictf.com' && !host.endsWith('.omnictf.com'))
    ) {
      return null
    }
    return url
  } catch {
    return null
  }
}

export default function ProfileForm({ programName }: { programName: string }) {
  const [profile, setProfile] = useState('')
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null)
  const [showError, setShowError] = useState(false)
  const validUrl = getProfileUrl(profile)
  const isReview = submittedUrl !== null

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validUrl) {
      setShowError(true)
      return
    }
    setShowError(false)
    setSubmittedUrl(validUrl.href)
  }

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <div className={styles.brand} aria-label="OmniCTF">
          <span className={styles.brandMark} aria-hidden="true">
            ✳
          </span>
          <span>OmniCTF</span>
        </div>

        <nav className={styles.progress} aria-label="Application progress">
          {steps.map((step, index) => {
            const completed = index < (isReview ? 3 : 2)
            const active = index === (isReview ? 3 : 2)
            return (
              <div className={styles.step} key={step}>
                <div className={styles.stepTop}>
                  <span
                    className={`${styles.stepCircle} ${completed ? styles.complete : ''} ${active ? styles.active : ''}`}
                    aria-current={active ? 'step' : undefined}
                  >
                    {completed ? '✓' : index + 1}
                  </span>
                  {index < steps.length - 1 && (
                    <span className={styles.stepLine} aria-hidden="true" />
                  )}
                </div>
                <span className={`${styles.stepLabel} ${active ? styles.activeLabel : ''}`}>
                  {step}
                </span>
              </div>
            )
          })}
        </nav>

        <div className={styles.notice} role="note">
          <span className={styles.warningIcon} aria-hidden="true">
            ⚠
          </span>
          <p>
            Applications for {programName} are reviewed individually. The capacity notice for other
            fields does not confirm availability here. Your profile page helps establish
            institutional affiliation; final eligibility and pricing are confirmed by the provider.
          </p>
        </div>

        <div className={styles.intro}>
          <p className={styles.eyebrow}>{programName}</p>
          <h1>{isReview ? 'Review your profile link' : 'Link your institutional profile'}</h1>
          <p className={styles.description}>
            {isReview
              ? 'Check the link below before sending it to the program team.'
              : 'Paste the URL of your entry on your institution’s website. It should show your position and the email address you apply with. A lab site counts only if it’s on your institution’s domain.'}
          </p>
        </div>

        {isReview ? (
          <div className={styles.formCard}>
            <p className={styles.fieldLabel}>Your directory entry or profile page</p>
            <a
              className={styles.reviewLink}
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {submittedUrl}
            </a>
            <p className={styles.helper}>
              This link is ready for review. No verification or application has been submitted.
            </p>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => setSubmittedUrl(null)}
            >
              Edit profile link
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.formCard}>
              <label className={styles.fieldLabel} htmlFor="profile-url">
                Your directory entry or profile page
              </label>
              <input
                id="profile-url"
                name="profileUrl"
                type="url"
                autoComplete="url"
                value={profile}
                onChange={(event) => {
                  setProfile(event.target.value)
                  setShowError(false)
                }}
                onBlur={() => setShowError(profile.trim().length > 0 && !validUrl)}
                placeholder="https://omnictf.com/team/your-profile"
                aria-describedby={showError ? 'profile-error profile-help' : 'profile-help'}
                aria-invalid={showError}
                className={styles.input}
              />
              {showError && (
                <p id="profile-error" className={styles.error} role="alert">
                  Enter a valid HTTPS URL on omnictf.com or one of its subdomains.
                </p>
              )}
              <p id="profile-help" className={styles.helper}>
                The page must be on omnictf.com (subdomains included) to match your email address.
              </p>
              <p className={styles.helper}>Your profile will be reviewed after submission.</p>
            </div>
            <button className={styles.primaryButton} type="submit" disabled={!validUrl}>
              Verify PI Status
            </button>
          </form>
        )}
        <p className={styles.otherProgram}>
          {programName === 'Cybersecurity' ? (
            <>
              Also working in AI/ML?{' '}
              <Link href="/ai-ml-in-cybersecurity">View AI/ML in Cybersecurity</Link>
            </>
          ) : (
            <>
              Focused on cybersecurity? <Link href="/cybersecurity">View Cybersecurity</Link>
            </>
          )}
        </p>
      </div>
    </div>
  )
}
