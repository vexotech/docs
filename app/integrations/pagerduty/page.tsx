import Docs from './docs.mdx'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'PagerDuty',
    description: 'Send Vexo alerts to PagerDuty: each alert rule opens an incident when it fires and resolves it when the metric recovers.',
}

export default function Home() {
    return <Docs />
}
