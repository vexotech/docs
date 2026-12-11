import Docs from './docs.mdx'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Engagement Matrix (React Native)',
    description: 'Plot your top custom events by how many users send them and how often, to find core features, power features, and features to improve or remove.',
}

export default function Home() {
    return <Docs />
}
