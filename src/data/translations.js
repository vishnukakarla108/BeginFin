// UI chrome strings. Lesson content lives in curriculum.js.
export const strings = {
  appName: 'BeginFin',
  tagline: 'Financial Literacy Fundamentals',
  nav: {
    dashboard: 'Dashboard',
    curriculum: 'Curriculum',
    certificate: 'Certificate',
    guide: 'Quick Start',
    settings: 'Settings',
  },
  welcome: {
    eyebrow: 'Free • Interactive • Self-Paced',
    heroTitle: 'Financial Literacy Fundamentals',
    heroSubtitle:
      'A free, interactive curriculum that teaches real-world money skills — budgeting, taxes, credit, investing, and more — and rewards you with a national certificate of completion.',
    ctaPrimary: 'Get Started',
    ctaSecondary: 'View Curriculum',
    trustedBy: 'As featured by and partnered with',
    valuePropsTitle: 'Why BeginFin',
    stats: [
      { value: '9', label: 'Core Modules' },
      { value: '100%', label: 'Free, Always' },
      { value: '36', label: 'Quiz Questions' },
      { value: '1', label: 'Printable Certificate' },
    ],
    valueProps: [
      {
        title: 'Free Interactive Curriculum',
        body: '9 comprehensive modules covering everything from budgeting to retirement — no cost, no account required, ever.',
      },
      {
        title: 'National Certification',
        body: 'Pass every knowledge check to earn a printable certificate of completion you can share with schools or employers.',
      },
      {
        title: 'Learn at Your Own Pace',
        body: 'Your progress is saved automatically in your browser, so you can pick up right where you left off.',
      },
      {
        title: 'Built for Real Life',
        body: 'Practical, plain-language lessons on U.S. taxes, credit, insurance, and consumer rights — the things school often skips.',
      },
    ],
    footerCta: 'Ready to build your financial future?',
    footerCtaButton: 'Start Learning Now',
  },
  dashboard: {
    title: 'Your Dashboard',
    subtitle: 'Track your progress through the 9 pillars of financial literacy.',
    progressLabel: 'Modules Completed',
    of: 'of',
    completed: 'Completed',
    inProgress: 'In Progress',
    notStarted: 'Not Started',
    startModule: 'Start Module',
    continueModule: 'Continue',
    reviewModule: 'Review',
    moduleLabel: 'Module',
    certificateReady: 'All modules complete! Your certificate is ready.',
    viewCertificate: 'View Certificate',
  },
  curriculum: {
    title: 'Full Curriculum',
    subtitle: 'Nine pillars, each broken into focused sub-topics.',
    subtopics: 'Sub-topics',
    backToDashboard: 'Back to Dashboard',
  },
  module: {
    back: 'Back to Dashboard',
    quizTitle: 'Knowledge Check',
    quizSubtitle: 'Answer all questions correctly to complete this module.',
    submit: 'Submit Answers',
    retake: 'Retake Quiz',
    passed: 'Great work! You passed the knowledge check.',
    failed: 'Not quite — review the lesson and try again.',
    yourScore: 'Your score',
    nextModule: 'Next Module',
    backToDashboard: 'Back to Dashboard',
    moduleComplete: 'Module Complete',
    question: 'Question',
  },
  certificate: {
    title: 'Certificate of Completion',
    locked: 'Complete all 9 modules to unlock your certificate.',
    lockedProgress: 'modules remaining',
    presentedTo: 'This certifies that',
    completedText: 'has successfully completed the BeginFin Financial Literacy Fundamentals curriculum, demonstrating proficiency across all 9 core pillars of personal finance.',
    dateLabel: 'Date of Completion',
    signatureLabel: 'BeginFin Program',
    print: 'Print Certificate',
    enterName: 'Enter your full name',
    namePlaceholder: 'Your full name',
    backToDashboard: 'Back to Dashboard',
  },
  guide: {
    title: 'Quick Start Guide',
    subtitle: 'Everything you need to know to get the most out of BeginFin.',
    steps: [
      {
        title: '1. Explore the Curriculum',
        body: 'Visit the Curriculum page to preview all 9 modules and their sub-topics before you dive in, so you know what to expect.',
      },
      {
        title: '2. Work Through a Module',
        body: 'From your Dashboard, click any module card to open its lesson. Read through each section at your own pace — there is no time limit.',
      },
      {
        title: '3. Pass the Knowledge Check',
        body: 'Each module ends with a short quiz. Answer at least 75% of the questions correctly to mark the module as complete. You can retake a quiz as many times as you need.',
      },
      {
        title: '4. Track Your Progress',
        body: 'Your Dashboard shows a live progress bar and marks each completed module with a checkmark. Everything is saved automatically in your browser — no account needed.',
      },
      {
        title: '5. Earn Your Certificate',
        body: 'Once all 9 modules are complete, your printable Certificate of Completion unlocks. Enter your name and print it directly from the Certificate page.',
      },
    ],
  },
  legal: {
    privacyTitle: 'Privacy Policy',
    termsTitle: 'Terms of Service',
    lastUpdated: 'Last updated',
    privacySections: [
      {
        heading: 'Overview',
        body: 'BeginFin is a fully client-side application. We do not operate a backend server and we do not collect, transmit, or sell your personal data.',
      },
      {
        heading: 'What We Store',
        body: "Your quiz scores, module completion status, and certificate name are stored only in your browser's local storage. This information never leaves your device and is never sent to us or any third party.",
      },
      {
        heading: 'Clearing Your Data',
        body: "You can erase all saved progress at any time from Settings → Reset All Progress, or by clearing your browser's site data for this page.",
      },
      {
        heading: 'Third-Party Content',
        body: 'Some images (logos and the certificate seal) are loaded from third-party URLs. Loading these images may expose your IP address to those hosts, consistent with normal web browsing.',
      },
      {
        heading: 'Changes to This Policy',
        body: 'If this policy changes, the updated version will be posted on this page with a revised "last updated" date.',
      },
    ],
    termsSections: [
      {
        heading: 'Acceptance of Terms',
        body: 'By using BeginFin, you agree to use the curriculum for personal educational purposes.',
      },
      {
        heading: 'Educational Purpose Only',
        body: 'BeginFin provides general financial education and does not constitute personalized financial, tax, legal, or investment advice. Consult a qualified professional before making financial decisions.',
      },
      {
        heading: 'No Warranty',
        body: 'Content is provided "as is" without warranties of any kind. While we aim for accuracy, financial rules and tax laws change, and BeginFin may not reflect the most current regulations at all times.',
      },
      {
        heading: 'Certificate of Completion',
        body: 'The certificate issued by BeginFin acknowledges completion of this self-paced curriculum. It is not an accredited degree, license, or professional certification.',
      },
      {
        heading: 'Limitation of Liability',
        body: 'BeginFin and its creators are not liable for any decisions made based on information presented in this application.',
      },
    ],
  },
  settings: {
    title: 'Settings',
    resetProgress: 'Reset All Progress',
    resetConfirm: 'This will erase all saved progress and quiz scores. This cannot be undone.',
    close: 'Close',
  },
  footer: {
    rights: 'All rights reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    guide: 'Quick Start Guide',
  },
  common: {
    close: 'Close',
    cancel: 'Cancel',
    confirm: 'Confirm',
    correct: 'Correct',
    incorrect: 'Incorrect',
  },
}

export function t(path) {
  const segments = path.split('.')
  let node = strings
  for (const seg of segments) {
    node = node?.[seg]
  }
  return node ?? path
}
