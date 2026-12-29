/**
 * FRONTEND DEMONSTRATION CONFIGURATION ONLY.
 * Default Examination Instructions and Rules configurable by the Organizer.
 */
export const MOCK_EXAM_INSTRUCTIONS = {
  examTitle: 'ECE Hackathon Sequential Online Examination 2026',
  eventDuration: '3 Sequential Rounds • Frontend Demo Schedule',
  organizerNote: 'Department of Electronics & Communication Engineering',
  requireAcknowledgement: true,
  generalRules: [
    'This portal runs as a sequential examination: Login → Instructions & Rules → Problem Statements → Exam Workspace (Round 1 → Round 2 → Round 3). You must acknowledge these rules before proceeding.',
    'Log in strictly with the Team ID and password issued by the organizers. Do not share credentials; view your team roster via the team name dropdown and log out from the top-right corner.',
    'The event has 3 rounds that unlock sequentially based on schedule. A round opens only after the previous round’s scheduled end time has passed and its own start time is reached (not based on whether you submitted early).',
    'Hover over any locked round tab inside the Exam Workspace to see the live countdown timer showing how much time remains until it unlocks.',
  ],
  importantInstructions: [
    'All Problem Statements are open and available to every team with no separate Open, Upcoming, or Closed time-window restrictions. Click any PS on the left panel to read its full statement on the right.',
    'Each team may select exactly ONE Problem Statement. Selection requires two-step confirmation (review and final lock) and cannot be changed once locked.',
    'Keep this examination portal tab open while working on external platforms so your Problem Statement, countdown timer, and Submit button stay accessible.',
    'Once you submit a round, it locks into Read-Only Mode inside this portal. Always verify your work carefully before confirming final submission.',
  ],
  psSelectionProcess:
    'All available ECE Problem Statements are open to every team. Click any Problem Statement in the left sidebar to view its description, requirements, expected outcome, and evaluation criteria. Use the bottom confirmation button and complete both confirmation steps to lock your choice. Your locked Problem Statement remains visible on the left throughout all three rounds.',
  closedWindowInstructions:
    'If your team is unable to lock a Problem Statement or needs assistance, please contact the Examination Control Desk / Event Organizers.',
  externalWebsiteRules:
    'Round 1 uses CompCarta EDA Cloud (https://compcarta.com/edacloud/), which opens in its own browser tab so your login session and cookies work reliably. Return to this portal tab to view your Problem Statement, track the timer, and submit your work. Full Screen mode is available in the workspace bar for embedded rounds.',
  submissionRules:
    'Every active round—including Round 1—includes a Submit button in the workspace bar. Before submitting, you must complete two-step confirmation (Review → Final Confirmation). Each submission generates a Submission ID and millisecond-precision timestamp (captured from your browser clock in this frontend demo) and locks the round into Read-Only Mode inside this portal. Note: locking edits directly inside CompCarta itself requires future backend/API integration.',
  technicalRequirements: [
    'Modern desktop browser (Chrome, Edge, or Firefox) with JavaScript enabled.',
    'Stable internet connection for CompCarta EDA Cloud and external round platforms.',
    'Allow opening new browser tabs for external platforms and keep first-party cookies enabled so external logins persist.',
    'Desktop or laptop display recommended for the split-panel Problem Statement and examination workspace.',
  ],
  disqualificationRules: [
    'Sharing team credentials, accessing another team’s account, or submitting work belonging to another team.',
    'Attempting to bypass sequential round schedules, tamper with examination records, or edit external project work after the recorded submission timestamp.',
    'Submitting broken, inaccessible, or plagiarized links, schematics, or designs.',
  ],
};
