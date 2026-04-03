import { FlowNode } from '../models/flowchart.model';

export const FLOWCHART_DATA: FlowNode[] = [
  {
    id: "website",
    name: "WEBSITE FLOW (WEB)",
    description: "Main entry points of the website for users",
    expanded: true,
    children: [
      { id: "p1-home", name: "Home", description: "Landing page of the website" },
      { id: "p1-physios", name: "For Physios", description: "Information for physiotherapists" },
      { id: "p1-patient", name: "For Patient", description: "Information for patients" },
      { id: "p1-assessment", name: "Assessment", description: "Initial evaluation section" },
      { id: "p1-games", name: "Games", description: "Exercise-based games section" },
      { id: "p1-assoc", name: "Associate Physios", description: "List or info of associated physios" },
      {
        id: "p1-signin",
        name: "Sign-In",
        description: "Entry point for existing/new users",
        children: [
          { id: "p1-signup", name: "Sign-UP", description: "Create a new account" },
          {
            id: "p1-login",
            name: "Login",
            description: "Access existing account",
            children: [
              {
                id: "p2-dashboard",
                name: "Client Dashboard",
                description: "Main user dashboard after login",
                children: [
                  {
                    id: "p2-profile",
                    name: "Profile",
                    description: "User personal information section",
                    children: [
                      { id: "p2-prof-details", name: "Client Details / Update Details", description: "View or edit profile info" }
                    ]
                  },
                  {
                    id: "p2-cases",
                    name: "Cases",
                    description: "All medical cases of the user",
                    children: [
                      {
                        id: "p2-cases-list",
                        name: "Case List",
                        description: "List of all cases",
                        children: [
                          {
                            id: "p2-cases-case",
                            name: "Case",
                            description: "Detailed view of a selected case",
                            children: [
                              {
                                id: "p3-diag",
                                name: "Diagnosis",
                                description: "Medical condition details",
                                children: [
                                  { id: "p3-diag-notes", name: "Clinical Notes", description: "Doctor’s observations and notes" }
                                ]
                              },
                              {
                                id: "p3-goals",
                                name: "Goals",
                                description: "Treatment goals for recovery",
                                children: [
                                  { id: "p3-goals-long", name: "Long Term", description: "Long-term recovery goals" },
                                  { id: "p3-goals-short", name: "Short Term", description: "Short-term targets" }
                                ]
                              },
                              {
                                id: "p3-exprog",
                                name: "Exercise Programs",
                                description: "Assigned exercise routines",
                                children: [
                                  { id: "p3-exprog-assign", name: "Assign Games", description: "Assign games to user" },
                                  { id: "p3-exprog-list", name: "Assigned Exercises", description: "List of assigned exercises" }
                                ]
                              },
                              {
                                id: "p3-exgames",
                                name: "Exercise Games",
                                description: "Interactive exercise activities"
                              },
                              {
                                id: "p3-elec",
                                name: "Electro Therapy",
                                description: "Therapy using equipment",
                                children: [
                                  { id: "p3-elec-presc", name: "Prescribed Electrotherapy", description: "Recommended electro therapy" }
                                ]
                              },
                              {
                                id: "p3-notes",
                                name: "Case Notes",
                                description: "Notes related to the case",
                                children: [
                                  { id: "p3-notes-quick", name: "Quick Note for Case", description: "Short notes or updates" }
                                ]
                              },
                              {
                                id: "p3-prog",
                                name: "Progress Tracker",
                                description: "Track recovery progress",
                                children: [
                                  { id: "p3-prog-client", name: "Client's Progress", description: "User improvement over time" }
                                ]
                              },
                              {
                                id: "p3-payments",
                                name: "Payments",
                                description: "Payment details for treatment",
                                children: [
                                  { id: "p3-pay-case", name: "Client's Payment for Each Case", description: "Payment history per case" }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    id: "p2-prof-physios",
                    name: "Assigned physios",
                    description: "List of physiotherapists assigned to the user"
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
