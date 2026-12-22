import Docs from './docs.mdx'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Linear',
    description: 'File a Linear issue from a Vexo session replay, with a link back to the replay.',
}

export default function Home() {
    return <Docs />
}
