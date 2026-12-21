/**
 * FRONTEND DEMONSTRATION CONFIGURATION ONLY.
 * Default Examination Instructions and Rules configurable by the Organizer.
 */
export const MOCK_EXAM_INSTRUCTIONS = {
  examTitle: 'ECE Hackathon Sequential Online Examination 2026',
  eventDuration: '3 Sequential Rounds • 55 Mins Per Round (Demo Schedule)',
  organizerNote: 'Department of Electronics & Communication Engineering',
  requireAcknowledgement: true,
  generalRules: [
    'This portal operates as a sequential examination system. Complete each stage in order: Instructions → Problem Statement Selection → Examination Rounds.',
    'Only the currently unlocked examination round can be accessed. Future rounds remain locked until the previous round scheduled end time passes.',
    'Each team must work strictly under its assigned Team ID and credentials.',
  ],
  importantInstructions: [
    'Read all problem statements carefully before locking your selection. You may select exactly ONE Problem Statement.',
    'Problem Statement selection requires a two-step review and final confirmation.',
    'Do not refresh unnecessarily during external exam launches; keep this portal tab open at all times.',
  ],
  psSelectionProcess:
    'During the open PS Selection Window, inspect all available ECE Problem Statements, select one challenge, review your choice, and complete the final confirmation modal to permanently lock it.',
  closedWindowInstructions:
    'The Problem Statement selection window has closed and your team did not lock a selection. Please contact the Examination Control Desk / Event Organizers for manual assistance.',
  externalWebsiteRules:
    'Round 1 (and external activity rounds) open external assessment platforms inside the Examination Viewer or in a new browser tab if the external site restricts iframe embedding.',
  submissionRules:
    'For internal submission rounds, verify all files, URLs, and technical descriptions on the review screen before completing final confirmation. Timestamps are captured with millisecond precision using your browser clock for demo purposes.',
  technicalRequirements: [
    'Modern desktop browser (Chrome, Edge, or Firefox) with JavaScript enabled',
    'Stable internet connection for external EDA Cloud access',
    'Allow pop-ups/new tabs when launching external examination platforms',
  ],
  disqualificationRules: [
    'Sharing team credentials or submitting work belonging to another team.',
    'Attempting to bypass round schedules or manipulate examination records.',
    'Submitting external links that are inaccessible or contain plagiarized designs.',
  ],
};
