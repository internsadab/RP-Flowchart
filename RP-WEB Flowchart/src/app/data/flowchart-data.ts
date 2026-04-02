import { FlowNode } from '../models/flowchart.model';

export const FLOWCHART_DATA: FlowNode[] = [
  {
    id: 'rp-platform',
    name: 'RP-WEB Platform',
    icon: '🌟',
    description: 'The complete software system connecting clinics and patients.',
    expanded: true, // Root is expanded by default
    children: [
      {
        id: 'website',
        name: 'Website Flow',
        icon: '🌐',
        description: 'The public-facing marketing pages where users first discover RP-WEB.',
        children: [
          { id: 'web-home', name: 'Home', icon: '🏠', description: 'The main landing page showing platform benefits.' },
          { id: 'web-physios', name: 'For Physios', icon: '🩺', description: 'Explains why clinics should use our software.' },
          { id: 'web-patients', name: 'For Patients', icon: '🧑‍⚕️', description: 'Explains how patients use the app to recover faster.' },
          { id: 'web-assessment', name: 'Assessment', icon: '📋', description: 'A quick quiz to check if a patient needs physiotherapy.' },
          { id: 'web-games', name: 'Games', icon: '🎮', description: 'A showcase of our interactive exercise games.' },
          { id: 'web-associate', name: 'Associate Physios', icon: '🤝', description: 'A directory to find registered physiotherapists.' },
          { id: 'web-signin', name: 'Sign-In', icon: '🔑', description: 'Entry point for returning users.' }
        ]
      },
      {
        id: 'auth',
        name: 'Auth Flow',
        icon: '🔐',
        description: 'How users securely register or access their accounts.',
        children: [
          { id: 'auth-signup', name: 'Sign-Up', icon: '✍️', description: 'Form where new users create an account.' },
          { 
            id: 'auth-login', 
            name: 'Login', 
            icon: '🚪',
            description: 'Where users enter credentials to access the system.',
            children: [
              { id: 'auth-dashboard', name: 'Leads to Client Dashboard', icon: '➡️', description: 'Once logged in, patients are redirected to their dashboard hub.' }
            ]
          }
        ]
      },
      {
        id: 'dashboard',
        name: 'Client Dashboard',
        icon: '📊',
        description: 'The central hub for a patient to manage their recovery journey.',
        children: [
          {
            id: 'dash-profile',
            name: 'Profile',
            icon: '👤',
            description: 'Where patients manage their personal information.',
            children: [
              { id: 'prof-details', name: 'Client Details', icon: '📄', description: 'View current contact and medical info.' },
              { id: 'prof-update', name: 'Update Details', icon: '✏️', description: 'Form to change or update user information.' }
            ]
          },
          {
            id: 'dash-cases',
            name: 'Cases',
            icon: '📁',
            description: 'A "Case" represents an active injury being treated by a physio.',
            children: [
              { id: 'case-list', name: 'Case List', icon: '📋', description: 'List of all current and previous injuries being treated.' },
              {
                id: 'case-view',
                name: 'Case',
                icon: '🗂️',
                description: 'The complete folder of one specific injury treatment.',
                children: [
                  { id: 'c-diag', name: 'Diagnosis', icon: '🔬', description: 'The official medical problem identified by the physio.' },
                  { id: 'c-goals', name: 'Goals', icon: '🎯', description: 'The recovery targets set by the physio (e.g., "Walk without pain").' },
                  { id: 'c-exprog', name: 'Exercise Program', icon: '💪', description: 'The daily physical exercises assigned to the patient.' },
                  { id: 'c-exgame', name: 'Exercise Games', icon: '🕹️', description: 'Interactive games that make exercises fun.' },
                  { id: 'c-elec', name: 'Electrotherapy', icon: '⚡', description: 'Machines prescribed to help with pain or healing.' },
                  { id: 'c-notes', name: 'Notes', icon: '🗒️', description: 'The daily session notes written by the physio.' },
                  { id: 'c-meddocs', name: 'Medical Documents', icon: '📄', description: 'Uploaded X-rays, MRI scans, or clearance letters.' },
                  { id: 'c-prog', name: 'Progress Tracker', icon: '📈', description: 'Charts tracking how much better the patient is getting.' },
                  { id: 'c-pay', name: 'Payments', icon: '💳', description: 'Bills and receipts for the treatment sessions.' }
                ]
              }
            ]
          },
          {
            id: 'dash-physios',
            name: 'Assigned Physios',
            icon: '👨‍⚕️',
            description: 'A list of all doctors currently treating the patient.'
          }
        ]
      }
    ]
  }
];
