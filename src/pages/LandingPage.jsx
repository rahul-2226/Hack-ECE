import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  ExternalLink,
  FileCheck2,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  Timer,
  Users,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Modal,
} from '../components/ui';

const CAPABILITIES = [
  {
    icon: Users,
    title: 'Isolated Team Access',
    description:
      'Organizer-provisioned Team IDs and credentials ensure each competing squad views only its own workspace and submissions.',
    badge: 'Role-Separated',
  },
  {
    icon: Lock,
    title: 'Locked PS Selection',
    description:
      'Teams select exactly one Problem Statement within a configured time window, protected by an explicit two-step lock.',
    badge: 'Double Confirm',
  },
  {
    icon: Timer,
    title: '3 Independent Rounds',
    description:
      'Configure start/end windows, instructions, and live countdowns per round—later rounds open strictly on schedule.',
    badge: 'Time-Windowed',
  },
  {
    icon: ExternalLink,
    title: 'Activity Launchers',
    description:
      'Surface round instructions and availability windows clearly before launching external simulation or quiz links in a new tab.',
    badge: 'New Tab Flow',
  },
  {
    icon: FileCheck2,
    title: 'Flexible Submissions',
    description:
      'Accept PDFs, ZIP archives, images, multi-file bundles, URLs, text summaries, or confirmation-only checkpoints.',
    badge: 'Configurable',
  },
  {
    icon: Clock,
    title: 'Millisecond Audit Logs',
    description:
      'Every submission is designed around authoritative server-side timestamps capturing date, time, seconds, and milliseconds.',
    badge: 'Precision Log',
  },
];

const ROUND_STAGES = [
  {
    round: 'Round 01',
    title: 'Architecture & System Design',
    window: 'Independent Schedule Window',
    deliverable: 'Schematic / Architecture PDF or URL',
    description:
      'Teams review problem constraints, launch external briefing links, and submit initial block diagrams with two-step review.',
  },
  {
    round: 'Round 02',
    title: 'Simulation & Prototyping',
    window: 'Independent Schedule Window',
    deliverable: 'Simulation ZIP / Waveform Images',
    description:
      'Accessible automatically on its configured start time regardless of earlier round submission status.',
  },
  {
    round: 'Round 03',
    title: 'Final Demo & Verification',
    window: 'Independent Schedule Window',
    deliverable: 'Final Package & Confirmation',
    description:
      'Complete deliverable intake with final double-confirmation lock and millisecond-resolution timestamp verification.',
  },
];

/**
 * Step 1 Landing Page for the ECE Hackathon Management Platform.
 */
export function LandingPage() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [sampleTeamCode, setSampleTeamCode] = useState('ECE-2026-042');

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <Badge variant="primary" dot className="mb-5">
              ECE Hackathon Operations Suite • Step 1 Foundation
            </Badge>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#04182e] sm:text-5xl lg:leading-[1.12]">
              Precision hackathon management for{' '}
              <span className="text-[#0e61ba]">ECE engineering teams</span>.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Coordinate team credentials, time-windowed Problem Statement locks,
              three independently scheduled rounds, and millisecond-stamped
              deliverables inside one unified portal.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/login">
                <Button variant="primary" size="lg" rightIcon={ArrowRight}>
                  Participant Portal
                </Button>
              </Link>
              <Link to="/admin/login">
                <Button variant="outline" size="lg" leftIcon={ShieldCheck}>
                  Organizer Portal
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="lg"
                leftIcon={Sparkles}
                onClick={() => setPreviewOpen(true)}
              >
                Preview UI Modal
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#3f85d1]" aria-hidden="true" />
                Double-Confirmed PS &amp; Submissions
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#3f85d1]" aria-hidden="true" />
                3 Independent Round Windows
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#3f85d1]" aria-hidden="true" />
                Millisecond Timestamp Format
              </span>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-5">
            <Card surface="muted" className="p-2 shadow-sm">
              <Card surface="default" className="border-slate-200/90">
                <CardHeader className="border-b border-slate-100 pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-[#0e61ba]">
                        <Cpu className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <CardTitle className="text-sm">Event Control Blueprint</CardTitle>
                        <p className="text-xs text-slate-500">
                          Frontend Architecture Ready
                        </p>
                      </div>
                    </div>
                    <Badge variant="cyan">3 Rounds</Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="rounded-lg border border-slate-200/80 bg-[#f0f7ff] p-3.5">
                    <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                      <span>Problem Statement Lock</span>
                      <span className="text-[#0e61ba]">1 PS / Team</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#04182e]">
                      Two-step explicit confirmation before lock
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-200/80 bg-[#f0f7ff] p-3.5">
                    <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                      <span>Submission Timestamp Spec</span>
                      <span className="text-cyan-700">HH:mm:ss.SSS</span>
                    </div>
                    <p className="mt-1 font-mono text-xs font-medium text-[#04182e]">
                      2026-12-17 15:04:06.482 UTC (Demo Format)
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    {['Round 1', 'Round 2', 'Round 3'].map((label) => (
                      <div
                        key={label}
                        className="rounded-lg border border-slate-200/80 bg-white px-3 py-2.5 text-center"
                      >
                        <p className="text-xs font-semibold text-[#04182e]">{label}</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">Scheduled</p>
                      </div>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="text-xs text-slate-500">
                  <span>Step 1: UI Foundation &amp; Routing</span>
                  <span className="font-medium text-[#0e61ba]">Active</span>
                </CardFooter>
              </Card>
            </Card>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="capabilities" className="bg-[#f0f7ff] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Badge variant="cyan" className="mb-3">
              Platform Architecture
            </Badge>
            <h2 className="font-display text-2xl font-bold text-[#04182e] sm:text-3xl">
              Built for strict rules and zero ambiguity
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Every module enforces clear boundaries between participants and
              organizers while preparing clean service abstractions for future
              server validation.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} interactive className="flex flex-col">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0e61ba]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge variant="neutral">{item.badge}</Badge>
                    </div>
                    <CardTitle className="mt-4">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription>{item.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-Round Workflow Overview */}
      <section id="workflow" className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <Badge variant="primary" className="mb-3">
                Competition Flow
              </Badge>
              <h2 className="font-display text-2xl font-bold text-[#04182e] sm:text-3xl">
                Three independently configurable rounds
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Each round maintains its own schedule window, external activity link,
                and submission requirement without blocking subsequent rounds.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Layers className="h-4 w-4 text-[#0e61ba]" aria-hidden="true" />
              <span>Modules coming in Steps 2–5</span>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ROUND_STAGES.map((stage) => (
              <Card key={stage.round} surface="muted" className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0e61ba]">
                      {stage.round}
                    </span>
                    <Badge variant="neutral">{stage.window}</Badge>
                  </div>
                  <CardTitle className="mt-3">{stage.title}</CardTitle>
                  <CardDescription>{stage.description}</CardDescription>
                </CardHeader>
                <CardFooter className="bg-white/80">
                  <span className="text-xs font-medium text-slate-500">
                    Deliverable Type
                  </span>
                  <span className="text-xs font-semibold text-[#04182e]">
                    {stage.deliverable}
                  </span>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Portal Entry Section */}
      <section id="portals" className="bg-[#f0f7ff] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <Card interactive className="flex flex-col justify-between">
              <CardHeader>
                <Badge variant="primary" className="w-fit">
                  Teams &amp; Builders
                </Badge>
                <CardTitle className="mt-3 text-xl">Participant Portal</CardTitle>
                <CardDescription>
                  Dedicated workspace for team login, time-windowed Problem Statement
                  selection, live round countdowns, external activity launch, and
                  double-confirmed submissions.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <span className="font-mono text-xs text-slate-500">
                  Route: /login
                </span>
                <Link to="/login">
                  <Button variant="primary" size="sm" rightIcon={ArrowRight}>
                    Team Login
                  </Button>
                </Link>
              </CardFooter>
            </Card>

            <Card interactive className="flex flex-col justify-between">
              <CardHeader>
                <Badge variant="cyan" className="w-fit">
                  Admins &amp; Evaluators
                </Badge>
                <CardTitle className="mt-3 text-xl">Organizer Portal</CardTitle>
                <CardDescription>
                  Administrative console for creating team credentials, configuring
                  Problem Statements and selection windows, scheduling the three
                  rounds, and auditing millisecond submission timestamps.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <span className="font-mono text-xs text-slate-500">
                  Route: /admin/login
                </span>
                <Link to="/admin/login">
                  <Button variant="outline" size="sm" rightIcon={ArrowRight}>
                    Organizer Login
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Interactive Step 1 Reusable Component Showcase Modal */}
      <Modal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Reusable UI Component Preview"
        description="Step 1 verification of our Modal, Input, Badge, and Button primitives."
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setPreviewOpen(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={() => setPreviewOpen(false)}>
              Confirm Preview
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-[#f0f7ff] px-3.5 py-2.5">
            <span className="text-xs font-medium text-slate-600">
              Component System Status
            </span>
            <Badge variant="success" dot>
              Ready for Step 2
            </Badge>
          </div>

          <Input
            label="Sample Team Identifier Input"
            value={sampleTeamCode}
            onChange={(e) => setSampleTeamCode(e.target.value)}
            helperText="Demonstration input only — authentication will be built in Step 2."
            required
          />
        </div>
      </Modal>
    </div>
  );
}
