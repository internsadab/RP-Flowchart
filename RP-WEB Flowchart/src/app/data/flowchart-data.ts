import { FlowNode } from "../models/flowchart.model";

export const FLOWCHART_DATA: FlowNode[] = [
  {
    id: "website",
    name: "WEBSITE FLOW (WEB)",
    description: "Main entry points of the website for users",
    expanded: true,
    children: [
      {
        id: "p1-home",
        name: "Home",
        description: "The home page is the main landing area for all users, providing an overview of the platform and its services. It helps users understand the purpose of the website and navigate easily. It acts as the starting point for exploring features.",
      },
      {
        id: "p1-physios",
        name: "For Physios",
        description: "This section is designed specifically for physiotherapists, explaining the tools and features available to them. It highlights benefits like case management and patient tracking. It also encourages physios to join the platform.",
      },
      {
        id: "p1-patient",
        name: "For Patient",
        description: "This section focuses on patients and explains how they can use the platform for their recovery journey. It provides information about available services and benefits. It guides patients toward registration and usage.",
      },
      {
        id: "p1-assessment",
        name: "Assessment",
        description: "The assessment section includes tools and tests used to evaluate a patient’s condition. It helps in identifying the severity and type of injury. This information is used to create effective treatment plans.",
      },
      {
        id: "p1-games",
        name: "Games",
        description: "The games section provides interactive and engaging exercises for patients. These activities make rehabilitation more enjoyable. It also helps in tracking performance and recovery progress.",
      },
      {
        id: "p1-assoc",
        name: "Associate Physios",
        description: "This section displays a network of associated physiotherapists. It helps in collaboration and referrals between professionals. It also expands the reach of services.",
      },
      {
        id: "p1-signin",
        name: "Sign-In",
        description: "The sign-in option allows existing users to securely log into the system. It verifies user credentials before granting access. After login, users are redirected to their dashboard.",
        children: [
          {
            id: "p1-signup",
            name: "Sign-UP",
            description: "The sign-up process allows new users to register on the platform. It collects essential details such as name, email, and phone number. After registration, users can access system features.",
          },
          {
            id: "p1-login",
            name: "Login",
            description: "The login function is used by registered users to access their accounts. It ensures secure authentication of user credentials. Once verified, users are directed to their dashboard.",
            children: [
              {
                id: "p2-dashboard",
                name: "Client Dashboard",
                description: "The client dashboard acts as the central hub for all user activities. It provides access to cases, profile, and assigned physiotherapists. It helps users manage everything in one place.",
                children: [
                  {
                    id: "p2-profile",
                    name: "Profile",
                    description: "The profile section stores the personal information of the client. It allows users to view and manage their details. Keeping this updated ensures accurate records.",
                    children: [
                      {
                        id: "p2-prof-details",
                        name: "Client Details / Update Details",
                        description: "This section displays detailed personal and medical information of the client. It allows users to update their data when needed. It ensures that correct information is used for treatment.",
                      },
                    ],
                  },
                  {
                    id: "p2-cases",
                    name: "Cases",
                    description: "The cases section is used to manage all patient-related cases. It includes both ongoing and past cases. Users can access detailed information for each case.",
                    children: [
                      {
                        id: "p2-cases-list",
                        name: "Case List",
                        description: "The case list displays all cases in an organized format. It allows users to easily select a specific case. It improves navigation and accessibility.",
                        children: [
                          {
                            id: "p2-cases-case",
                            name: "Case",
                            description: "The case section provides detailed information about a selected case. It includes diagnosis, treatment, and progress. It acts as the main workspace for case management.",
                            children: [
                              {
                                id: "p3-diag",
                                name: "Diagnosis",
                                description: "The diagnosis defines the medical condition of the patient. It helps physiotherapists understand the problem clearly. It forms the base for treatment planning.",
                                children: [
                                  {
                                    id: "p3-diag-notes",
                                    name: "Clinical Notes",
                                    description:
                                      "Clinical notes store observations made by the physiotherapist. They help track the patient’s condition over time. These notes are useful for future reference.",
                                  },
                                ],
                              },
                              {
                                id: "p3-goals",
                                name: "Goals",
                                description: "The goals section defines recovery targets for the patient. It includes both short-term and long-term objectives. It guides the overall treatment plan.",
                                children: [
                                  {
                                    id: "p3-goals-long",
                                    name: "Long Term",
                                    description: "Long-term goals focus on complete recovery and rehabilitation. They ensure sustained improvement over time. These goals define the final outcome of treatment.",
                                  },
                                  {
                                    id: "p3-goals-short",
                                    name: "Short Term",
                                    description: "Short-term goals focus on immediate improvements in the patient’s condition. They help in achieving quick progress. These goals are important for early recovery stages.",
                                  },
                                ],
                              },
                              {
                                id: "p3-exprog",
                                name: "Exercise Programs",
                                description: "This section contains structured exercise plans for patients. These programs are designed based on diagnosis. They help guide patients through recovery.",
                                children: [
                                  {
                                    id: "p3-exprog-assign",
                                    name: "Assign Games",
                                    description: "This feature allows physiotherapists to assign specific games to patients. It customizes therapy sessions. It ensures exercises match patient needs.",
                                  },
                                  {
                                    id: "p3-exprog-list",
                                    name: "Assigned Exercises",
                                    description: "This section lists all exercises assigned to the patient. It helps track completion and adherence. It ensures consistency in therapy.",
                                  },
                                ],
                              },
                              {
                                id: "p3-exgames",
                                name: "Exercise Games",
                                description: "Exercise games provide a fun and engaging way to perform therapy. They improve patient participation. They also help track performance.",
                              },
                              {
                                id: "p3-elec",
                                name: "Electro Therapy",
                                description: "Electro therapy uses electrical techniques for treatment. It helps reduce pain and improve muscle function. It is prescribed based on the patient’s condition.",
                                children: [
                                  {
                                    id: "p3-elec-presc",
                                    name: "Prescribed Electrotherapy",
                                    description: "This shows the list of electro therapies assigned to a patient. It is based on diagnosis and treatment needs. It ensures structured therapy execution.",
                                  },
                                ],
                              },
                              {
                                id: "p3-notes",
                                name: "Case Notes",
                                description: "Case notes include detailed updates related to a case. They are recorded during treatment sessions. They help track changes and progress.",
                                children: [
                                  {
                                    id: "p3-notes-quick",
                                    name: "Quick Note for Case",
                                    description: "Quick notes allow fast and short updates for a case. They are useful for daily observations. They simplify documentation.",
                                  },
                                ],
                              },
                                {
                                id: "p3-Medi-Docs",
                                name: "Medical Documents",
                                description: "This section stores all uploaded medical files. It includes reports, prescriptions, and scans. It allows easy access for both patient and physio.",
                                children: [
                                  {
                                    id: "p3-Medi-reports",
                                    name: "Medical Reports",
                                    description: "Medical reports include diagnostic results and analysis. They help in understanding the patient’s condition. They support treatment decisions.",
                                  },
                                ],
                              },
                              {
                                id: "p3-prog",
                                name: "Progress Tracker",
                                description: "The progress tracker monitors patient improvement over time. It uses data and performance metrics. It helps evaluate recovery",
                                children: [
                                  {
                                    id: "p3-prog-client",
                                    name: "Client's Progress",
                                    description: "This section shows the individual progress of the patient. It may include visual or numerical tracking. It helps in motivating the patient.",
                                  },
                                ],
                              },
                              {
                                id: "p3-payments",
                                name: "Payments",
                                description: "The payments section manages all financial transactions. It tracks payment status and history. It ensures smooth billing processes.",
                                children: [
                                  {
                                    id: "p3-pay-case",
                                    name: "Client's Payment for Each Case",
                                    description: "This section tracks payments for each individual case. It shows paid and pending amounts. It helps in maintaining financial transparency.",
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    id: "p2-prof-physios",
                    name: "Assigned physios",
                    description:
                      "This section shows the physiotherapists assigned to a client. It helps in tracking who is responsible for treatment. It also enables better communication.",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
