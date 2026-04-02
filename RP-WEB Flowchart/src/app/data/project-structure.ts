// ============================================================
// PROJECT STRUCTURE — Centralized Mindmap Data
// RP-WEB Physio Platform — Full System Architecture
// ============================================================

import { MindmapNode } from '../models/node.model';

export const PROJECT_STRUCTURE: MindmapNode[] = [

  // ═══════════════════════════════════════════════════════════
  // 1. WEBSITE FLOW
  // ═══════════════════════════════════════════════════════════
  {
    id: 'website',
    label: 'Website Flow',
    icon: '🌐',
    role: 'website',
    badge: 'Public',
    description: 'Public-facing marketing website that onboards both physiotherapists and patients into the RP-WEB platform.',
    tags: ['Public', 'Frontend', 'Landing'],
    children: [
      {
        id: 'home',
        label: 'Home',
        icon: '🏠',
        role: 'feature',
        badge: 'Public',
        description: 'Landing page showcasing the platform\'s core value proposition, hero section, stats, and call-to-action buttons for physios and patients.',
        tags: ['Landing', 'Hero', 'CTA'],
        apis: [
          { method: 'GET', path: '/api/stats/public', description: 'Fetch public platform statistics for homepage display' }
        ]
      },
      {
        id: 'for-physios',
        label: 'For Physios',
        icon: '🩺',
        role: 'feature',
        badge: 'Public',
        description: 'Dedicated page for physiotherapists explaining features, pricing, registration perks, and a physio-specific call-to-action.',
        tags: ['Marketing', 'Physio'],
        apis: [
          { method: 'GET', path: '/api/content/physio-page', description: 'Fetch physio-specific marketing content' }
        ]
      },
      {
        id: 'for-patients',
        label: 'For Patients',
        icon: '🧑‍⚕️',
        role: 'feature',
        badge: 'Public',
        description: 'Patient-focused page describing how the app works, benefits, exercise games overview, and progress tracking features.',
        tags: ['Marketing', 'Patient']
      },
      {
        id: 'assessment',
        label: 'Assessment',
        icon: '📋',
        role: 'feature',
        badge: 'Public',
        description: 'Online self-assessment module where prospective patients answer triage questions to determine if they need physio consultation.',
        tags: ['Triage', 'Self-Assessment'],
        apis: [
          { method: 'POST', path: '/api/assessment/submit', description: 'Submit self-assessment answers and receive recommendations' },
          { method: 'GET',  path: '/api/assessment/questions', description: 'Retrieve assessment question set' }
        ]
      },
      {
        id: 'games',
        label: 'Games',
        icon: '🎮',
        role: 'feature',
        badge: 'Public',
        description: 'Public showcase of the gamified therapeutic exercise library — videos, demos, and descriptions to engage patients.',
        tags: ['Gamification', 'Exercises', 'Demo'],
        apis: [
          { method: 'GET', path: '/api/games/catalogue', description: 'List all publicly visible exercise games' }
        ]
      },
      {
        id: 'associate-physios',
        label: 'Associate Physios',
        icon: '🤝',
        role: 'feature',
        badge: 'Public',
        description: 'Directory of associate physiotherapists registered on the platform — filterable by specialty, location, and rating.',
        tags: ['Directory', 'Physios'],
        apis: [
          { method: 'GET', path: '/api/physios/public', description: 'Get paginated public physio directory' }
        ]
      },
      {
        id: 'signin-page',
        label: 'Sign-In',
        icon: '🔑',
        role: 'feature',
        badge: 'Auth Gate',
        description: 'Entry point for returning users — directs to login. Also links to sign-up for new users.',
        tags: ['Auth', 'Navigation']
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // 2. AUTH FLOW
  // ═══════════════════════════════════════════════════════════
  {
    id: 'auth',
    label: 'Auth Flow',
    icon: '🔐',
    role: 'auth',
    badge: 'Auth',
    description: 'Authentication module handling user registration, login, token management, and role-based access control.',
    tags: ['Security', 'JWT', 'Roles'],
    children: [
      {
        id: 'signup',
        label: 'Sign-Up',
        icon: '✍️',
        role: 'feature',
        badge: 'Public',
        description: 'New user registration form for both Patient and Physio roles. Collects name, email, password, role, and profile info.',
        tags: ['Registration', 'Validation'],
        apis: [
          { method: 'POST', path: '/api/auth/register', description: 'Register a new user (patient or physio)' }
        ]
      },
      {
        id: 'login',
        label: 'Login',
        icon: '🚪',
        role: 'feature',
        badge: 'Public',
        description: 'Credential login (email + password). Returns a JWT token stored in localStorage. Supports "Remember Me" toggle.',
        tags: ['JWT', 'Credential Login'],
        apis: [
          { method: 'POST', path: '/api/auth/login', description: 'Authenticate user and return JWT + refresh token' },
          { method: 'POST', path: '/api/auth/refresh', description: 'Refresh expired JWT using refresh token' },
          { method: 'POST', path: '/api/auth/logout', description: 'Invalidate token and clear session' }
        ],
        children: [
          {
            id: 'client-dashboard-link',
            label: 'Client Dashboard',
            icon: '📊',
            role: 'dashboard',
            badge: 'Auth Required',
            description: 'After successful login, the user is redirected to their role-appropriate dashboard (client or physio).',
            tags: ['Redirect', 'Role-Based']
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // 3. CLIENT DASHBOARD
  // ═══════════════════════════════════════════════════════════
  {
    id: 'client-dashboard',
    label: 'Client Dashboard',
    icon: '📊',
    role: 'dashboard',
    badge: 'Patient Only',
    description: 'Central hub for authenticated patients. Provides access to profile management, active cases, assigned physiotherapists, and all clinical activities.',
    tags: ['Dashboard', 'Patient', 'Hub'],
    apis: [
      { method: 'GET', path: '/api/dashboard/client/:id', description: 'Get client dashboard summary (cases count, progress, alerts)' }
    ],
    children: [

      // ── Profile ──
      {
        id: 'profile',
        label: 'Profile',
        icon: '👤',
        role: 'feature',
        badge: 'Patient',
        description: 'Patient profile management — view and update personal information, account settings, and notification preferences.',
        tags: ['Settings', 'User'],
        apis: [
          { method: 'GET',   path: '/api/clients/:id', description: 'Fetch client profile details' },
          { method: 'PATCH', path: '/api/clients/:id', description: 'Update client profile fields' }
        ],
        children: [
          {
            id: 'client-details',
            label: 'Client Details',
            icon: '📄',
            role: 'leaf',
            description: 'View full patient details: DOB, gender, emergency contacts, insurance info, and medical history summary.',
            tags: ['Read-Only', 'PII']
          },
          {
            id: 'update-profile',
            label: 'Update Profile',
            icon: '✏️',
            role: 'leaf',
            description: 'Editable form to update contact number, address, profile photo, emergency contacts, and communication preferences.',
            tags: ['Form', 'Edit'],
            apis: [
              { method: 'PATCH', path: '/api/clients/:id/profile', description: 'Update patient profile data' },
              { method: 'POST',  path: '/api/clients/:id/avatar', description: 'Upload profile photo to cloud storage' }
            ]
          }
        ]
      },

      // ── Cases ──
      {
        id: 'cases',
        label: 'Cases',
        icon: '📁',
        role: 'case',
        badge: 'Core Feature',
        description: 'Case management hub — each case represents a distinct injury or treatment episode. Patients can have multiple concurrent cases.',
        tags: ['Cases', 'Clinical'],
        apis: [
          { method: 'GET',  path: '/api/cases?clientId=:id', description: 'List all cases for the client' },
          { method: 'POST', path: '/api/cases', description: 'Create a new case (initiated by physio)' }
        ],
        children: [
          {
            id: 'case-list',
            label: 'Case List',
            icon: '📋',
            role: 'feature',
            description: 'Table/card view of all active and closed cases for the patient. Shows case title, physio, status, and start date.',
            tags: ['List View', 'Filter'],
            children: [
              {
                id: 'case-details',
                label: 'Case Details',
                icon: '🗂️',
                role: 'case',
                badge: 'Core',
                description: 'Full case workspace — the central node for all clinical activities within a case. Contains all sub-features below.',
                tags: ['Case Workspace'],
                apis: [
                  { method: 'GET', path: '/api/cases/:caseId', description: 'Get full case details with all linked data' }
                ],
                children: [

                  // Diagnosis
                  {
                    id: 'diagnosis',
                    label: 'Diagnosis',
                    icon: '🔬',
                    role: 'feature',
                    description: 'Clinical diagnosis entry — ICD codes, body parts affected, severity scoring, and diagnostic notes by physio.',
                    tags: ['Clinical', 'ICD-10'],
                    apis: [
                      { method: 'GET',  path: '/api/cases/:caseId/diagnosis', description: 'Fetch diagnosis for this case' },
                      { method: 'POST', path: '/api/cases/:caseId/diagnosis', description: 'Submit/update diagnosis' }
                    ],
                    children: [
                      {
                        id: 'clinical-notes',
                        label: 'Clinical Notes',
                        icon: '📝',
                        role: 'leaf',
                        description: 'Structured SOAP-format clinical notes tied to the diagnosis. Supports rich text and date-stamping.',
                        tags: ['SOAP', 'Notes'],
                        apis: [
                          { method: 'GET',  path: '/api/cases/:caseId/clinical-notes', description: 'Retrieve all clinical notes' },
                          { method: 'POST', path: '/api/cases/:caseId/clinical-notes', description: 'Add a new clinical note' },
                          { method: 'PATCH', path: '/api/cases/:caseId/clinical-notes/:noteId', description: 'Edit existing note' }
                        ]
                      }
                    ]
                  },

                  // Goals
                  {
                    id: 'goals',
                    label: 'Goals',
                    icon: '🎯',
                    role: 'feature',
                    description: 'Treatment goal tracking with separate tracks for short-term milestones, long-term outcomes, and the overall aim.',
                    tags: ['Goals', 'Outcomes'],
                    apis: [
                      { method: 'GET',  path: '/api/cases/:caseId/goals', description: 'List goals for the case' },
                      { method: 'POST', path: '/api/cases/:caseId/goals', description: 'Create a goal' },
                      { method: 'PATCH', path: '/api/cases/:caseId/goals/:goalId', description: 'Update goal status or description' }
                    ],
                    children: [
                      {
                        id: 'short-term-goals',
                        label: 'Short-Term Goals',
                        icon: '⚡',
                        role: 'leaf',
                        description: 'Immediate achievable milestones (1–4 weeks). E.g., reduce pain to 3/10, achieve 90° knee flexion.',
                        tags: ['< 4 Weeks']
                      },
                      {
                        id: 'long-term-goals',
                        label: 'Long-Term Goals',
                        icon: '🏆',
                        role: 'leaf',
                        description: 'Functional recovery targets (4–12+ weeks). E.g., return to sport, independence in daily activities.',
                        tags: ['4–12 Weeks']
                      },
                      {
                        id: 'aim',
                        label: 'Aim',
                        icon: '🌟',
                        role: 'leaf',
                        description: 'The overarching aim of the case — the overarching desired functional outcome agreed upon by physio and patient.',
                        tags: ['Outcome']
                      }
                    ]
                  },

                  // Exercise Program
                  {
                    id: 'exercise-program',
                    label: 'Exercise Program',
                    icon: '💪',
                    role: 'feature',
                    description: 'Structured home exercise program (HEP) assigned by the physio — sets, reps, frequency, and progression.',
                    tags: ['HEP', 'Exercises'],
                    apis: [
                      { method: 'GET',  path: '/api/cases/:caseId/exercise-program', description: 'Get current exercise program' },
                      { method: 'POST', path: '/api/cases/:caseId/exercise-program', description: 'Create or replace exercise program' },
                      { method: 'PATCH', path: '/api/cases/:caseId/exercise-program/:exId', description: 'Update a specific exercise' }
                    ]
                  },

                  // Exercise Games
                  {
                    id: 'exercise-games',
                    label: 'Exercise Games',
                    icon: '🕹️',
                    role: 'feature',
                    description: 'Gamified exercise module — physio assigns interactive games linked to therapeutic exercises for better engagement.',
                    tags: ['Gamification', 'Engagement'],
                    apis: [
                      { method: 'GET', path: '/api/games', description: 'Get all available exercise games' }
                    ],
                    children: [
                      {
                        id: 'assign-game',
                        label: 'Assign',
                        icon: '➕',
                        role: 'leaf',
                        description: 'Physio selects and assigns games from the catalogue to a patient\'s case with dosage parameters.',
                        tags: ['Physio Action'],
                        apis: [
                          { method: 'POST', path: '/api/cases/:caseId/games/assign', description: 'Assign a game to this case' }
                        ]
                      },
                      {
                        id: 'assigned-exercises',
                        label: 'Assigned Exercises',
                        icon: '✅',
                        role: 'leaf',
                        description: 'List of games and exercises currently assigned. Patient sees completion status and scores.',
                        tags: ['Patient View'],
                        apis: [
                          { method: 'GET', path: '/api/cases/:caseId/games/assigned', description: 'Get all assigned games for this case' },
                          { method: 'PATCH', path: '/api/cases/:caseId/games/:gameId/complete', description: 'Mark game session as completed' }
                        ]
                      }
                    ]
                  },

                  // Electrotherapy
                  {
                    id: 'electrotherapy',
                    label: 'Electrotherapy',
                    icon: '⚡',
                    role: 'feature',
                    description: 'Electrotherapy prescription module — TENS, ultrasound, IFT, and other modality prescriptions with parameters.',
                    tags: ['Modalities', 'TENS', 'IFT'],
                    apis: [
                      { method: 'GET',  path: '/api/cases/:caseId/electrotherapy', description: 'Get electrotherapy prescriptions' },
                      { method: 'POST', path: '/api/cases/:caseId/electrotherapy', description: 'Create new electrotherapy prescription' }
                    ],
                    children: [
                      {
                        id: 'prescribed',
                        label: 'Prescribed',
                        icon: '💊',
                        role: 'leaf',
                        description: 'Detailed view of all prescribed electrotherapy modalities with frequency, intensity, duration, and session count.',
                        tags: ['Rx', 'Modality Detail']
                      }
                    ]
                  },

                  // Case Notes
                  {
                    id: 'case-notes',
                    label: 'Case Notes',
                    icon: '🗒️',
                    role: 'feature',
                    description: 'Chronological session notes — each appointment generates a note documenting subjective, objective findings, and plan.',
                    tags: ['Session Notes', 'Timeline'],
                    apis: [
                      { method: 'GET',  path: '/api/cases/:caseId/notes', description: 'Get all case notes' },
                      { method: 'POST', path: '/api/cases/:caseId/notes', description: 'Create a new case note' }
                    ],
                    children: [
                      {
                        id: 'quick-note',
                        label: 'Quick Note',
                        icon: '⚡',
                        role: 'leaf',
                        description: 'Rapid-entry note widget — allows physio to add brief observations between sessions without the full SOAP template.',
                        tags: ['Quick Entry'],
                        apis: [
                          { method: 'POST', path: '/api/cases/:caseId/notes/quick', description: 'Add a quick note to the case' }
                        ]
                      }
                    ]
                  },

                  // Medical Documents
                  {
                    id: 'medical-documents',
                    label: 'Medical Documents',
                    icon: '📄',
                    role: 'feature',
                    description: 'Secure document vault — upload and manage X-rays, MRIs, referral letters, and insurance documents.',
                    tags: ['Documents', 'Storage'],
                    apis: [
                      { method: 'GET',    path: '/api/cases/:caseId/documents', description: 'List all documents for this case' },
                      { method: 'POST',   path: '/api/cases/:caseId/documents', description: 'Upload a new document' },
                      { method: 'DELETE', path: '/api/cases/:caseId/documents/:docId', description: 'Delete a document' }
                    ],
                    children: [
                      {
                        id: 'reports',
                        label: 'Reports',
                        icon: '📊',
                        role: 'leaf',
                        description: 'Structured reports generated from within the app — outcome measure reports, progress summaries, and billing reports.',
                        tags: ['Generated Reports'],
                        apis: [
                          { method: 'GET',  path: '/api/cases/:caseId/reports', description: 'Get all generated reports' },
                          { method: 'POST', path: '/api/cases/:caseId/reports/generate', description: 'Trigger report generation' }
                        ]
                      }
                    ]
                  },

                  // Progress Tracker
                  {
                    id: 'progress-tracker',
                    label: 'Progress Tracker',
                    icon: '📈',
                    role: 'feature',
                    description: 'Visual dashboard tracking patient recovery metrics — pain scores, ROM measurements, and functional outcomes over time.',
                    tags: ['Analytics', 'Outcomes'],
                    apis: [
                      { method: 'GET',  path: '/api/cases/:caseId/progress', description: 'Fetch progress data series' },
                      { method: 'POST', path: '/api/cases/:caseId/progress', description: 'Submit new progress measurement' }
                    ],
                    children: [
                      {
                        id: 'client-progress',
                        label: 'Client Progress',
                        icon: '📉',
                        role: 'leaf',
                        description: 'Interactive charts showing pain VAS, ROM, strength, and functional score trends across all sessions.',
                        tags: ['Charts', 'VAS', 'ROM']
                      }
                    ]
                  },

                  // Payments
                  {
                    id: 'payments',
                    label: 'Payments',
                    icon: '💳',
                    role: 'feature',
                    description: 'Payment management per case — view invoices, payment history, outstanding balances, and make payments.',
                    tags: ['Billing', 'Finance'],
                    apis: [
                      { method: 'GET',  path: '/api/cases/:caseId/payments', description: 'Get all payments for this case' },
                      { method: 'POST', path: '/api/cases/:caseId/payments', description: 'Create a payment record or initiate payment' }
                    ],
                    children: [
                      {
                        id: 'client-payment',
                        label: 'Client Payment per Case',
                        icon: '🧾',
                        role: 'leaf',
                        description: 'Itemized billing view — session fees, exercise program fees, assessment fees, and insurance claim reference numbers.',
                        tags: ['Invoice', 'Medicare'],
                        apis: [
                          { method: 'GET',  path: '/api/cases/:caseId/payments/invoice', description: 'Generate or retrieve invoice PDF' },
                          { method: 'POST', path: '/api/payments/gateway', description: 'Process online payment via payment gateway' }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },

      // ── Assigned Physios ──
      {
        id: 'assigned-physios',
        label: 'Assigned Physios',
        icon: '👨‍⚕️',
        role: 'feature',
        badge: 'Patient',
        description: 'View all physiotherapists assigned to the patient across all cases. Shows availability, specialty, and contact options.',
        tags: ['Physio', 'Contact'],
        apis: [
          { method: 'GET', path: '/api/clients/:id/physios', description: 'Get all physios assigned to this client' }
        ]
      }
    ]
  }
];
