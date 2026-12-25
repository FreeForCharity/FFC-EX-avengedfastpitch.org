import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/pageMetadata'
import { facebookUrl } from '@/lib/site.config'

export const metadata: Metadata = pageMetadata({
  title: 'Team Login',
  description:
    'Where Avenged Fastpitch players and families find the schedule and reach the coaches.',
  path: '/team-login',
})

export default function TeamLoginPage() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <h1>Team Login</h1>
      <p>
        This website no longer has player or coach accounts, so there is nothing to sign in to here.
        The private team pages and player profiles from the old website were saved.
      </p>
      <p>
        For the complete team schedule, players and families can use GameChanger. If you need
        something from the old website, message the coaches on{' '}
        <a href={facebookUrl()}>our Facebook page</a>.
      </p>
    </main>
  )
}
