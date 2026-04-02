import { FlowNode } from '../models/flowchart.model';

export const CMS_FLOWCHART_DATA: FlowNode[] = [
  {
    id: 'cms-portal',
    name: 'CMS Portal',
    icon: '⚡',
    description: 'The central Content Management System for RP-WEB staff, physios, and care partners.',
    expanded: true,
    children: [
      {
        id: 'cms-signin',
        name: 'Sign In',
        icon: '🔐',
        description: 'Secure authentication gateway for all CMS users.',
        expanded: true,
        children: [
          {
            id: 'cms-select-role',
            name: 'Select Role',
            icon: '👥',
            description: 'Choose your role to access the appropriate CMS dashboard and tools.',
            expanded: true,
            children: [
              {
                id: 'cms-role-physio',
                name: 'Physio',
                icon: '🩺',
                description: 'Physiotherapist portal — manage patient cases, exercise programs, notes, and sessions.',
                children: [
                  {
                    id: 'physio-settings',
                    name: 'Settings',
                    icon: '⚙️',
                    description: 'Manage account preferences, security, and clinic branding configurations.',
                    children: [
                      {
                        id: 'physio-settings-account',
                        name: 'Account',
                        icon: '👤',
                        description: 'View and update your personal account details and profile information.'
                      },
                      {
                        id: 'physio-settings-password',
                        name: 'Update Password',
                        icon: '🔑',
                        description: 'Change your login password securely.'
                      },
                      {
                        id: 'physio-settings-pdf',
                        name: 'Clinic PDF Branding',
                        icon: '🖨️',
                        description: 'Customize clinic logo, colors, and details shown on exported PDF reports.'
                      }
                    ]
                  },
                  {
                    id: 'physio-create-case',
                    name: 'Create Case',
                    icon: '📁',
                    description: 'Open a new treatment case for a patient — links diagnosis, goals, and exercise program.'
                  },
                  {
                    id: 'physio-patients',
                    name: 'Patients',
                    icon: '🧑‍⚕️',
                    description: 'View and manage the full list of patients assigned to you.'
                  },
                  {
                    id: 'physio-clinics-services',
                    name: 'Clinics & Services',
                    icon: '🏥',
                    description: 'Manage your clinic profile, branch locations, and available service offerings.'
                  },
                  {
                    id: 'physio-leads',
                    name: 'Leads',
                    icon: '📊',
                    description: 'Track prospective patients who have shown interest but not yet started treatment.'
                  },
                  {
                    id: 'physio-subscription',
                    name: 'Subscription',
                    icon: '💳',
                    description: 'View and manage your active RP-WEB subscription plan and billing details.'
                  },
                  {
                    id: 'physio-public-profile',
                    name: 'My Public Profile',
                    icon: '🌐',
                    description: 'Edit your publicly visible profile shown to patients searching for physios on the platform.'
                  },
                  {
                    id: 'physio-support',
                    name: 'Support',
                    icon: '🛟',
                    description: 'Raise tickets, access FAQs, and contact the RP-WEB support team.'
                  }
                ]
              },
              {
                id: 'cms-role-carepartner',
                name: 'CarePartner',
                icon: '🤝',
                description: 'CarePartner portal — view assigned patients, coordinate care, and track recovery progress.',
              },
              {
                id: 'cms-role-staff',
                name: 'Staff',
                icon: '🏢',
                description: 'Admin staff portal — manage clinic operations, billing, appointments, and user accounts.',
              }
            ]
          }
        ]
      }
    ]
  }
];
