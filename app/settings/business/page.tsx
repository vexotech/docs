import Docs from './docs.mdx'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Business package',
    description: 'The Vexo Business package, an add-on to any paid plan: what it includes, what it costs monthly or annually, and how to add it, switch billing, or cancel.',
}

export default function Home() {
    return <Docs />
}
