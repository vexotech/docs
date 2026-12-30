import Docs from './docs.mdx'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Experiments',
    description: 'Test the variants of a feature flag against a conversion or event-count goal, and see each variant\'s chance to beat the control.',
}

export default function Home() {
    return <Docs />
}
