/**
 * FRONTEND DEMONSTRATION CONFIGURATION ONLY.
 *
 * Central per-round submission form configuration.
 * SubmissionPage reads these rules dynamically to render file uploads,
 * URL inputs, text descriptions, validation bounds, and resubmission rules.
 */

export const MOCK_SUBMISSION_CONFIG = {
  'round-1': {
    roundId: 'round-1',
    roundNumber: 1,
    allowedSubmissionTypes: ['pdf', 'zip'],
    allowResubmission: false,
    guidelines: [
      'Include your Team ID and Problem Statement ID on the first page of your PDF.',
      'Ensure all block diagrams and BOM tables are legible at 100% zoom.',
      'Only one submission is allowed for Round 1 (resubmission is disabled).',
    ],
    fileUpload: {
      enabled: true,
      required: true,
      label: 'Architecture Blueprint & BOM Package',
      helperText: 'Upload your system architecture PDF and/or supporting ZIP archive.',
      allowedExtensions: ['.pdf', '.zip'],
      maxFileSizeMb: 10,
      maxFiles: 2,
    },
    urlFields: [],
    textField: {
      enabled: true,
      required: false,
      label: 'Architecture Notes (Optional)',
      placeholder:
        'Summarize key IC choices, power budget highlights, or assumptions...',
      minLength: 0,
      maxLength: 500,
    },
  },

  'round-2': {
    roundId: 'round-2',
    roundNumber: 2,
    allowedSubmissionTypes: ['url', 'text'],
    allowResubmission: true,
    guidelines: [
      'Ensure your GitHub repository or simulation workspace URL is accessible to evaluators.',
      'Summarize transient, AC/DC, or RTL testbench pass/fail metrics clearly.',
      'Resubmission is enabled for Round 2 until the scheduled round deadline.',
    ],
    fileUpload: null,
    urlFields: [
      {
        id: 'githubUrl',
        label: 'GitHub Repository URL',
        placeholder: 'https://github.com/your-team/ece-simulation-bench',
        required: true,
        helperText: 'Link to your RTL, SPICE, KiCad, or firmware repository.',
      },
      {
        id: 'externalUrl',
        label: 'External Simulation / Project URL (Optional)',
        placeholder: 'https://wokwi.com/projects/example-or-drive-report',
        required: false,
        helperText: 'Optional link to live simulation report, waveform deck, or video.',
      },
    ],
    textField: {
      enabled: true,
      required: true,
      label: 'Simulation & Verification Description',
      placeholder:
        'Describe your simulation setup, key measured metrics (SNR, power, latency, LUT usage), and testbench verification results...',
      minLength: 30,
      maxLength: 1500,
    },
  },

  'round-3': {
    roundId: 'round-3',
    roundNumber: 3,
    allowedSubmissionTypes: ['multi_file', 'image', 'text', 'url'],
    allowResubmission: false,
    guidelines: [
      'Attach your final pitch deck (PDF), bench test images (PNG/JPG), or packaged logs (ZIP).',
      'Provide a clear technical description of prototype results and known limitations.',
      'Resubmission is disabled for Round 3 once final confirmation is completed.',
    ],
    fileUpload: {
      enabled: true,
      required: true,
      label: 'Final Prototype Package & Bench Captures',
      helperText:
        'Upload up to 5 files including your presentation PDF, oscilloscope/hardware images (PNG/JPG/JPEG), or ZIP archive.',
      allowedExtensions: ['.pdf', '.zip', '.png', '.jpg', '.jpeg'],
      maxFileSizeMb: 15,
      maxFiles: 5,
    },
    urlFields: [
      {
        id: 'demoVideoUrl',
        label: 'Hardware Demo Video URL (Optional)',
        placeholder: 'https://example.com/your-team-prototype-demo',
        required: false,
        helperText: 'Optional link to a hardware demonstration recording.',
      },
    ],
    textField: {
      enabled: true,
      required: true,
      label: 'Final Project Description & Test Summary',
      placeholder:
        'Summarize your working hardware prototype, measured bench results, and integration architecture...',
      minLength: 40,
      maxLength: 2000,
    },
  },
};

export function getSubmissionConfigForRound(roundId) {
  return MOCK_SUBMISSION_CONFIG[roundId] || null;
}
