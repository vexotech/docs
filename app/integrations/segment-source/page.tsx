import Docs from './docs.mdx'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Segment as a source',
    description: 'Send Segment track and identify calls to Vexo as custom events and person traits through a Webhooks (Actions) destination.',
}

export default function Home() {
    return <Docs />
}
