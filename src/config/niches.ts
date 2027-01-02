import { certifications, skillGroups, timeline } from './site';

export const nicheTrackIds = [
  'software-engineering',
  'cybersecurity',
  'virtual-assistance',
] as const;

export type NicheTrack = (typeof nicheTrackIds)[number];

export const nicheTracks = {
  'software-engineering': {
    title: 'Software Engineering',
    description:
      'I build frontend-focused full-stack web experiences, from user-facing features and APIs to practical delivery.',
    ctaLabel: 'Discuss a software engineering opportunity',
    focusAreas: [
      'Frontend-focused product engineering',
      'API integration and backend development',
      'Database design and practical delivery',
    ],
    skillGroups: [skillGroups[0]],
    experience: [timeline[1]],
    credentials: [],
  },
  cybersecurity: {
    title: 'Cybersecurity',
    description:
      'I apply security engineering, digital forensics, and applied AI in academic and project work.',
    ctaLabel: 'Discuss a cybersecurity opportunity',
    focusAreas: [
      'Security engineering and threat modelling',
      'Digital forensics and incident response',
      'Applied phishing detection and secure application workflows',
    ],
    skillGroups: [skillGroups[1]],
    experience: [timeline[2], timeline[4]],
    credentials: [certifications[1], certifications[2], certifications[3]],
  },
  'virtual-assistance': {
    title: 'Virtual Assistance',
    description:
      'I bring completed technical virtual assistant training together with hands-on ICT helpdesk and systems support.',
    ctaLabel: 'Discuss a technical VA or ICT opportunity',
    focusAreas: [
      'Helpdesk and end-user technical support',
      'Device, network, and peripheral troubleshooting',
      'Data backup, recovery, and IT asset inventory',
      'Executive technical virtual assistant training',
    ],
    skillGroups: [skillGroups[2]],
    experience: [timeline[0], timeline[3]],
    credentials: [certifications[0]],
  },
} as const;

// TODO: Add confirmed VA sample-work details if available; no VA project is documented in the repository.
