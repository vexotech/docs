import Docs from './docs.mdx'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Zapier',
    description: 'Start a Zap from Vexo custom events or alerts with a Webhooks by Zapier Catch Hook trigger.',
}

export default function Home() {
    return <Docs />
}
