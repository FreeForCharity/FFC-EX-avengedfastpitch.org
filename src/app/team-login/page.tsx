import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/pageMetadata'
import { facebookUrl } from '@/lib/site.config'

export const metadata: Metadata = pageMetadata({
  title: 'Team Login',
  description: 'Where Avenged Fastpitch players, families and coaches sign in.',
  path: '/team-login',
})

export default function TeamLoginPage() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <h1>Team Login</h1>
      <p>
        Signing in is not part of this copy of the website. Player and coach accounts, photo uploads
        and roster updates stay on the team&apos;s WordPress website.
      </p>
      <p>
        For the complete team schedule, players and families can use GameChanger. If you need help
        with your account, message the coaches on <a href={facebookUrl()}>our Facebook page</a>.
      </p>
    </main>
  )
}
