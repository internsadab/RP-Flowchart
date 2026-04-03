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
                    description: 'Open a new treatment case for a patient — links diagnosis, goals, and exercise program.',
                    children: [
                      {
                        id: 'physio-cc-select-patient',
                        name: 'Select patient or Enter new details',
                        icon: '👤',
                        description: 'Identify an existing patient or register a new one for this case.',
                        children: [
                          {
                            id: 'physio-cc-clinical-notes',
                            name: 'Clinical Notes',
                            icon: '📝',
                            description: 'Record initial clinical observations and assessment notes.',
                            children: [
                              {
                                id: 'physio-cc-ex-prog-assign',
                                name: 'Exercise Program Assignment',
                                icon: '🏋️',
                                description: 'Define and assign the therapeutic exercise regime.',
                                children: [
                                  {
                                    id: 'physio-cc-assign-ex',
                                    name: 'Assign Exercise program',
                                    icon: '✅',
                                    description: 'Finalize the exercise selection and frequency.'
                                  },
                                  {
                                    id: 'physio-cc-manage-case',
                                    name: 'Manage Case details',
                                    icon: '🛠️',
                                    description: 'Edit case parameters, diagnosis, and goals.',
                                    linkTo: 'physio-cases-detail'
                                  },
                                  {
                                    id: 'physio-cc-create-another',
                                    name: 'Create Another Case',
                                    icon: '➕',
                                    description: 'Start the flow again for a different treatment episode.'
                                  },
                                  {
                                    id: 'physio-cc-view-details',
                                    name: 'View Case details',
                                    icon: '📄',
                                    description: 'Go to the comprehensive case overview page.',
                                    linkTo: 'physio-cases-detail'
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    id: 'physio-patients',
                    name: 'Patients',
                    icon: '🧑‍⚕️',
                    description: 'View and manage the full list of patients assigned to you.',
                    children: [
                      {
                        id: 'physio-patient-list',
                        name: 'Patient List',
                        icon: '📋',
                        description: 'The search and list view for all clinic patients.',
                        children: [
                          {
                            id: 'physio-select-patient',
                            name: 'Select Patient',
                            icon: '🔍',
                            description: 'Identify and open a specific patient record for detailed management.',
                            children: [
                              {
                                id: 'physio-patient-cases',
                                name: 'Cases',
                                icon: '📁',
                                description: 'All treatment cases for this patient.',
                                children: [
                                  {
                                    id: 'physio-cases-list',
                                    name: 'Case List',
                                    icon: '🗂️',
                                    description: 'Chronological list of all treatment episodes for this patient.',
                                    children: [
                                      {
                                        id: 'physio-cases-detail',
                                        name: 'Case Details',
                                        icon: '📄',
                                        description: 'Comprehensive overview of a specific case.',
                                        children: [
                                          { id: 'physio-case-diagnosis', name: 'Diagnosis', icon: '🩺', description: 'Medical diagnosis and assessment.' },
                                          { id: 'physio-case-goals', name: 'Goals', icon: '🎯', description: 'Defined short and long-term treatment objectives.' },
                                          { id: 'physio-case-exprog', name: 'Exercise Programs', icon: '🏋️', description: 'Assigned exercise routines and frequency.' },
                                          { id: 'physio-case-exgames', name: 'Exercise Games', icon: '🎮', description: 'Interactive training games assigned for this case.' },
                                          { id: 'physio-case-electro', name: 'Electro Therapy', icon: '⚡', description: 'Electronic stimulation therapy prescriptions.' },
                                          { id: 'physio-case-notes', name: 'Case Notes', icon: '📝', description: 'Session notes and clinical observations.' },
                                          { id: 'physio-case-progress', name: 'Progress Tracker', icon: '📈', description: 'Analytical view of recovery milestones over time.' },
                                          { id: 'physio-case-payments', name: 'Payments', icon: '💳', description: 'Case-specific billing and transaction history.' }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              },
                              { id: 'physio-patient-games', name: 'Games Session', icon: '🕹️', description: 'Direct access to patient\'s historical and current gaming sessions.' },
                              { id: 'physio-patient-carepartner', name: 'CarePartner', icon: '🤝', description: 'Manage care partner access and coordination for this patient.' },
                              { id: 'physio-patient-cp-note', name: 'CarePartner Note', icon: '🗒️', description: 'Specific notes and reports shared with or received from care partners.' }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    id: 'physio-clinics-services',
                    name: 'Clinics & Services',
                    icon: '🏥',
                    description: 'Manage your clinic profile, branch locations, and available service offerings.',
                    children: [
                      {
                        id: 'physio-clinics-list',
                        name: 'Clinics List',
                        icon: '📋',
                        description: 'View and manage all registered clinic locations.',
                        children: [
                          {
                            id: 'physio-add-clinic',
                            name: 'Add Clinic',
                            icon: '➕',
                            description: 'Register a new clinic branch to your profile.'
                          }
                        ]
                      },
                      {
                        id: 'physio-services-list',
                        name: 'Services List',
                        icon: '🛠️',
                        description: 'View and manage the services provided by your clinics.',
                        children: [
                          {
                            id: 'physio-add-service',
                            name: 'Add Service',
                            icon: '➕',
                            description: 'Define a new therapeutic service or treatment type.'
                          }
                        ]
                      }
                    ]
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
                    description: 'View and manage your active RP-WEB subscription plan and billing details.',
                    children: [
                      {
                        id: 'physio-sub-current',
                        name: 'Current Plan',
                        icon: '📄',
                        description: 'View details of your currently active subscription.',
                        children: [
                          {
                            id: 'physio-sub-upgrade',
                            name: 'Upgrade',
                            icon: '🚀',
                            description: 'Upgrade your existing plan to unlock more features.',
                            children: [
                              {
                                id: 'physio-sub-choose',
                                name: 'Choose Plan',
                                icon: '🎯',
                                description: 'Select the perfect tier for your professional needs.',
                                children: [
                                  {
                                    id: 'physio-sub-branding',
                                    name: 'Your Branding',
                                    icon: '🏷️',
                                    description: 'Custom branding and white-label options.'
                                  },
                                  {
                                    id: 'physio-sub-pro',
                                    name: 'Pro',
                                    icon: '⭐',
                                    description: 'Advanced features for established practices.'
                                  },
                                  {
                                    id: 'physio-sub-enterprise',
                                    name: 'Enterprise',
                                    icon: '🏢',
                                    description: 'Full-scale solutions for large clinics.'
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        id: 'physio-sub-usage',
                        name: 'Usage',
                        icon: '📈',
                        description: 'Monitor your platform usage against plan limits.'
                      },
                      {
                        id: 'physio-sub-history',
                        name: 'History',
                        icon: '🕒',
                        description: 'Access your past invoices and billing records.'
                      }
                    ]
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
