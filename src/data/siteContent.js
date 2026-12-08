export const processSteps = [
  { number: '01', title: 'Traffic Monitoring', description: 'Traffic camera feeds provide visual information about road conditions and traffic movement.' },
  { number: '02', title: 'Vehicle Detection', description: 'The detection component can process camera feeds to identify and analyze vehicles when enabled.' },
  { number: '03', title: 'Traffic Analysis', description: 'Traffic demand information can be used to understand road-level traffic conditions.' },
  { number: '04', title: 'Signal Timing Simulation', description: 'Different signal timing scenarios can be evaluated and compared to understand their potential impact.' },
  { number: '05', title: 'Operational Management', description: 'Authorized users can manage junction configurations, signal plans, and operational information through the centralized portal.' },
]

export const modules = [
  { number: '01', title: 'Dashboard', description: 'See a map-led overview of junctions, operational status, network health, and reporting.' },
  { number: '02', title: 'Junction Management', description: 'Maintain road approaches, map coordinates, assigned plans, countdown settings, and priority paths.' },
  { number: '03', title: 'Junction View', description: 'Move between a junction’s overview, map, cameras, plan, feedback, road details, and raw information.' },
  { number: '04', title: 'Camera Monitoring', description: 'View connected camera streams and the camera information associated with each road approach.' },
  { number: '05', title: 'Signal Plans & Stage Timings', description: 'Configure fixed-time, vehicle-actuated, adaptive, and other signal modes, stage timings, and calendar schedules.' },
  { number: '06', title: 'Traffic Simulation', description: 'Compare timing scenarios, review traffic demand and suggested splits, then submit a proposal for review.' },
  { number: '07', title: 'Police Remote', description: 'Give assigned operators a dedicated junction view with controlled remote commands and timed operation.' },
  { number: '08', title: 'Activity Log', description: 'Review operator commands and configuration changes, including before-and-after details, filters, and exports.' },
  { number: '09', title: 'Users & Roles', description: 'Manage authorized users and role-based access for administrators, engineers, operators, and viewers.' },
  { number: '10', title: 'Profile & Settings', description: 'Manage user profile information and system preferences.' },
]
export const capabilities = [
  { number: '01', title: 'Smart Traffic Dashboard', description: 'Centralized overview of traffic operations, junction information, and monitoring activities.', tag: 'Operations overview' },
  { number: '02', title: 'Camera Monitoring', description: 'Monitor connected traffic camera feeds and view road-level camera information.', tag: 'Camera feeds' },
  { number: '03', title: 'Junction Management', description: 'Manage junction details, map coordinates, road counts, and assigned signal plans.', tag: 'Junction details' },
  { number: '04', title: 'Signal Plan Management', description: 'Configure signal plans, stages, and traffic signal timings.', tag: 'Signal configuration' },
  { number: '05', title: 'Traffic Simulation', description: 'Compare baseline and candidate signal timings and evaluate traffic demand scenarios.', tag: 'Scenario evaluation' },
  { number: '06', title: 'Police Remote', description: 'Provides an operator-facing interface for assigned junctions and remote-control status.', tag: 'Operator interface' },
]

export const advantages = [
  { number: '01', title: 'Centralized Management', description: 'Manage multiple traffic junctions through one platform.' },
  { number: '02', title: 'Data-Driven Decisions', description: 'Use traffic information and simulation results to support signal planning.' },
  { number: '03', title: 'Better Visibility', description: 'Access camera feeds and junction-level information.' },
  { number: '04', title: 'Flexible Configuration', description: 'Manage road details, signal plans, and stage timings.' },
  { number: '05', title: 'Performance Analysis', description: 'Compare different traffic simulation scenarios.' },
  { number: '06', title: 'Operational Transparency', description: 'Review recorded configuration changes and activities.' },
  { number: '07', title: 'Role-Based Access', description: 'Provide different levels of access to authorized users.' },
]
export const faqs = [
  { question: 'What does the Smart Traffic Dashboard show?', answer: 'It provides a centralized overview of traffic operations, junction information, and monitoring activities.' },
  { question: 'What can I see in Camera Monitoring?', answer: 'Operators can monitor connected traffic camera feeds and view road-level camera information.' },
  { question: 'What junction details can be managed?', answer: 'Teams can maintain road approaches, map coordinates, assigned signal plans, countdown settings, detection controls, and priority paths.' },
  { question: 'Which signal plan options are available?', answer: 'Plans can include fixed-time, vehicle-actuated, adaptive, and other controller modes, with stage timings and calendar schedules.' },
  { question: 'How does a simulation proposal reach operations?', answer: 'Teams compare a candidate scenario with the baseline, submit a proposal for another authorized user to review, and activate it through the operational workflow.' },
  { question: 'What can Police Remote operators do?', answer: 'Assigned operators can view their junctions and use the remote commands available to their role, with timed operation and command records.' },
  { question: 'Can teams see changes made in the system?', answer: 'The Activity Log records operator commands and configuration changes, with before-and-after details, filters, and spreadsheet export.' },
  { question: 'How is access managed?', answer: 'Administrators manage authorized users and roles, with page and action access based on assigned permissions.' },
]

export const siteConfig = {
  brand: 'ATCS',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || '',
}


