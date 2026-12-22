import Docs from './docs.mdx'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Account settings',
    description: 'Change your Vexo account name and email, connect Google or Microsoft sign-in, check event usage, manage billing, and delete your account and apps.',
}

export default function Home() {
    return <Docs />
}
