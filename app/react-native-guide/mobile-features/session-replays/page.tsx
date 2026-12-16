import Docs from './docs.mdx'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'React Native session replay: setup and settings',
    description: 'Record session replays in your React Native or Expo app with vexo-analytics: setup, consent, sampling, replay triggers, blur, Wi-Fi uploads, and replay length.',
}

export default function Home() {
    return <Docs />
}
