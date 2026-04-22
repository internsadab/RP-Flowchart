import { FlowNode } from '../models/flowchart.model';

export const CMS_FLOWCHART_DATA: FlowNode[] = [
  {
    id: 'cms-portal',
    name: 'CMS Portal',
    icon: '⚡',
    description: 'The central Content Management System for RP-WEB staff, physios, and care partners.',
    expanded: false,
    children: [
      {
        id: 'cms-signin',
        name: 'Sign In',
        icon: '🔐',
        description: 'Secure authentication gateway for all CMS users.',
        expanded: false,
        children: [
          {
            id: 'cms-select-role',
            name: 'Select Role',
            icon: '👥',
            description: 'Choose your role to access the appropriate CMS dashboard and tools.',
            expanded: false,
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
                        description: 'Access and manage your personal account information, including profile details, account verification status, contact information, and other basic account preferences required for maintaining your CMS profile.'
                      },
                      {
                        id: 'physio-settings-password',
                        name: 'Update Password',
                        icon: '🔑',
                        description: 'Securely update your account password whenever needed to ensure account protection and maintain login security across the CMS portal.'
                      },
                      {
                        id: 'physio-settings-pdf',
                        name: 'Clinic PDF Branding',
                        icon: '🖨️',
                        description: 'Configure clinic branding settings such as clinic logo, clinic name, colors, and other details that will appear automatically in exported PDF reports and patient documents.'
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
                        description: 'Start a new case by either selecting an existing patient from the available records or entering complete details for a new patient registration.',
                        children: [
                          {
                            id: 'physio-cc-clinical-notes',
                            name: 'Clinical Notes',
                            icon: '📝',
                            description: 'Record important clinical observations, patient condition details, assessment findings, and therapist notes during the initial case creation process.',
                            children: [
                              {
                                id: 'physio-cc-ex-prog-assign',
                                name: 'Exercise Program Assignment',
                                icon: '🏋️',
                                description: 'Create and organize a treatment-based exercise program according to the patient’s diagnosis, recovery goals, and therapy requirements.',
                                children: [
                                  {
                                    id: 'physio-cc-assign-ex',
                                    name: 'Assign Exercise Program',
                                    icon: '✅',
                                    description: 'Finalize and assign selected exercises with repetitions, duration, instructions, and frequency for patient treatment.'
                                  },
                                  {
                                    id: 'physio-cc-manage-case',
                                    name: 'Manage Case details',
                                    icon: '🛠️',
                                    description: 'Edit and manage case-related information such as diagnosis, treatment goals, exercise assignments, and other therapy-related configurations.',
                                    linkTo: 'physio-cases-detail'
                                  },
                                  {
                                    id: 'physio-cc-create-another',
                                    name: 'Create Another Case',
                                    icon: '➕',
                                    description: 'Begin a new treatment case for another patient condition, follow-up treatment cycle, or separate therapy requirement.'
                                  },
                                  {
                                    id: 'physio-cc-view-details',
                                    name: 'View Case details',
                                    icon: '📄',
                                    description: 'Open and review the complete case overview including diagnosis, exercises, notes, progress, and payment details.',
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
                        description: 'View, search, and manage all patients registered under your clinic or linked to your professional account.',
                        children: [
                          {
                            id: 'physio-select-patient',
                            name: 'Select Patient',
                            icon: '🔍',
                            description: 'Open a specific patient profile to access all related treatment records, cases, and session history.',
                            children: [
                              {
                                id: 'physio-patient-cases',
                                name: 'Cases',
                                icon: '📁',
                                description: 'View all treatment cases created for the selected patient under different therapy sessions or treatment periods.',
                                children: [
                                  {
                                    id: 'physio-cases-list',
                                    name: 'Case List',
                                    icon: '🗂️',
                                    description: 'Display all available treatment cases associated with the selected patient in an organized list for easy access.',
                                    children: [
                                      {
                                        id: 'physio-cases-detail',
                                        name: 'Case Details',
                                        icon: '📄',
                                        linkTo: 'cp-select-case',
                                        description: 'Access the complete treatment case information including diagnosis, goals, exercises, progress, notes, and billing details.',
                                        children: [
                                          { id: 'physio-case-diagnosis', name: 'Diagnosis', icon: '🩺', description: 'Review or update the medical diagnosis and clinical condition associated with the selected treatment case.' },
                                          { id: 'physio-case-goals', name: 'Goals', icon: '🎯', description: 'Define and monitor treatment objectives, recovery milestones, and expected outcomes for the patient.' },
                                          { id: 'physio-case-exprog', name: 'Exercise Programs', icon: '🏋️', description: 'View all assigned rehabilitation exercises, therapy schedules, and structured treatment activities.' },
                                          { id: 'physio-case-exgames', name: 'Exercise Games', icon: '🎮', description: 'Assign or review interactive therapeutic games designed to improve patient engagement and support rehabilitation progress.' },
                                          { id: 'physio-case-electro', name: 'Electro Therapy', icon: '⚡', description: 'Manage electrotherapy-related treatment details, prescribed sessions, and device-based therapy assignments.' },
                                          { id: 'physio-case-notes', name: 'Case Notes', icon: '📝', description: 'Maintain session-wise therapist notes, treatment observations, and clinical updates throughout the treatment cycle.' },
                                          { id: 'physio-case-progress', name: 'Progress Tracker', icon: '📈', description: 'Monitor patient recovery progress through measurable milestones, activity completion, and treatment improvements over time.' },
                                          { id: 'physio-case-payments', name: 'Payments', icon: '💳', description: 'Access payment records, billing history, and financial details associated with the patient’s treatment case.' }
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
                        description: 'View all registered clinic branches and manage clinic-specific information such as location and available services.',
                        children: [
                          {
                            id: 'physio-add-clinic',
                            name: 'Add Clinic',
                            icon: '➕',
                            description: 'Register a new clinic branch by entering clinic details, address, and operational information.'
                          }
                        ]
                      },
                      {
                        id: 'physio-services-list',
                        name: 'Services List',
                        icon: '🛠️',
                        description: 'View and manage all therapeutic services currently offered by the clinic.',
                        children: [
                          {
                            id: 'physio-add-service',
                            name: 'Add Service',
                            icon: '➕',
                            description: 'Add a new treatment service, therapy type, or specialized clinical offering for patients.'
                          }
                        ]
                      }
                    ]
                  },
                  {
                    id: 'physio-leads',
                    name: 'Leads',
                    icon: '📊',
                    description: 'Track and manage potential patients, inquiries, and interested users who have not yet started treatment.'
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
                        description: 'View details of the active subscription plan, including available features and current access limits.',
                        children: [
                          {
                            id: 'physio-sub-upgrade',
                            name: 'Upgrade',
                            icon: '🚀',
                            description: 'Upgrade the subscription plan to access additional features, higher limits, and advanced CMS capabilities.',
                            children: [
                              {
                                id: 'physio-sub-choose',
                                name: 'Choose Plan',
                                icon: '🎯',
                                description: 'Compare available subscription options and select the plan best suited for clinic requirements.',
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
                        description: 'Monitor current platform usage against subscription limits and feature availability.'
                      },
                      {
                        id: 'physio-sub-history',
                        name: 'History',
                        icon: '🕒',
                        description: 'Review previous invoices, billing transactions, and subscription payment records.'
                      }
                    ]
                  },
                  {
                    id: 'physio-public-profile',
                    name: 'My Public Profile',
                    icon: '🌐',
                    description: 'Manage the information displayed publicly to patients, including professional details, profile image, and clinic visibility.'
                  },
                  {
                    id: 'physio-support',
                    name: 'Support',
                    icon: '🛟',
                    description: 'Access support resources, submit issues, request assistance, and contact the platform support team when needed.'
                  }
                ]
              },
              {
                id: 'cms-role-carepartner',
                name: 'CarePartner',
                icon: '🤝',
                description: 'CarePartner portal — provide coordinated support for assigned patients with read-only access to recovery metrics.',
                expanded: false,
                children: [
                  {
                    id: 'cp-patient-list',
                    name: 'Patient List',
                    icon: '📋',
                    description: 'View the list of patients where you are assigned as a CarePartner.',
                    children: [
                      {
                        id: 'cp-select-patient',
                        name: 'Select Patient',
                        icon: '🔍',
                        description: 'Identify and open a specific patient record to access their treatment documentation.',
                        children: [
                          {
                            id: 'cp-patient-cases',
                            name: 'Cases',
                            icon: '📁',
                            description: 'View all treatment cases and episodes associated with this patient.',
                            children: [
                              {
                                id: 'cp-cases-list',
                                name: 'Case List',
                                icon: '🗂️',
                                description: 'List of all treatment cases for this patient.',
                                children: [
                                  {
                                    id: 'cp-select-case',
                                    name: 'Select Case',
                                    icon: '📄',
                                    description: 'Open a specific case to view detailed treatment information.',
                                    children: [
                                      {
                                        id: 'cp-view-diagnosis',
                                        name: 'Diagnosis',
                                        icon: '🩺',
                                        description: 'View the medical diagnosis and clinical condition associated with the treatment case.'
                                      },
                                      {
                                        id: 'cp-view-goals',
                                        name: 'Goals',
                                        icon: '🎯',
                                        description: 'Monitor treatment objectives, recovery milestones, and expected outcomes for the patient.'
                                      },
                                      {
                                        id: 'cp-view-exprog',
                                        name: 'Exercise Programs',
                                        icon: '🏋️',
                                        description: 'View assigned rehabilitation exercises, therapy schedules, and clinical treatment activities.'
                                      },
                                      {
                                        id: 'cp-view-exgames',
                                        name: 'Exercise Games',
                                        icon: '🎮',
                                        description: 'Review interactive therapeutic games designed to support patient rehabilitation progress.'
                                      },
                                      {
                                        id: 'cp-view-electro',
                                        name: 'Electro Therapy',
                                        icon: '⚡',
                                        description: 'View electrotherapy sessions and prescribed device-based therapy assignments.'
                                      },
                                      {
                                        id: 'cp-view-notes',
                                        name: 'Case Notes',
                                        icon: '📝',
                                        description: 'Access session-wise therapist notes and clinical updates throughout the treatment cycle.'
                                      },
                                      {
                                        id: 'cp-view-progress',
                                        name: 'Progress Tracker',
                                        icon: '📈',
                                        description: 'Track recovery progress through measurable milestones and treatment improvements over time.'
                                      },
                                      {
                                        id: 'cp-view-payments',
                                        name: 'Payments',
                                        icon: '💳',
                                        description: 'View billing history and financial details associated with the patient treatment case.'
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            id: 'cp-game-sessions',
                            name: 'Game Sessions',
                            icon: '🕹️',
                            description: 'Monitor patient performance and results across all interactive rehabilitation games.'
                          },
                          {
                            id: 'cp-carepartner-notes',
                            name: 'CarePartner Notes',
                            icon: '🗒️',
                            description: 'Review communications and notes shared specifically with the care partner team.'
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                id: 'cms-role-staff',
                name: 'Staff Administrator',
                icon: '👨‍💼',
                description: 'Full administrative access for RP-WEB operations staff.',
                expanded: false,
                children: [
                  {
                    id: 'staff-user-admin',
                    name: 'User Admin',
                    icon: '👥',
                    description: 'Manage providers, patients, and system access levels.',
                    children: [
                      {
                        id: 'staff-providers',
                        name: 'Providers',
                        icon: '🩺',
                        description: 'Manage healthcare providers on the platform.',
                        children: [
                          { id: 'staff-providers-list', name: 'Providers List', icon: '📋', description: 'List of providers added by staff.' },
                          { id: 'staff-add-provider', name: 'Add Provider', icon: '➕', description: 'Onboard a new healthcare provider.' }
                        ]
                      },
                      {
                        id: 'staff-patients',
                        name: 'Patient List',
                        icon: '🧑‍🤝‍🧑',
                        description: 'Comprehensive list of patients added by providers.'
                      }
                    ]
                  },
                  {
                    id: 'staff-content-admin',
                    name: 'Content Admin',
                    icon: '📝',
                    description: 'Manage platform articles, highlights, and educational materials.',
                    children: [
                      { id: 'staff-content-articles', name: 'Articles', icon: '📄', description: 'Editorial content and blog posts.' },
                      { id: 'staff-content-highlights', name: 'Highlights', icon: '✨', description: 'Featured content and platform announcements.' }
                    ]
                  },
                  {
                    id: 'staff-sales-admin',
                    name: 'Sales Admin',
                    icon: '📈',
                    description: 'Handle inquiries, contact requests, and user feedback.',
                    children: [
                      { id: 'staff-sales-inquiries', name: 'Inquiries', icon: '📧', description: 'Manage sales and partnership leads.' },
                      { id: 'staff-sales-contact-feedback', name: 'Contact & Feedback', icon: '💬', description: 'Process general support and feedback submissions.' }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
