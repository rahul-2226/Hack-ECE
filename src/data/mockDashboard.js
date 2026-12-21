/**
 * FRONTEND DEMONSTRATION DATA ONLY.
 *
 * Schedules are anchored relative to session initialization so live countdowns,
 * active windows, upcoming windows, and past-deadline states can be observed
 * immediately during frontend review without a backend server.
 */

export { MOCK_ROUNDS } from './mockRounds.js';

const MIN = 60 * 1000;
const ANCHOR_MS = Date.now();

export const MOCK_EVENT_META = {
  eventName: 'ECE Hackathon Online Examination Portal',
  eventStatus: 'Examination Live • Independent Schedules Active',
  psSelectionWindow: {
    opensAt: ANCHOR_MS - 18 * MIN,
    closesAt: ANCHOR_MS + 42 * MIN,
  },
};

/**
 * Per-team frontend demo workspace profiles keyed by Team ID.
 * Enables testing different PS lock and round submission states across TEAM001, TEAM002, TEAM003.
 */
export const MOCK_TEAM_WORKSPACES = {
  TEAM001: {
    members: ['Rahul Verma', 'Ananya Nair', 'Karthik Rao', 'Meera Iyer'],
    selectedProblemStatement: null,
    submissions: {},
  },
  TEAM002: {
    members: ['Siddharth Menon', 'Divya Sharma', 'Rohan Kulkarni'],
    selectedProblemStatement: {
      psId: 'PS-ECE-04',
      title: 'Sub-10mW LoRaWAN Edge Sensor Node with Energy Harvesting',
      description:
        'Design an ultra-low-power multi-sensor telemetry node utilizing solar/piezoelectric harvesting and adaptive sleep duty cycling for smart agriculture.',
      status: 'Confirmed & Locked',
      selectedAt: ANCHOR_MS - 12 * MIN,
      demoTimestampLabel: '2026-12-18 15:24:11.209',
    },
    submissions: {
      'round-2': {
        submissionId: 'SUB-2009',
        submittedAt: ANCHOR_MS - 10 * MIN,
        demoTimestampLabel: '2026-12-18 15:32:04.876',
      },
    },
  },
  TEAM003: {
    members: ['Arjun Patel', 'Sneha Joshi', 'Vikram Das', 'Neha Kapoor'],
    selectedProblemStatement: null,
    submissions: {},
  },
};

export const MOCK_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    title: 'Round 2 Simulation Window Now Open',
    description:
      'All teams can now access Round 2 regardless of Round 1 submission status. Ensure waveforms and schematic exports are bundled cleanly before the countdown ends.',
    publishedAt: '17 Dec 2026, 15:05 IST',
    important: true,
  },
  {
    id: 'ann-2',
    title: 'Problem Statement Lock Policy Reminder',
    description:
      'Once a Problem Statement passes the two-step confirmation lock, it cannot be modified by participants. Review hardware constraints carefully before confirming.',
    publishedAt: '17 Dec 2026, 14:15 IST',
    important: true,
  },
  {
    id: 'ann-3',
    title: 'Bench Oscilloscope & Logic Analyzer Desk Open',
    description:
      'Hardware debugging stations at Lab Block B (B-204) are available for teams preparing Round 3 validation captures.',
    publishedAt: '17 Dec 2026, 13:30 IST',
    important: false,
  },
];
