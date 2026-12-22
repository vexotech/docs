import Docs from './docs.mdx'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Cohorts and saved segments',
    description: "Build cohorts from custom events, traits, built-in events, device properties, and revenue events, apply them to your dashboard, target surveys and feature flags at them, and save sets of dashboard filters as segments that your whole team can reuse.",
}

export default function Home() {
    return <Docs />
}
