/**
 * FRONTEND DEMONSTRATION DATA ONLY.
 *
 * Central configuration for the three sequential ECE Hackathon rounds.
 * Sequential Access Rule:
 * - Round 1 opens at its scheduled start time.
 * - Round 2 unlocks ONLY after Round 1's scheduled end time has passed AND Round 2's start time is reached.
 * - Round 3 unlocks ONLY after Round 2's scheduled end time has passed AND Round 3's start time is reached.
 */

const MIN = 60 * 1000;
const ANCHOR_MS = Date.now();

export const MOCK_ROUNDS = [
  {
    id: 'round-1',
    number: 1,
    name: 'EDA Examination',
    title: 'EDA Examination',
    platformLabel: 'CompCarta EDA Cloud',
    isExternalExam: true,
    embedMode: 'external_only', // External site requires first-party browser tab for login cookies
    shortDescription:
      'Complete the online Electronic Design Automation (EDA) examination on CompCarta EDA Cloud.',
    detailedDescription:
      'Round 1 is conducted on CompCarta EDA Cloud. Review your locked Problem Statement on the left panel and complete the EDA assessment in the examination viewer on the right.',
    objective:
      'Demonstrate schematic capture, EDA simulation, and circuit analysis proficiency on CompCarta EDA Cloud.',
    technicalRequirements: [
      'Stable browser session for CompCarta EDA Cloud',
      'Locked Problem Statement reference visible on the left panel',
      'Complete assessment before Round 1 scheduled end time',
    ],
    instructions: [
      'Click the Open CompCarta EDA Cloud link below to launch the design tool in a new browser tab.',
      'Build, simulate, and verify your circuit/RTL for your locked Problem Statement shown on the left.',
      'Export your Round 1 deliverable (PDF report, schematic/netlist screenshots, or ZIP bundle).',
      'Upload your file below, click View to verify it, and submit. Once uploaded, you can only view the file—only an admin can unlock resubmission.',
    ],
    evaluationCriteria: [
      { criterion: 'EDA Schematic & Netlist Accuracy', weight: '40%' },
      { criterion: 'Simulation & Timing Verification', weight: '35%' },
      { criterion: 'Design Efficiency & Constraints', weight: '25%' },
    ],
    startsAt: ANCHOR_MS - 15 * MIN,
    endsAt: ANCHOR_MS + 45 * MIN,
    activityUrl: 'https://compcarta.com/edacloud/',
    activityLabel: 'CompCarta EDA Cloud Examination Platform',
    deliverableType: 'External Exam (CompCarta EDA Cloud)',
    submissionRequirements: {
      summary:
        'Round 1 is evaluated on CompCarta EDA Cloud (no duplicate internal submission form required).',
      acceptedTypes: ['External EDA Cloud Exam'],
      maxFiles: 'External Platform Assessment',
      notes: 'Round 2 unlocks automatically after Round 1 scheduled end time.',
    },
  },
  {
    id: 'round-2',
    number: 2,
    name: 'Simulation & Circuit Verification',
    title: 'Simulation & Circuit Verification',
    platformLabel: 'Round 2 Assessment Workspace',
    isExternalExam: false,
    embedMode: 'iframe',
    shortDescription:
      'Validate circuit schematics, Verilog/VHDL testbenches, or firmware simulation and record your repository submission.',
    detailedDescription:
      'Round 2 unlocks after Round 1 ends and Round 2 start time is reached. Complete your simulation tasks and submit your verified repository URL and technical summary.',
    objective:
      'Demonstrate verified simulation waveforms, schematic cleanliness, and quantitative performance metrics.',
    technicalRequirements: [
      'KiCad / Altium / LTspice schematic or synthesizable Verilog/VHDL module',
      'Simulation waveform captures with annotated timing or voltage/current markers',
      'Verification testbench log showing pass/fail assertions',
    ],
    instructions: [
      'Refer to your locked Problem Statement specifications on the left panel.',
      'Complete circuit schematics, Verilog/VHDL testbenches, or firmware simulations with verified waveforms.',
      'Package your simulation logs, annotated plots, and testbench report into a PDF, image(s), or ZIP file.',
      'Upload your file below, preview it with View, and confirm submission. After submission it locks to Read-Only mode unless an admin grants re-upload access.',
    ],
    evaluationCriteria: [
      { criterion: 'Simulation Accuracy & Coverage', weight: '35%' },
      { criterion: 'Circuit / RTL Design Quality', weight: '30%' },
      { criterion: 'Metric Verification vs Targets', weight: '20%' },
      { criterion: 'Documentation Clarity', weight: '15%' },
    ],
    startsAt: ANCHOR_MS + 50 * MIN,
    endsAt: ANCHOR_MS + 110 * MIN,
    activityUrl: '',
    activityLabel: 'Round 2 Internal Assessment Desk',
    deliverableType: 'External URL + Text Summary',
    submissionRequirements: {
      summary: 'GitHub/External URL submission and technical verification summary.',
      acceptedTypes: ['External URL', 'Text Technical Summary'],
      maxFiles: 'URL + required description',
      notes: 'Unlocks strictly after Round 1 scheduled end time and Round 2 start time.',
    },
  },
  {
    id: 'round-3',
    number: 3,
    name: 'Hardware Prototype & Final Pitch',
    title: 'Hardware Prototype & Final Pitch',
    platformLabel: 'Round 3 Final Evaluation Workspace',
    isExternalExam: false,
    embedMode: 'iframe',
    shortDescription:
      'Submit final hardware test bench logs, demonstration captures, and presentation deck for jury evaluation.',
    detailedDescription:
      'Round 3 unlocks after Round 2 ends and Round 3 start time is reached. Package oscilloscope/logic-analyzer captures, final slide deck, and verification notes for evaluation.',
    objective:
      'Prove end-to-end prototype operation under realistic operating conditions.',
    technicalRequirements: [
      'Final jury presentation deck (PDF, max 12 slides)',
      'Hardware bench test captures (PNG/JPG or ZIP)',
      'End-to-end integration summary and optional demo video URL',
    ],
    instructions: [
      'Verify your final prototype or end-to-end simulation meets every requirement in your locked Problem Statement.',
      'Prepare your final presentation deck (PDF, max 12 slides), hardware bench captures, and integration notes.',
      'Upload your final deliverable file(s) below and click View to double-check every file before submitting.',
      'Confirm final submission before the Round 3 timer expires. Submitted files remain view-only unless unlocked by an admin.',
    ],
    evaluationCriteria: [
      { criterion: 'Prototype Functionality & Reliability', weight: '40%' },
      { criterion: 'Engineering Rigor & Measurements', weight: '25%' },
      { criterion: 'Innovation & Practical Impact', weight: '20%' },
      { criterion: 'Pitch & Technical Q&A Readiness', weight: '15%' },
    ],
    startsAt: ANCHOR_MS + 115 * MIN,
    endsAt: ANCHOR_MS + 175 * MIN,
    activityUrl: '',
    activityLabel: 'Round 3 Final Deliverable Desk',
    deliverableType: 'Multiple Files & Description',
    submissionRequirements: {
      summary: 'Multiple files (PDF, ZIP, PNG/JPG) and final technical description.',
      acceptedTypes: ['Multiple Files (PDF, ZIP, PNG/JPG)', 'Text Description'],
      maxFiles: 'Up to 5 files + project description',
      notes: 'Unlocks strictly after Round 2 scheduled end time and Round 3 start time.',
    },
  },
];
