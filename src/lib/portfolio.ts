export const profile = 'https://github.com/reecedealmeida';

export const sections = ['Home', 'About', 'Experience', 'Projects', 'Contact'] as const;
export type Section = (typeof sections)[number];

export const skills = [
  { name: 'Programming', tools: 'C, Python, C++, Rust, Go, TypeScript, C#' },
  { name: 'Hardware', tools: 'Raspberry Pi, I²C, UART, GPIO, KiCad, soldering' },
  { name: 'Engineering tools', tools: 'Linux, Docker, Git, Fusion 360, OpenRocket, Ansys' }
];

export const experience = [
  {
    role: 'Division Leader of Tech',
    place: 'Online gaming community · Volunteer',
    period: 'Mar 2026 – Present',
    note: 'I lead about 15 people who build software and run Linux game servers. I brought 21 plugins into one shared workspace, automated releases and helped move our servers from C# to TypeScript.'
  },
  {
    role: 'Ground station team member',
    place: 'Mississippi State University · CubeSat',
    period: 'Fall 2026',
    note: 'I helped program and solder components for a CubeSat and its ground receiver. During wildfire detection tests, I piloted a drone and operated two cameras.'
  },
  {
    role: 'Summer intern',
    place: 'Alphalete Athletics',
    period: 'Jun – Aug 2025',
    note: 'I helped the IT team deploy 20 desktops across three divisions and checked product records as we moved them into a central system.'
  },
  {
    role: 'Head technician',
    place: 'Friendswood High School Theatre',
    period: '2023 – 2026',
    note: 'I led technical crews on 12 shows. For Les Misérables, I designed the lighting rig, programmed about 450 cues and trained my successor. I accepted the 2026 Tommy Tune Award for Outstanding Technical Achievement on behalf of our production.'
  }
];

export interface Project {
  id: 'flight' | 'oberth' | 'ground' | 'deploy';
  name: string;
  context: string;
  year: string;
  description: string;
  result: string;
  tools: string[];
}

export const projects: Project[] = [
  {
    id: 'flight',
    name: 'Flight computer',
    context: 'SystemsGo Tsiolkovsky Challenge',
    year: '2025',
    description: 'I built a Python flight computer around a Raspberry Pi 5. I tested the barometer, inertial sensor and GPS, then set up the logger to start automatically on boot. I measured a data acquisition rate of 100 Hz.',
    result: 'The airframe cracked midflight and the rocket veered off course, reaching about 2,000 feet. We still recovered the flight data as a CSV file.',
    tools: ['Python', 'Raspberry Pi 5', 'I²C', 'Embedded Linux']
  },
  {
    id: 'oberth',
    name: 'Supersonic rocket',
    context: 'SystemsGo Oberth Challenge',
    year: '2026',
    description: 'I managed a four-person team and led avionics and simulations. Our goal was to break the sound barrier below 13,000 feet. I modeled the flight and parachute deployment, compared speed predictions and studied aerodynamic heating.',
    result: 'Our simulation predicted Mach 1.066 and 12,125 feet. Live telemetry showed Mach 1.03 and about 12,500 feet. We lost the rocket in a marsh, but our ground receiver captured both measurements.',
    tools: ['OpenRocket', 'RAS Aero II', 'Ansys', 'Telemetry']
  },
  {
    id: 'ground',
    name: 'Wildfire detection',
    context: 'Mississippi State University CubeSat',
    year: '2026',
    description: 'Our team investigated whether spectral measurements could distinguish burning vegetation from other fires. I joined the ground station team and helped program and solder electronics on both the CubeSat and the receiver.',
    result: 'During field tests, I piloted a drone and operated two cameras. That gave me a chance to work on the hardware at the bench and then use the imaging equipment in the field.',
    tools: ['CubeSat', 'Ground systems', 'Spectral imaging', 'Flight testing']
  },
  {
    id: 'deploy',
    name: 'Linux plugin updater',
    context: 'Server automation',
    year: '2026',
    description: 'Updating a server plugin can overwrite a local setting or leave a partial installation. I built a Go tool that stages updates for review, installs approved versions at restart and keeps two previous snapshots for recovery.',
    result: 'I tested failed builds, canceled updates and rollback with local configuration changes. The updater now runs on the Linux game servers my team maintains.',
    tools: ['Go', 'Linux', 'SourcePawn', 'Release automation']
  }
];
