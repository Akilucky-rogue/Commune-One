import type React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Database,
  Cpu,
  Users,
  Train,
  Ticket,
  BrainCircuit,
  Bot,
  Coins,
  Camera,
  ArrowRight,
  Layers,
  ShieldCheck,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function CommuneOnePage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-gray-50">
      <header className="sticky top-0 z-50 w-full bg-gray-950/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="#" className="flex items-center gap-2" prefetch={false}>
            <Train className="h-6 w-6 text-cyan-400" />
            <span className="text-xl font-bold tracking-tight">Commune One</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="#vision" className="hover:text-cyan-400 transition-colors" prefetch={false}>
              Vision
            </Link>
            <Link href="#solution" className="hover:text-cyan-400 transition-colors" prefetch={false}>
              Solution
            </Link>
            <Link href="#phase-one" className="hover:text-cyan-400 transition-colors" prefetch={false}>
              Phase 1
            </Link>
            <Link href="#tech" className="hover:text-cyan-400 transition-colors" prefetch={false}>
              Technology
            </Link>
            <Link href="/upcoming-features" className="hover:text-cyan-400 transition-colors" prefetch={false}>
              Upcoming Features
            </Link>
          </nav>
          <Button size="sm" className="bg-cyan-500 hover:bg-cyan-600 text-gray-900 font-semibold">
            Get Started
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center text-center">
          <Image
            src="/mumbai-transport-network.png"
            alt="Mumbai Transport Network"
            layout="fill"
            objectFit="cover"
            className="absolute inset-0 z-0 opacity-20"
          />
          <div className="relative z-10 container px-4 md:px-6">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-400">
              The Operating System for Mumbai
            </h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-gray-300">
              Commune One is the single, essential platform for navigating, transacting, and intelligently experiencing
              life in the Mumbai Metropolitan Region.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-gray-900 font-semibold">
                <Link href="#phase-one" prefetch={false}>
                  Explore Phase 1 <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-gray-600 text-gray-200 hover:bg-gray-800 hover:text-cyan-400 bg-transparent"
              >
                <Link href="#tech" prefetch={false}>
                  View Tech Stack
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="vision" className="py-16 md:py-24 bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Solving the Urban Navigation Challenge</h2>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-400">
                Life in Mumbai is defined by movement. We address the core frictions of commuting: information
                fragmentation, transactional complexity, and reactive decision-making.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <Card className="bg-gray-800 border-gray-700 text-gray-200">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="bg-cyan-900/50 p-3 rounded-full">
                    <Layers className="h-6 w-6 text-cyan-400" />
                  </div>
                  <CardTitle>Information Fragmentation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">
                    Critical data is scattered. We provide a single source of truth for all transport schedules, live
                    status, and disruptions.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800 border-gray-700 text-gray-200">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="bg-cyan-900/50 p-3 rounded-full">
                    <Ticket className="h-6 w-6 text-cyan-400" />
                  </div>
                  <CardTitle>Transactional Complexity</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">
                    Multiple ticketing systems create friction. We offer a unified, seamless (simulated) ticketing
                    experience.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800 border-gray-700 text-gray-200">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="bg-cyan-900/50 p-3 rounded-full">
                    <ShieldCheck className="h-6 w-6 text-cyan-400" />
                  </div>
                  <CardTitle>Reactive Commuting</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">
                    Commuters react to problems as they happen. We provide predictive insights for proactive,
                    stress-reducing decisions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="solution" className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">The Four Pillars of Commune One</h2>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-400">
                Our architecture is organized into four foundational pillars, each powered by dedicated microservices to
                build a city-scale platform.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col items-center text-center p-6 bg-gray-900 rounded-lg">
                <Database className="h-12 w-12 text-cyan-400" />
                <h3 className="mt-4 text-xl font-bold">Information Core</h3>
                <p className="mt-2 text-gray-400">
                  The single source of truth for all transport information in the MMR.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-gray-900 rounded-lg">
                <Cpu className="h-12 w-12 text-cyan-400" />
                <h3 className="mt-4 text-xl font-bold">Transaction Core</h3>
                <p className="mt-2 text-gray-400">
                  A universal travel pass for a seamless ticketing experience across all transport modes.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-gray-900 rounded-lg">
                <BrainCircuit className="h-12 w-12 text-cyan-400" />
                <h3 className="mt-4 text-xl font-bold">Intelligence Core</h3>
                <p className="mt-2 text-gray-400">
                  The AI brain providing predictive insights like crowd forecasting and optimal routing.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-gray-900 rounded-lg">
                <Users className="h-12 w-12 text-cyan-400" />
                <h3 className="mt-4 text-xl font-bold">Ecosystem Core</h3>
                <p className="mt-2 text-gray-400">
                  A city hub for civic services, local discovery, and emergency contacts.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="phase-one" className="py-16 md:py-24 bg-gray-900">
          <div className="container px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <span className="text-cyan-400 font-semibold">Phase 1: The Capstone Project</span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Mastering the Lifeline: Mumbai Locals</h2>
              <p className="text-gray-400 text-lg">
                To prove our vision, Phase 1 is a tightly scoped project focused on the most critical component of
                Mumbai's transport network: the Local train system. We are building a polished, fully functional
                application that demonstrates the Commune One philosophy on an achievable and impressive scale.
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <CheckIcon className="h-6 w-6 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    <span className="font-semibold">Full Information Suite:</span> Complete data for Mumbai Local
                    Trains.
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-6 w-6 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    <span className="font-semibold">Simulated Ticketing:</span> A seamless, simulated UTS ticketing
                    flow.
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckIcon className="h-6 w-6 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    <span className="font-semibold">Killer AI Feature:</span> The Optimal Coach Recommendation engine.
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <Image
                    src="/futuristic-mumbai-local.png"
                    alt="Mumbai Local Train"
                    width={600}
                    height={400}
                    className="rounded-lg object-cover"
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="tech" className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Modern, Scalable Technology Stack</h2>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-400">
                Chosen for performance, scalability, and developer productivity.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 text-center">
              <div className="flex flex-col items-center gap-2">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
                  className="h-12 w-12"
                />
                <span className="font-medium">React Native</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg"
                  className="h-12 w-12"
                />
                <span className="font-medium">NestJS</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg"
                  className="h-12 w-12"
                />
                <span className="font-medium">PostgreSQL</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg"
                  className="h-12 w-12"
                />
                <span className="font-medium">Redis</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"
                  className="h-12 w-12"
                />
                <span className="font-medium">Python</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg"
                  className="h-12 w-12"
                />
                <span className="font-medium">TensorFlow</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rabbitmq/rabbitmq-original.svg"
                  className="h-12 w-12"
                />
                <span className="font-medium">RabbitMQ</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg"
                  className="h-12 w-12"
                />
                <span className="font-medium">Docker</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-plain.svg"
                  className="h-12 w-12"
                />
                <span className="font-medium">Kubernetes</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/aws/aws-original-wordmark.svg"
                  className="h-12 w-12"
                />
                <span className="font-medium">AWS</span>
              </div>
            </div>
          </div>
        </section>

        <section id="roadmap" className="py-16 md:py-24 bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Future Roadmap: Beyond the Capstone</h2>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-400">
                Phase 1 is the foundation. The long-term vision evolves the platform into an indispensable part of the
                city's fabric.
              </p>
              <div className="mt-8">
                <Button asChild size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-gray-900 font-semibold">
                  <Link href="/upcoming-features" prefetch={false}>
                    Explore All Features <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative mt-12">
              <div
                className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-700 hidden md:block"
                aria-hidden="true"
              ></div>
              <div className="space-y-16">
                <div className="md:grid md:grid-cols-2 md:gap-8 items-start relative">
                  <div className="md:text-right md:pr-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cyan-900/50 mb-4">
                      <Bot className="w-8 h-8 text-cyan-400" />
                    </div>
                    <h3 className="text-2xl font-bold">Phase X: Proactive & Automated Assistant</h3>
                    <p className="text-gray-400 mt-2">
                      "Commute Sense" for proactive notifications, "Auto-Ticket" for daily purchasing, and dynamic
                      re-routing during disruptions.
                    </p>
                  </div>
                  <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 w-4 h-4 rounded-full bg-cyan-500 ring-8 ring-gray-900"></div>
                </div>
                <div className="md:grid md:grid-cols-2 md:gap-8 items-start relative">
                  <div className="md:col-start-2 md:pl-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cyan-900/50 mb-4">
                      <Coins className="w-8 h-8 text-cyan-400" />
                    </div>
                    <h3 className="text-2xl font-bold">Phase Y: Community-Owned Network</h3>
                    <p className="text-gray-400 mt-2">
                      "Commune Coins" token-based rewards for data contribution, redeemable for discounts, and enabling
                      community governance.
                    </p>
                  </div>
                  <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 w-4 h-4 rounded-full bg-cyan-500 ring-8 ring-gray-900"></div>
                </div>
                <div className="md:grid md:grid-cols-2 md:gap-8 items-start relative">
                  <div className="md:text-right md:pr-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cyan-900/50 mb-4">
                      <Camera className="w-8 h-8 text-cyan-400" />
                    </div>
                    <h3 className="text-2xl font-bold">Phase Z: The Augmented Reality Layer</h3>
                    <p className="text-gray-400 mt-2">
                      AR station navigation, AR coach finder through your phone's camera, and live info overlays at bus
                      stops.
                    </p>
                  </div>
                  <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 w-4 h-4 rounded-full bg-cyan-500 ring-8 ring-gray-900"></div>
                </div>
              </div>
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

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}
