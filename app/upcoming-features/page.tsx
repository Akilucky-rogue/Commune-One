import type React from "react"
import {
  BellRing,
  Ticket,
  GitFork,
  Coins,
  BadgePercent,
  Vote,
  Map,
  ScanLine,
  Layers,
  Train,
  ArrowLeft,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function UpcomingFeaturesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-gray-50">
      <header className="sticky top-0 z-50 w-full bg-gray-950/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2" prefetch={false}>
            <Train className="h-6 w-6 text-cyan-400" />
            <span className="text-xl font-bold tracking-tight">Commune One</span>
          </Link>
          <Button
            asChild
            variant="outline"
            className="border-gray-600 text-gray-200 hover:bg-gray-800 hover:text-cyan-400 bg-transparent"
          >
            <Link href="/" prefetch={false}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-16 md:py-24 text-center">
          <div className="container px-4 md:px-6">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-400">
              The Future is Communal
            </h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-gray-300">
              Beyond the capstone, Commune One will evolve with groundbreaking features across three visionary phases.
            </p>
          </div>
        </section>

        {/* Phase X */}
        <section id="phase-x" className="py-16 md:py-24 bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="text-center">
              <span className="text-cyan-400 font-semibold">Phase X</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
                The Proactive & Automated Assistant
              </h2>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-400">
                Your commute, automated and intelligent. This phase introduces features that anticipate your needs and
                act on your behalf.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <FeatureCard
                icon={<BellRing className="h-8 w-8 text-cyan-400" />}
                title="Commute Sense"
                description="Receive proactive push notifications about your daily commute—delays, crowding, and platform changes—before you even ask."
              />
              <FeatureCard
                icon={<Ticket className="h-8 w-8 text-cyan-400" />}
                title="Auto-Ticket"
                description="Enable automatic purchasing of your daily or monthly tickets based on your established routine, eliminating the daily hassle."
              />
              <FeatureCard
                icon={<GitFork className="h-8 w-8 text-cyan-400" />}
                title="Dynamic Re-routing"
                description="In case of major disruptions, the app will automatically suggest the fastest, most convenient alternate routes in real-time."
              />
            </div>
          </div>
        </section>

        {/* Phase Y */}
        <section id="phase-y" className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="text-center">
              <span className="text-cyan-400 font-semibold">Phase Y</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">The Community-Owned Network</h2>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-400">
                Integrating Web3 principles to build a platform powered by its users, for its users.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <FeatureCard
                icon={<Coins className="h-8 w-8 text-cyan-400" />}
                title="Commune Coins"
                description="A token-based reward system for users who contribute valuable real-time data, such as crowd levels or incident reports."
              />
              <FeatureCard
                icon={<BadgePercent className="h-8 w-8 text-cyan-400" />}
                title="Real Value & Rewards"
                description="Redeem your Commune Coins for real-world value, such as discounts on tickets, access to premium features, or local partner offers."
              />
              <FeatureCard
                icon={<Vote className="h-8 w-8 text-cyan-400" />}
                title="Community Governance"
                description="Token holders will have the power to vote on future platform features and priorities, giving the community a real stake in its development."
              />
            </div>
          </div>
        </section>

        {/* Phase Z */}
        <section id="phase-z" className="py-16 md:py-24 bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="text-center">
              <span className="text-cyan-400 font-semibold">Phase Z</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">The Augmented Reality (AR) Layer</h2>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-400">
                Merging the digital and physical worlds to create an unprecedentedly intuitive navigation experience.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <FeatureCard
                icon={<Map className="h-8 w-8 text-cyan-400" />}
                title="AR Station Navigation"
                description="Overlay digital directions and pathways inside complex stations like CST or Dadar, guiding you seamlessly to your platform."
              />
              <FeatureCard
                icon={<ScanLine className="h-8 w-8 text-cyan-400" />}
                title="AR Coach Finder"
                description="Point your phone's camera down the platform to see your recommended coach and its door highlighted in real-time."
              />
              <FeatureCard
                icon={<Layers className="h-8 w-8 text-cyan-400" />}
                title="Live Info Overlays"
                description="Aim your camera at a bus stop or train to see live arrival information, route details, and capacity overlaid on your screen."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="container mx-auto py-8 px-4 md:px-6 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            <Train className="h-5 w-5 text-cyan-400" />
            <span className="font-semibold">Commune One</span>
          </div>
          <p className="text-sm text-gray-500 mt-4 md:mt-0">
            &copy; 2025 Commune One. The Ultimate Blueprint for Mumbai.
          </p>
        </div>
      </footer>
    </div>
  )
}

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Card className="bg-gray-800/50 border-gray-700 text-gray-200 h-full">
      <CardHeader className="flex flex-col items-center text-center gap-4">
        <div className="bg-cyan-900/50 p-4 rounded-full">{icon}</div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <p className="text-gray-400">{description}</p>
      </CardContent>
    </Card>
  )
}
