import Docs from './docs.mdx'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Directory sync (SCIM)',
    description: 'Use SCIM 2.0 to add team members from Okta or Microsoft Entra ID, and remove their access when IT deactivates them.',
}

export default function Home() {
    return <Docs />
}
