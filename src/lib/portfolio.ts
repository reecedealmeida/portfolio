/** The address search engines and link previews should use. */
export const site = 'https://www.reecedealmeida.com';
export const title = 'Reece DeAlmeida | Computer Engineering Student at the University of Houston';
export const summary = 'Reece DeAlmeida is a Computer Engineering student at the University of Houston who builds flight computers, rockets and research hardware. Open to internships in embedded systems, avionics and automation.';
export const resume = '/Reece_DeAlmeida_Resume.pdf';
export const profile = 'https://github.com/reecedealmeida';
export const openSource = 'https://github.com/ShookEagle';
export const linkedin = 'https://www.linkedin.com/in/reece-dealmeida-5b3359325';

export const sections = ['Home', 'About', 'Experience', 'Projects', 'Contact'] as const;
export type Section = (typeof sections)[number];

export const skills = [
  { name: 'Programming', tools: 'C, Python, MicroPython, C++, Rust, Go, TypeScript, C#' },
  { name: 'Hardware', tools: 'Raspberry Pi, ESP32, I²C, UART, GPIO, KiCad, surface-mount soldering' },
  { name: 'Engineering tools', tools: 'Fusion 360, AutoCAD, OpenRocket, Ansys, MATLAB' },
  { name: 'Servers', tools: 'Linux, Docker, GitLab CI/CD, Cloudflare, Git' }
];

export const experience = [
  {
    role: 'Ground station team member',
    place: 'Mississippi State University · CubeSat',
    period: 'Fall 2026',
    note: 'I helped program and solder components for a CubeSat and its ground receiver. During wildfire detection tests, I piloted a drone and operated two cameras. The same group built a chamber that simulates the atmosphere of Titan.'
  },
  {
    role: 'Avionics and simulation lead',
    place: 'Friendswood High School Rocketry Team · SystemsGo',
    period: '2024 – 2026',
    note: 'I led avionics for two rockets. For the first, I built the Raspberry Pi flight computer that recorded its flight. For the second, I managed a four-person team and ran the simulations for a rocket that reached Mach 1.03. I also mentored younger teams on avionics, debugging and launch prep.'
  },
  {
    role: 'Head technician',
    place: 'Friendswood High School Theatre',
    period: '2023 – 2026',
    note: 'I led technical crews on 12 shows. For Les Misérables, I designed the lighting rig, programmed about 450 cues and trained my successor. I accepted the 2026 Tommy Tune Award for Outstanding Technical Achievement on behalf of our production.'
  },
  {
    role: 'Summer intern',
    place: 'Alphalete Athletics',
    period: 'Jun – Aug 2025',
    note: 'I helped the IT team deploy 20 desktops across three divisions and checked product records as we moved them into a central system.'
  },
  {
    role: 'Division Leader of Tech',
    place: 'Online gaming community · Volunteer',
    period: 'Mar 2026 – Present',
    note: 'I lead about 15 people who build software and run Linux game servers. I brought 21 plugins into one shared workspace, automated releases and helped move our servers from C# to TypeScript.'
  }
];

export const education = [
  { period: 'Present', degree: 'Computer Engineering', school: 'University of Houston', groups: 'Member of AIAA, on its rocketry team, and IEEE' },
  { period: 'Fall 2026', degree: 'Aerospace Engineering', school: 'Mississippi State University' },
  { period: 'Class of 2026', degree: 'STEM endorsement, top 10% of class', school: 'Friendswood High School' }
];

export interface Project {
  id: 'flight' | 'oberth' | 'deploy' | 'ground' | 'cubesat' | 'chamber' | 'lighting';
  name: string;
  context: string;
  year: string;
  description: string;
  result: string;
  tools: string[];
  /** The 3D model above the text: what it shows, and what its button says when closed and open. */
  render: { alt: string; open: string; close: string };
}

export const projects: Project[] = [
  {
    id: 'flight',
    name: 'Flight computer',
    context: 'SystemsGo Tsiolkovsky Challenge',
    year: '2025',
    description: 'I built a Python flight computer around a Raspberry Pi 5. I tested the barometer, inertial sensor and GPS, then set up the logger to start automatically on boot. I measured a data acquisition rate of 100 Hz.',
    result: 'The airframe cracked midflight and the rocket veered off course, reaching about 2,000 feet. We still recovered the flight data as a CSV file.',
    tools: ['Python', 'Raspberry Pi 5', 'I²C', 'Embedded Linux'],
    render: { alt: 'Raspberry Pi and sensors inside a section of a white rocket', open: 'Open the bay', close: 'Close the bay' }
  },
  {
    id: 'oberth',
    name: 'Supersonic rocket',
    context: 'SystemsGo Oberth Challenge',
    year: '2026',
    description: 'I managed a four-person team and led avionics and simulations. Our goal was to break the sound barrier below 13,000 feet. I modeled the flight and parachute deployment, compared speed predictions and studied aerodynamic heating.',
    result: 'Our simulation predicted Mach 1.066 and 12,125 feet. Live telemetry showed Mach 1.03 and about 12,500 feet. We lost the rocket in a marsh, but our ground receiver captured both measurements.',
    tools: ['OpenRocket', 'RAS Aero II', 'Ansys', 'Telemetry'],
    render: { alt: 'Long deep-red rocket with a dark wound nose cone, a pale tip and black fins', open: 'Light the motor', close: 'Cut the motor' }
  },
  {
    id: 'ground',
    name: 'Wildfire detection',
    context: 'Mississippi State University',
    year: '2026',
    description: 'Our team investigated whether spectral measurements could distinguish burning vegetation from other fires. We flew a Resonon Pika hyperspectral camera on a drone over test burns. It captures one thin line at a time, and the drone’s motion builds those lines into a picture.',
    result: 'During field tests, I piloted a drone and operated two cameras. That gave me a chance to work on the hardware at the bench and then use the imaging equipment in the field.',
    tools: ['Resonon Pika', 'Hyperspectral imaging', 'Drones', 'Flight testing'],
    render: { alt: 'Six-rotor drone carrying a camera over a false-color image of a burn', open: 'Run the scan', close: 'Stop the scan' }
  },
  {
    id: 'cubesat',
    name: '1U CubeSat',
    context: 'Mississippi State University',
    year: '2026',
    description: 'Our team programmed and tested a small satellite that photographs burns in near infrared with ordinary Raspberry Pi cameras. Those cameras block near-infrared light on purpose, so we scraped off the filters.',
    result: 'I joined the ground station team and helped program and solder electronics on both the CubeSat and its receiver.',
    tools: ['Raspberry Pi', 'Near-infrared imaging', 'Soldering', 'Ground systems'],
    render: { alt: 'Cube-shaped satellite with solar panels and two cameras', open: 'Take it apart', close: 'Put it back' }
  },
  {
    id: 'chamber',
    name: 'Titan atmosphere chamber',
    context: 'Mississippi State University',
    year: '2026',
    description: 'Our student team built a 0.75-liter aluminum chamber that stands in for the air on Titan, Saturn’s largest moon. It’s for testing materials and sensors in a water and methane environment.',
    result: 'The project covered sensing, CAD models and prototypes, then pressure tests and leak checks. We built it for Meridian Community College, with a plan to hand it over to their team.',
    tools: ['Fusion 360', 'AutoCAD', 'Sensors', 'Pressure testing'],
    render: { alt: 'Metal pressure chamber with a gauge and viewing ports', open: 'Lift the lid', close: 'Close the lid' }
  },
  {
    id: 'lighting',
    name: 'Stage lighting and sound',
    context: 'Friendswood High School Theatre',
    year: '2023–2026',
    description: 'I programmed lighting and sound for 12 productions and trained crews of up to 35 students. I also designed and ran the lights for the 2024 Texas Thespians all-state closing ceremony.',
    result: 'A live show has no pause button. I learned to find a fault while the cue is running, fix it over the headset and teach someone else to run the board the next day.',
    tools: ['ETC Eos', 'QLab', 'OSC', 'AppleScript'],
    render: { alt: 'Stage light on a stand', open: 'Bring up the light', close: 'Take it down' }
  },
  {
    id: 'deploy',
    name: 'Server infrastructure',
    context: 'Volunteer project',
    year: '2024–2026',
    description: 'I rebuilt the Linux infrastructure behind 30 servers for a volunteer community: GitLab pipelines, databases, control panel and networking. Then I taught 15 developers to use it.',
    result: 'It includes a Go updater that stages changes for review and can roll back a failed install.',
    tools: ['Linux', 'Docker', 'GitLab CI/CD', 'Cloudflare', 'Go'],
    render: { alt: 'Three racks of servers', open: 'Slide the servers out', close: 'Slide them back' }
  }
];
