/*
 * ====================================================================================
 * CONTENT DATABASE
 * ====================================================================================
 *
 * All site copy, project data, research papers, achievements, and Thought Lab
 * content live here rather than inside components. Assets referenced below are
 * served from the `public/` folder and must be prefixed with
 * `import.meta.env.BASE_URL` (the Vite base path, currently '/') so
 * links resolve correctly both in dev and on GitHub Pages.
 *
 * A `Project` entry's media lives in `gallery: string[]` (images and/or video
 * file paths / YouTube URLs, first item doubles as the card thumbnail) — see
 * the `Project` interface in types.ts for the exact shape.
 *
 * Changes here only go live after running `npm run deploy`.
 */

import type { OpeningClip, SelectedWork, Project, SkillCategory, ProcessStep, ResearchPaper, Achievement, ThoughtLabData } from './types';
import { IS_INDUSTRY } from './audience';

// =========================================
// 👤 PERSONAL LINKS & CONTACT
// =========================================
export const SOCIAL_LINKS = {
  email: 'kaveeshadhananjaya2002@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kaveesha-dhananjaya-270531239/',
  github: 'https://github.com/KD-27',
  resume: `${import.meta.env.BASE_URL}resume.pdf`
};

const PHD_HERO = {
  name: "Kaveesha Dhananjaya",
  role: "Senior Robotics Engineer",
  affiliation: "Hype Insight Global",
  tagline: "I design, build and control robots, from mechanism to autonomy.",
  /** Who I am: the first paragraph on the page, so keep it to a few lines */
  about: "My background is mechatronics. I've built a walking quadruped, a rover that maps and navigates by itself, and a path planner released as a ROS 2 Nav2 plugin. At Hype Insight Global I work on embodied AI for ground robots and drones.",
  /** Where I'm heading: research interests on the PhD site, working skills on the job site */
  focus: "I want to work on model predictive control and motion planning for robots that move through, and physically interact with, unstructured environments, with perception and state estimation in the loop.",
  /** The ask, shown at the end of the intro and in the contact footer */
  seeking: "Seeking a fully funded PhD in robotics, starting any time.",
  /** Line under the big `seeking` heading in the contact footer */
  contactNote: 'Also open to research collaborations in robotics, automation and embedded systems.'
};

// The job-application build (kd27.dev/robotics/) swaps in this copy; everything else is shared
const INDUSTRY_HERO: Partial<typeof PHD_HERO> = {
  tagline: "I build robots that map, plan and move, from mechanism to autonomy.",
  focus: "I work with ROS 2 and Nav2, LiDAR SLAM, motion planning, kinematics and control, in C++ and Python, down to micro-ROS and embedded firmware.",
  seeking: "Open to robotics and autonomy engineering roles.",
  contactNote: "I'm happy to talk about full-time robotics roles, from hardware bring-up to autonomy software."
};

export const HERO_DATA = IS_INDUSTRY ? { ...PHD_HERO, ...INDUSTRY_HERO } : PHD_HERO;

export const PHOTO = `${import.meta.env.BASE_URL}my_pic.webp`;

const FUSIONGRASP_PDF = 'https://ssl.linklings.net/conferences/acra/acra2026_proceedings/views/includes/files/pap154s2.pdf';

// The silent loops on the first screen, side by side in one row (phones swipe). Files: public/home/<file>.mp4, with <file>.webp as its still
// (720 x 450). Each one opens its write-up, so the Thought Lab section below doesn't repeat them.
// Real robots come before simulated ones.
export const OPENING_CLIPS: OpeningClip[] = [
  { route: { page: 'project', id: 'elissa' }, file: 'elissa', caption: 'Elissa, a quadruped I led: my kinematics and circuit boards' },
  { route: { page: 'project', id: 'mars-rover' }, file: 'rover', caption: 'Rover mapping a lab with LiDAR' },
  { route: { page: 'thought-lab-article', id: 'diy-drone' }, file: 'drone', caption: 'DIY Drone exploring, in simulation' },
  { route: { page: 'thought-lab-article', id: 'table-tennis-bots' }, file: 'tennis', caption: 'Table tennis bots under attack, in simulation' },
  { route: { page: 'thought-lab-article', id: 'daredevil-bot' }, file: 'daredevil', caption: 'Daredevil Bot doing its own stunt show, in simulation' },
];

/*
 * The four pieces of work featured in the home page's Thought Lab section. `status` says plainly
 * what state each one is in (Built / Released / Simulated). `clip` plays a silent loop from
 * public/home instead of a still. Don't feature what OPENING_CLIPS already shows.
 */
export const SELECTED_WORK: SelectedWork[] = [
  {
    route: { page: 'thought-lab-article', id: 'lazy-coulomb-planner' },
    title: 'Lazy Coulomb Planner',
    status: 'Released',
    year: '2026',
    description: 'Corrects a straight path only where it hits an obstacle.',
    part: 'ROS 2 Nav2 plugin in C++.',
    image: `${import.meta.env.BASE_URL}home/lcp.svg`,
  },
  {
    route: { page: 'thought-lab-article', id: 'smart-relief-robot' },
    title: 'Smart Relief Robot',
    status: 'Built',
    year: '2026',
    description: 'Picks up a cube and follows 12.8 m of broken line, with nobody driving.',
    part: 'My own design and firmware.',
    image: `${import.meta.env.BASE_URL}home/relief.webp`,
    clip: 'relief',
  },
  {
    route: { page: 'project', id: 'rick-and-roll' },
    title: 'Rick and Roll',
    status: 'Built',
    description: 'Sweeps blocks off a table with a spinning hammer.',
    part: 'First place, KDU Sweep the Table.',
    image: `${import.meta.env.BASE_URL}home/rick.webp`,
    clip: 'rick',
  },
  {
    route: { page: 'thought-lab-article', id: 'gait-imu-monitor' },
    title: 'Seven-IMU Gait Monitor',
    status: 'Built',
    year: '2026',
    description: 'Learns how I normally walk, then flags what changed and when.',
    part: 'Spotted a stiff knee in testing.',
    image: `${import.meta.env.BASE_URL}thought_lab/gait_imu/kit.webp`,
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    featured: true,
    title: 'Best Academic Performance | Mechatronics Engineering',
    image: `${import.meta.env.BASE_URL}achievements/academic_p.webp`,
  },
  {
    id: 'a2',
    title: 'Publication at KDU IRC 2024',
    image: `${import.meta.env.BASE_URL}achievements/KDUIRC24.webp`,
  },
  {
    id: 'a3',
    featured: true,
    title: 'Genesis 23 | Research In Charge',
    image: `${import.meta.env.BASE_URL}achievements/Genisis23.webp`,
    description: "Ran the research side of ERIC KDU's national competition, open to students from universities across the country.",
  },
  {
    id: 'a4',
    title: 'Genesis 22',
    image: `${import.meta.env.BASE_URL}achievements/Genisis22.webp`,
    description: 'Part of the ERIC KDU team that organised the competition.',
  },
  {
    id: 'a5',
    title: 'MATRIX 23',
    image: `${import.meta.env.BASE_URL}achievements/Mathrix23.webp`,
    description: 'Maths quiz competition run by the Mathematical Society, Faculty of Engineering, KDU. Our first year competing.',
  },
  {
    id: 'a6',
    featured: true,
    title: 'MATRIX 24 | Champions',
    image: `${import.meta.env.BASE_URL}achievements/Mathrix24.webp`,
    description: 'Came back the following year and won.',
  },
  {
    id: 'a7',
    featured: true,
    title: 'Ignite Exhibition',
    image: `${import.meta.env.BASE_URL}achievements/Ignite Exhibition.webp`,
    description: 'Exhibited the quadruped inspection robot in the final-year project category, Feb 2025.',
  },
  {
    id: 'a8',
    featured: true,
    title: 'Mechatronic System Design Competition | Champions',
    image: `${import.meta.env.BASE_URL}achievements/box_p_robot.webp`,
  },
  {
    id: 'a9',
    featured: true,
    title: 'ERIC | Research In Charge',
    image: `${import.meta.env.BASE_URL}achievements/ERIC Research In Charge.webp`,
  }
];

// Figures and clips taken from each project's final presentation
const DECK = (id: string, file: string) => `${import.meta.env.BASE_URL}projects/${id}/deck/${file}`;

export const PROJECTS: Project[] = [
  {
    id: '1',
    slug: 'elissa',
    category: 'hardware',
    title: 'Elissa 1.0: Quadruped Inspection Robot',
    description: 'A quadruped robot with five-bar parallel leg mechanism for inspection in human-inaccessible and hazardous environments.',
    longDescription: `Elissa 1.0 addresses the challenge of inspecting environments too dangerous or confined for humans—industrial facilities, tunnels, disaster zones, and hazardous infrastructure. Traditional inspection methods risk human safety or rely on wheeled robots that struggle with obstacles and uneven surfaces.
    This quadruped platform offers a practical, cost-effective alternative to complex systems like BigDog or ANYmal. It prioritizes stable, deliberate movement over speed, making it ideal for careful inspection tasks where reliability matters more than agility. The robot can carry sensor payloads while maintaining consistent locomotion, enabling remote visual inspection, environmental monitoring, and structural assessment in areas humans cannot safely access.
    Designed for real-world deployment, the system features extended wireless range for operation in large facilities and a modular architecture that allows easy integration of additional sensors and tools for specific inspection requirements.`,
    tags: ['ROS2', 'ESP32', 'MATLAB', 'Simscape', 'MicroROS', 'Quadruped', 'Parallel Mechanism'],
    gallery: [
      `${import.meta.env.BASE_URL}projects/ID1/Elissa.webp`,
      `${import.meta.env.BASE_URL}projects/ID1/robot motion.mp4`,
      `${import.meta.env.BASE_URL}projects/ID1/quad model.mp4`,
      `${import.meta.env.BASE_URL}projects/ID1/Walking.mp4`,
      `${import.meta.env.BASE_URL}projects/ID1/Architecture.webp`,
      `${import.meta.env.BASE_URL}projects/ID1/TkinterGUI.mp4`,
      `${import.meta.env.BASE_URL}projects/ID1/balancing POV1.mp4`,
      `${import.meta.env.BASE_URL}projects/ID1/balancing POV2.mp4`,
      `${import.meta.env.BASE_URL}projects/ID1/Simulink.webp`
    ],
    details: [
      'Five-bar parallel leg mechanism with curved links',
      'Variable Circle Method for real-time inverse kinematics',
      'Distributed ROS2 + MicroROS architecture (Raspberry Pi + ESP32)',
      'ESP-NOW wireless link: 100–120 m in open space, 20–30 m in network-congested areas',
      'Trajectory optimization using weighted stability metric',
      'Active body leveling using MPU6050 IMU with complementary filtering',
      '20 cm/s locomotion speed, 30°/s rotation',
      'Custom Tkinter GUI for trajectory design and deployment'
    ],
    role: 'Final-year project with two teammates. I led it, developed the kinematic model and inverse kinematics, simulated the robot in Simscape, built the control system and the ROS 2 / ESP-NOW communication architecture, and designed both PCBs. Fabrication, assembly, budgeting and testing were shared across the team.',
    sections: [
      { type: 'heading', content: 'Choosing the leg' },
      { type: 'text', content: 'We started by reviewing more than 25 papers and 25 patents on leg mechanisms, inverse kinematics, gait cycles and force distribution. Serial legs, where each motor carries the next one, kept running into load limits. A five-bar parallel leg puts both motors at the hip and shares the load between two chains, so it can carry more. What the literature had not done was optimise the five-bar itself, and that became the starting point.' },
      { type: 'text', content: 'With the two motor shafts 40 mm apart, link lengths were swept against the reachable workspace. A 2:3 ratio, 60 mm upper links and 90 mm lower links, gave the largest workspace.' },
      { type: 'image', src: DECK('ID1', 'leg_workspace.webp'), caption: 'Reachable foot workspace (blue) with 60 mm and 90 mm links and the active joints 40 mm apart.', narrow: true },
      { type: 'text', content: 'A five-bar can be assembled in more than one working mode. We chose the "+ +" mode over "− +" for two reasons: its foot path is closer to the gait of a real quadruped, and it stays clear of the major singularity that sits inside the "− +" workspace, where the leg loses control of the foot.' },
      {
        type: 'gallery',
        contain: true,
        images: [
          { src: DECK('ID1', 'working_modes.webp'), caption: 'Workspace of the two working modes' },
          { src: DECK('ID1', 'singularity.webp'), caption: 'The major singularity of the − + mode' }
        ]
      },
      { type: 'text', content: 'The links are curved rather than straight. Curved links wrap around the opposite joint instead of running into it, so the leg folds further at full retraction and reaches further at full extension, forwards and backwards.' },
      { type: 'image', src: DECK('ID1', 'straight_vs_curved.webp'), caption: 'The same three poses with straight and with curved links.' },
      { type: 'image', src: DECK('ID1', 'final_leg.webp'), caption: 'The final leg: two servos at the hip drive the curved five-bar linkage.', narrow: true },

      { type: 'heading', content: 'Checking the parts with FEA' },
      { type: 'text', content: 'The robot weighs 2.6 kg. The leg was analysed in the three extreme poses of its real configuration space, with a 15 N load in each and the acrylic motor bracket as the fixed support. The mesh size came from a convergence study: maximum stress and displacement were compared for element sizes from 1 to 6 mm, and 2 mm was used.' },
      {
        type: 'gallery',
        contain: true,
        images: [
          { src: DECK('ID1', 'fea_configs.webp'), caption: 'The three extreme poses' },
          { src: DECK('ID1', 'mesh_convergence.webp'), caption: 'Maximum stress and displacement against element size' },
          { src: DECK('ID1', 'fea_mesh.webp'), caption: 'The 2 mm mesh' },
          { src: DECK('ID1', 'fea_fos.webp'), caption: 'Factor of safety in each pose' }
        ]
      },
      { type: 'text', content: 'The minimum factors of safety were 2.63, 1.19 and 1.07 in the three poses. All three stay above 1, but the last two leave little margin, which matters if the robot is ever asked to carry a heavier payload.' },

      { type: 'heading', content: 'Inverse kinematics: the variable circle method' },
      { type: 'text', content: 'Each motor sits at the centre of a fixed circle whose radius is the upper link, 60 mm. The foot target is the centre of a third, variable circle whose radius is the lower link, 90 mm. Where the variable circle crosses each fixed circle are the two knee points, A and B, and each motor angle follows from its knee with one arctangent. That is a square root and a few trigonometric functions per leg, which is why it runs in real time on the embedded controller.' },
      { type: 'video', src: DECK('ID1', 'ik_variable_circle.mp4'), caption: 'The method in GeoGebra: as the foot target moves, the variable circle (red) moves with it, and its crossings with the two fixed circles give the knee points.' },
      { type: 'image', src: DECK('ID1', 'ik_circles.webp'), caption: 'Finding a knee point from the intersection of two circles.', narrow: true },
      { type: 'equation', content: 'α = tan⁻¹((x_A − x_C) / y_C)\nβ = tan⁻¹((x_B − x_D) / y_D)' },

      { type: 'heading', content: 'Simulation in Simscape' },
      { type: 'text', content: 'Before anything was cut, a single leg and then the whole robot were modelled in MATLAB Simscape Multibody. The trajectory generator and the inverse kinematics feed the mechanical model, so a gait could be tried in simulation with the same maths the robot would run.' },
      { type: 'image', src: DECK('ID1', 'simscape_leg.webp'), caption: 'Single-leg Simscape model.' },
      { type: 'text', content: 'The first test path was a semicircle on a straight base: the foot pushes back along the ground, then lifts and swings forward through the half circle.' },
      { type: 'image', src: DECK('ID1', 'semicircle_trajectory.webp'), caption: 'The semicircular foot trajectory.' },
      { type: 'video', src: DECK('ID1', 'leg_trajectory_sim.mp4'), caption: 'The simulated leg following that trajectory.' },
      { type: 'text', content: 'The full-body model compared different phase delays between the legs, and a delay of three quarters of the gait cycle gave the steadiest walk. Tracking the centre of gravity also showed that big steps make the body sway, while small steps keep it steady. That is one reason the robot walks with short, deliberate steps.' },
      { type: 'video', src: DECK('ID1', 'cog_fluctuation.mp4'), caption: 'Centre-of-gravity fluctuation in the full-body simulation.' },

      { type: 'heading', content: 'Staying level on a slope' },
      { type: 'text', content: 'The MPU6050 gives the body pitch and roll. From those, the height offset each foot needs to keep the body level is worked out from the body length and width, and added to or subtracted from the nominal foot height y0.' },
      { type: 'equation', content: 'a = tan(Δpitch) · length / 2\nb = tan(Δroll) · width / 2' },
      { type: 'equation', content: 'y11 = y0 + a + b    y12 = y0 + a − b\ny21 = y0 − a + b    y22 = y0 − a − b' },
      {
        type: 'gallery',
        contain: true,
        caption: 'A Python check of the model: the body plane (green) stays level while the ground plane (yellow) tilts.',
        images: [
          { src: DECK('ID1', 'incline_1.webp') },
          { src: DECK('ID1', 'incline_2.webp') },
          { src: DECK('ID1', 'incline_3.webp') },
          { src: DECK('ID1', 'incline_4.webp') }
        ]
      },

      { type: 'heading', content: 'Electronics and communication' },
      { type: 'text', content: 'A Raspberry Pi 4 on the robot runs ROS 2 and reads the camera and the MPU6050. An ESP32 running micro-ROS drives the eight servos through a PCA9685 PWM board and runs a Nextion display. The handheld remote has its own ESP32, joystick and Nextion display, and talks to the robot over ESP-NOW. Whether the command comes from the joystick or from the direction and balancing logic, it goes through the same chain.' },
      {
        type: 'flow',
        steps: [
          { title: 'Input', detail: 'Joystick data, or direction and balancing commands', icon: 'Compass', phase: 'IN' },
          { title: 'Control system', detail: 'Decides the gait and body pose', icon: 'Cpu', phase: 'PLAN' },
          { title: 'Trajectory generation', detail: 'Foot path for each leg', icon: 'Footprints', phase: 'PLAN' },
          { title: 'Inverse kinematics', detail: 'Variable circle method, two motor angles per leg', icon: 'Calculator', phase: 'PLAN' },
          { title: 'PWM generation', detail: 'PCA9685 driving the eight servos', icon: 'Activity', phase: 'OUT' }
        ],
        caption: 'The control chain from command to motor.'
      },
      { type: 'text', content: 'The first remote link used an nRF24L01 radio. Its 32-byte payload holds only four float64 values, not enough for a full command. Switching to ESP-NOW between two ESP32s raised the payload to 250 bytes, about 30 float64 values per message, with no extra hardware. In testing the link reached 100–120 m in open space and 20–30 m in areas crowded by other networks.' },
      { type: 'text', content: 'I designed the robot motherboard and the remote board in KiCad. Both circuits were built on dot board first to prove them.' },
      {
        type: 'gallery',
        contain: true,
        images: [
          { src: DECK('ID1', 'motherboard_schematic.webp'), caption: 'Motherboard schematic' },
          { src: DECK('ID1', 'motherboard_pcb.webp'), caption: 'Motherboard PCB' },
          { src: DECK('ID1', 'motherboard_built.webp'), caption: 'Motherboard on dot board' },
          { src: DECK('ID1', 'joystick_schematic.webp'), caption: 'Remote schematic' },
          { src: DECK('ID1', 'joystick_pcb.webp'), caption: 'Remote PCB' },
          { src: DECK('ID1', 'joystick_built.webp'), caption: 'Remote on dot board' }
        ]
      },
      { type: 'text', content: 'The servos are the biggest load: about 2.5 A each at stall, or 20 A for all eight. Running for at least 15 minutes needs 5,000 mAh, so the robot carries a 6,200 mAh LiPo.' },

      { type: 'heading', content: 'Fabrication' },
      { type: 'text', content: 'The shafts were machined to a custom profile, the body shell and the remote housing were 3D printed, and the leg links were laser-cut from acrylic. The whole build cost about LKR 175,000.' },
      { type: 'image', src: DECK('ID1', 'final_render.webp'), caption: 'The final design in SolidWorks.' },
      {
        type: 'gallery',
        contain: true,
        images: [
          { src: DECK('ID1', 'machined_shaft.webp'), caption: 'Custom machined shaft' },
          { src: DECK('ID1', 'printed_body.webp'), caption: '3D-printed body shell' },
          { src: DECK('ID1', 'printed_controller.webp'), caption: '3D-printed remote housing' },
          { src: DECK('ID1', 'acrylic_link_1.webp'), caption: 'Laser-cut acrylic leg link' }
        ]
      },

      { type: 'heading', content: 'Problems and fixes' },
      { type: 'text', content: 'Early on, the robot tended to tip forwards. Lowering the centre of mass or widening the support base would both help; we moved the front and rear legs further apart to widen the base.' },
      { type: 'text', content: 'The legs also vibrated as they moved. Three things contributed: backlash in the servos, play where the acrylic met the servo horn, and the bearings carrying on turning. We also considered more mass at the foot and a lower sample rate, but springs across the linkage damped it.' },
      { type: 'video', src: DECK('ID1', 'leg_vibration.mp4'), vertical: true, caption: 'The leg moving without springs.' },
      { type: 'video', src: DECK('ID1', 'leg_damped.mp4'), vertical: true, caption: 'With springs added, the vibration is damped.' },

      { type: 'heading', content: 'Choosing the foot trajectory' },
      { type: 'text', content: 'I wrote a Tkinter GUI for drawing foot paths point by point, by clicking or typing coordinates, and publishing them to the robot over ROS 2. Paths can be saved and loaded, so ten trajectories were drawn and each one was tested on the robot.' },
      { type: 'image', src: DECK('ID1', 'gui_annotated.webp'), caption: 'The trajectory generator: (1) touch pad, (2) mouse locator, (3) start, stop and refresh, (4) manual entry, (5) selected points, (6) save and load.' },
      { type: 'image', src: DECK('ID1', 'trajectories.webp'), caption: 'The ten foot trajectories that were tested.' },
      { type: 'text', content: 'Stability was scored from the IMU. Roll and pitch come from a complementary filter that blends the gyroscope and the accelerometer, and yaw integrates the gyroscope. Each sample combines the angle changes and accelerations into one weighted value S, and a run is scored by the average of S over time. A lower score means a steadier body.' },
      { type: 'equation', content: 'θ = α·θ_gyro + (1 − α)·θ_accel\nφ = α·φ_gyro + (1 − α)·φ_accel\nψ = ψ_prev + gyro_z·Δt' },
      { type: 'equation', content: 'S = √[ (w_r·Δθ)² + (w_p·Δφ)² + (w_y·Δψ)²\n     + (w_x·a_x)² + (w_y·a_y)² + (w_z·a_z)² ]' },
      { type: 'equation', content: 'Stability score = (1/T) ∫₀ᵀ S dt' },
      { type: 'image', src: DECK('ID1', 'avg_stability.webp'), caption: 'Average stability score of each trajectory over a 30 s run. Lower is steadier.' },
      { type: 'text', content: 'Trajectories 1, 3 and 8 scored best. Trajectory 1 scored 987.9 and is the one used in the demonstrations; with it the robot walks at 20 cm/s and turns at 30°/s.' }
    ]
  },
  {
    id: '2',
    slug: 'mars-rover',
    category: 'hardware',
    title: 'Mars Rover-Inspired Six-Wheeled Robot for Mapping & Navigation',
    description: 'A six-wheeled robot with LiDAR-based SLAM for autonomous mapping and navigation in complex environments.',
    longDescription: `Modern industrial facilities, warehouses, and complex indoor spaces present significant challenges for autonomous robots—dynamic obstacles, changing layouts, and intricate pathways demand systems that can accurately map and navigate without human intervention.

    This Mars Rover-inspired platform addresses these challenges by combining LiDAR sensing with SLAM algorithms to autonomously map unknown environments and navigate optimal paths between points. The six-wheeled design, inspired by NASA's Mars rovers, provides stability and maneuverability across varied surfaces. The robot builds real-time occupancy grid maps and localizes itself without relying on external infrastructure like beacons or pre-programmed routes.

    Designed for practical deployment in industrial inspection, warehouse logistics, and research applications, the system demonstrates that robust autonomous navigation can be achieved with accessible hardware. The rocker-bogie-inspired suspension enables operation on rough terrain under manual control, while autonomous mode handles structured indoor environments.`,
    tags: ['ROS', 'LiDAR', 'SLAM', 'Python', 'Arduino', 'SolidWorks', 'Path Planning'],
    gallery: [
      `${import.meta.env.BASE_URL}projects/ID2/rover_photo.webp`,
      `${import.meta.env.BASE_URL}projects/ID2/rover.webp`,
      `${import.meta.env.BASE_URL}projects/ID2/robot_ assembly.mp4`,
      `${import.meta.env.BASE_URL}projects/ID2/model 6.webp`,
      `${import.meta.env.BASE_URL}projects/ID2/Mapping.webp`,
      `${import.meta.env.BASE_URL}projects/ID2/Navigation.webp`,
      `${import.meta.env.BASE_URL}projects/ID2/mapping Vid.mp4`,
      `${import.meta.env.BASE_URL}projects/ID2/Navigation Vid.mp4`,
    ],
    details: [
      'Six-wheeled rocker-bogie suspension for terrain adaptability',
      'Hector SLAM builds the 2D map from LiDAR scans alone, with no odometry input',
      'A* global path planning with DWA local obstacle avoidance',
      'Extended Kalman Filter fuses IMU and wheel odometry into the smooth pose the planners use between scans',
      'ROS-based distributed architecture with Arduino interface',
      'Goal tolerance of 10 cm in position and 15° in heading'
    ],
    sections: [
      { type: 'heading', content: 'From concept to chassis' },
      { type: 'text', content: 'This was a four-person project supervised by Mr. I. U. E. Naotunna. The aim was a wheeled robot that uses LiDAR and SLAM on ROS to map a space, plan the shortest path between two points and drive it by itself, and that can also be driven by hand over rough ground. The legs went through two designs before the final one, and an early chassis idea was built from plastic pipes.' },
      {
        type: 'gallery',
        contain: true,
        images: [
          { src: DECK('ID2', 'leg_concept_sketch.webp'), caption: 'Concept leg sketch' },
          { src: DECK('ID2', 'leg_design_1.webp'), caption: 'Leg design 1' },
          { src: DECK('ID2', 'leg_design_2.webp'), caption: 'Leg design 2' },
          { src: DECK('ID2', 'chassis_concept.webp'), caption: 'Early chassis idea with plastic pipes' }
        ]
      },
      { type: 'video', src: DECK('ID2', 'leg_design_2.mp4'), caption: 'Leg design 2 assembling in SolidWorks.' },
      { type: 'text', content: 'The final chassis is an aluminium box-bar frame with six legs. Each leg has an encoder gear motor (JGA25-370, 12 V, 130 rpm) to drive its wheel and an MG996R servo, and the corner wheels steer. The electronics sit in a container on top, closed by a cover that was modelled first and then made in acrylic.' },
      {
        type: 'gallery',
        contain: true,
        images: [
          { src: DECK('ID2', 'top_cover_cad.webp'), caption: 'Top cover in CAD' },
          { src: DECK('ID2', 'top_cover_open.webp'), caption: 'Top cover, opened' },
          { src: DECK('ID2', 'top_cover_acrylic.webp'), caption: 'Acrylic top cover' },
          { src: DECK('ID2', 'top_cover_acrylic_open.webp'), caption: 'Acrylic top cover, opened' },
          { src: DECK('ID2', 'wiring_1.webp'), caption: 'Wiring inside the body' },
          { src: DECK('ID2', 'wiring_2.webp'), caption: 'Wiring inside the body' }
        ]
      },

      { type: 'heading', content: 'Power and drivetrain' },
      { type: 'text', content: 'Each leg draws up to 1 A for the motor and 0.9 A for the servo, about 2 A together, so 12 A for all six. Running for at least 30 minutes needs 6,000 mAh, and the rover carries a 6,200 mAh 3S 11.1 V LiPo.' },
      { type: 'text', content: 'The drive needed a 3:5 gear pair (120:200) on a 32 mm centre distance. The two pitch diameters must add up to twice the centre distance and keep the 3:5 ratio, which gives 24 mm and 40 mm, with the module kept between 1 and 2.' },
      { type: 'image', src: DECK('ID2', 'gears.webp'), caption: 'Pitch diameters and centre distance of the gear pair.', narrow: true },
      { type: 'image', src: DECK('ID2', 'circuit.webp'), caption: 'Wiring diagram: two Arduino Megas, three L298N motor drivers, a PCA9685 servo driver, the six motors and the six servos.' },

      { type: 'heading', content: 'Steering kinematics' },
      { type: 'text', content: 'To turn on a circle of radius R at speed V, the body rotates at ω = V/R. With track width b, the wheels on each side travel at ω(R ± b/2), so the middle wheels, which do not steer, simply turn at those speeds. The corner wheels, a distance L ahead of or behind the middle, are also steered so each one points along its own circle around the instantaneous centre of rotation. Front and rear corners on the same side turn at the same speed with opposite steering angles.' },
      {
        type: 'gallery',
        contain: true,
        images: [
          { src: DECK('ID2', 'icr.webp'), caption: 'Turning about the instantaneous centre of rotation (ICR)' },
          { src: DECK('ID2', 'steering.webp'), caption: 'Six-wheel turning geometry' }
        ]
      },
      { type: 'equation', content: 'ω_R = (V + ω·b/2) / r\nω_L = (V − ω·b/2) / r' },
      { type: 'equation', content: 'ω_RF = (1/r)·√[ (Lω)² + (V + ωb/2)² ]\nδ_RF = tan⁻¹( L / (R + b/2) )' },
      { type: 'equation', content: 'ω_LF = (1/r)·√[ (Lω)² + (V − ωb/2)² ]\nδ_LF = tan⁻¹( L / (R − b/2) )' },
      { type: 'equation', content: 'ω_RB = ω_RF    δ_RB = −δ_RF\nω_LB = ω_LF    δ_LB = −δ_LF' },

      { type: 'heading', content: 'Mapping with Hector SLAM' },
      { type: 'text', content: 'A Jetson Nano runs ROS, and an RPLiDAR A1 provides the scans. Hector SLAM matches each new scan against the map built so far to estimate where the robot is, so it needs no wheel odometry, and it updates a 2D occupancy grid in real time. Separately, the Arduino publishes IMU and wheel odometry, and an Extended Kalman Filter fuses them into one smoother pose for the navigation stack. The rover was tested by mapping the electrical and electronic measurement lab.' },
      { type: 'image', src: DECK('ID2', 'lab_map.webp'), caption: 'Occupancy grid map of the electrical and electronic measurement lab.' },
      { type: 'video', src: DECK('ID2', 'mapping_run.mp4'), caption: 'A full mapping run: the map on the left grows as the rover drives through the lab.' },

      { type: 'heading', content: 'Navigation' },
      { type: 'text', content: 'On the saved map, a particle filter localises the rover and the planners work on a costmap in which every obstacle is inflated by the rover\'s footprint, so paths keep a safe margin. A* plans the global path: it scores each cell by the cost so far plus an estimate of the distance left, expands the cheapest cell first, and backtracks from the goal to recover the shortest path. DWA follows it locally: it samples velocity commands, predicts the short trajectory each would produce, throws out those that collide, and picks the one that best trades progress towards the goal against clearance from obstacles.' },
      { type: 'image', src: DECK('ID2', 'costmap.webp'), caption: 'The costmap: inflated obstacles, the planned global path (blue line) and the particle cloud localising the rover (green).' },
      { type: 'video', src: DECK('ID2', 'navigation_run.mp4'), caption: 'A full navigation run: the rover follows its planned path to the goal, with the map on the left.' },
      { type: 'text', content: 'The rover mapped the lab and drove itself from point A to point B around obstacles, and under manual control it handled rough ground.' }
    ]
  },
  {
    id: '3',
    slug: 'rick-and-roll',
    category: 'hardware',
    title: 'Rick and Roll: Sweep the Table Robot',
    description: 'Award-winning autonomous wheeled robot that clears objects from an arena using a rotating hammer mechanism.',
    longDescription: `Rick and Roll was built for the KDU Faculty of Engineering "Sweep the Table Robot Contest"—a competition where robots autonomously push objects off a rectangular arena, scored on both speed and clearance rate.

    The challenge required balancing aggressive object removal with controlled movement to avoid falling off the table itself. After experimenting with multiple pushing mechanisms, we settled on a rotating hammer design that could sweep objects efficiently while maintaining stability.

    The result: first place in the competition. The robot's success came from optimizing the hammer's rotation speed and timing to maximize sweep coverage while the differential drive system maintained precise table-edge awareness.`,
    tags: ['Arduino', 'Motor Control', 'Sensors', 'Competition', 'Mechatronics'],
    gallery: [
      `${import.meta.env.BASE_URL}projects/ID3/rick_photo.webp`,
      `${import.meta.env.BASE_URL}projects/ID3/rick vid.mp4`,
      `${import.meta.env.BASE_URL}projects/ID3/rick robot.webp`,
    ],
    details: [
      'Differential drive for precise maneuvering',
      'Rotating hammer mechanism for 360° object clearance',
      'IR and ultrasonic sensors for table-edge detection',
      'Arduino-based control with custom sweep algorithms',
      '1st Place - KDU Sweep the Table Competition'
    ]
  },
  {
    id: '4',
    slug: 'cad-prediction',
    category: 'perspective',
    title: 'Coronary Artery Disease Prediction Using ANN',
    description: 'A neural network that predicts coronary artery disease from clinical data, with 89.7% accuracy on 87 validation samples.',
    longDescription: `Coronary Artery Disease (CAD) remains a leading cause of death worldwide, often developing silently until a critical event occurs. Early detection significantly improves outcomes, but traditional diagnostic methods can be invasive, expensive, or require specialized equipment not available in all clinical settings.

    This project develops an Artificial Neural Network that analyzes clinical data—demographics, medical history, and diagnostic test results—to predict CAD. On 87 validation samples it classified 78 correctly (89.66% accuracy). A screening aid like this could help flag at-risk individuals for earlier follow-up.

    The model was built with direct input from cardiologists, ensuring the features it analyzes are clinically meaningful rather than just statistically convenient. It is a conference-scale study on a small dataset: the results are promising, but the model would need validation on larger, external cohorts before any clinical use.`,
    tags: ['Python', 'TensorFlow', 'Machine Learning', 'ANN', 'Healthcare', 'SMOTE'],
    gallery: [
      `${import.meta.env.BASE_URL}projects/ID4/CAD_cover.webp`,
      `${import.meta.env.BASE_URL}projects/ID4/CAD.webp`,
      `${import.meta.env.BASE_URL}projects/ID4/ArchitectureCAD.webp`,
      `${import.meta.env.BASE_URL}projects/ID4/SMOTE.webp`,
      `${import.meta.env.BASE_URL}projects/ID4/Neural Network.webp`,
      `${import.meta.env.BASE_URL}projects/ID4/confusion matrix.webp`,
      `${import.meta.env.BASE_URL}projects/ID4/metrics.webp`,
      `${import.meta.env.BASE_URL}projects/ID4/accuraccy plot.webp`,
      `${import.meta.env.BASE_URL}projects/ID4/loss plot.webp`,
    ],
    details: [
      'Four-layer ANN with ReLU and sigmoid activation functions',
      'SMOTE for handling imbalanced medical datasets',
      'Clinician-guided feature selection for clinical relevance',
      'Stratified k-fold cross-validation for robust evaluation',
      '89.66% validation accuracy (78 of 87 samples), 87.32% F1 score',
      'Adam optimizer with early stopping to prevent overfitting'
    ],
    role: 'First author. A team of four engineering students, supervised by Dr. Budditha Hettige of the Faculty of Computing, KDU. Presented at the KDU 17th International Research Conference in 2024.',
    sections: [
      { type: 'heading', content: 'The data' },
      { type: 'text', content: 'The dataset comes from Alizadehsani et al. (2013): 303 patients, 216 with CAD and 87 without, each described by 53 features in four groups.' },
      { type: 'image', src: DECK('ID4', 'dataset_split.webp'), caption: '303 patients, 216 with CAD and 87 without, 53 features each.' },
      {
        type: 'list',
        items: [
          'Demographic: age, weight, sex, BMI, diabetes, hypertension, smoking, family history, obesity, kidney failure, stroke, airway and thyroid disease, heart failure, dyslipidaemia',
          'Symptoms and examination: blood pressure, pulse rate, oedema, peripheral pulse, lung rales, murmurs, chest pain types, dyspnoea, function class',
          'Laboratory and echo: fasting blood sugar, creatinine, triglycerides, LDL, HDL, BUN, ESR, haemoglobin, potassium, sodium, white cells, lymphocytes, neutrophils, platelets, ejection fraction, regional wall motion, valvular heart disease',
          'ECG: rhythm, Q wave, ST elevation and depression, T inversion, left ventricular hypertrophy, poor R progression'
        ]
      },

      { type: 'heading', content: 'Cleaning and balancing' },
      { type: 'text', content: 'Exploratory analysis came first: the shape of the data, unique values and which columns were categorical. Rows with missing values were removed and categorical columns were one-hot encoded. Two cardiologists, Dr. Nilupul Perera and Dr. Hashith Wijemanne, advised on the features, and 11 redundant ones were dropped on clinical grounds. A correlation heatmap and box plots were used to check what was left.' },
      { type: 'text', content: 'With 216 positive and 87 negative cases, the classes are unbalanced. Undersampling the majority class left too little data and the model overfit, so the minority class was oversampled instead. SMOTE makes each synthetic sample on the line between a real sample and one of its neighbours, a random fraction λ of the way along. 129 synthetic samples brought both classes to 216.' },
      { type: 'image', src: DECK('ID4', 'smote_interpolation.webp'), caption: 'SMOTE places each new point a random fraction λ (between 0 and 1) of the way from one real sample to a neighbour.', narrow: true },

      { type: 'heading', content: 'The network' },
      { type: 'text', content: 'The model is a small fully connected network built in Keras: the encoded clinical features feed two hidden layers of 12 and 8 ReLU neurons, and a single sigmoid neuron gives the probability of CAD. It was trained with Adam, and early stopping ended training once the validation loss stopped improving.' },
      {
        type: 'list',
        items: [
          'Learning rate 0.001, with β₁ = 0.9, β₂ = 0.999 and ε = 1e-7 for the Adam weight updates',
          'Up to 256 epochs with a batch size of 10',
          'Early-stopping patience of 20 epochs'
        ]
      },
      { type: 'video', src: DECK('ID4', 'notebook_demo.mp4'), caption: 'A walkthrough of the notebook: data preparation, correlation analysis, the model and its evaluation.' },

      { type: 'heading', content: 'Results' },
      { type: 'text', content: 'Training accuracy was 93.62%. On the 87 validation samples the model reached 89.66% accuracy, 88.57% precision, 86.11% recall and an F1 score of 87.32%. In the confusion matrix, 47 and 31 samples were classified correctly in the two classes, and 4 and 5 were wrong.' },
      { type: 'callout', variant: 'info', content: 'The split was made after SMOTE, so the 87 validation samples come from the balanced set of 432 and include synthetic ones. Before these numbers can be read as clinical performance, the model needs testing on real patients only, and on a larger outside cohort.' },
      { type: 'text', content: 'The planned next step was a mobile app, so a clinician could enter a patient\'s data and get the prediction at the bedside.' }
    ]
  },
  {
    id: '5',
    slug: 'automated-clothesline',
    category: 'hardware',
    title: 'Automated Clothesline System',
    description: 'A clothesline that senses rain or nightfall and pulls the clothes under a shelter on its own, with a switch and a phone app as overrides.',
    longDescription: `Clothes hung outside to dry get caught by sudden rain or are left out after dark, and someone has to be home to bring them in. This four-person, third-year project at KDU built a clothesline that does it by itself.

    An Arduino Uno watches a YL-83 rain sensor and an LDR. When either one detects rain or darkness, it drives a DC gear motor through an L298 driver, and a gear-and-belt mechanism slides the 15 roller hangers along aluminium railings under a polymer shelter. An ultrasonic sensor tracks a sheet that travels with the clothes and stops the motor at the end of the rail, so the hangers never overrun. A manual switch and an HC-05 Bluetooth link to a phone app can move the clothes in or out regardless of the weather.

    The motor was sized from a friction model of 15 hangers carrying 0.4 kg of wet clothing each, which needs about 36 N of pull and 2.15 N·m at the 6 cm pulley. The work was presented as a poster at the KDU 16th International Research Conference in 2023.`,
    tags: ['Arduino', 'Sensors', 'Bluetooth', 'Motor Control', 'Home Automation'],
    gallery: [
      `${import.meta.env.BASE_URL}projects/ID5/clothesline_photo.webp`,
      `${import.meta.env.BASE_URL}projects/ID5/clothesline_demo.mp4`,
      `${import.meta.env.BASE_URL}projects/ID5/final_design.webp`,
      `${import.meta.env.BASE_URL}projects/ID5/control_system.webp`,
    ],
    details: [
      'YL-83 rain sensor and LDR trigger retraction on rain or nightfall',
      'Arduino Uno driving a DC gear motor through an L298 driver and a gear-and-belt drive',
      'Ultrasonic end-of-travel stop so the hangers never overrun the rail',
      'Manual switch and HC-05 Bluetooth phone app override the sensors',
      'Motor sized for 15 hangers at 0.4 kg wet load: about 36 N and 2.15 N·m',
      'Over 10 days of testing it brought the clothes in between 5:45 and 6:45 PM; the retract took 5.4 s on average over 20 runs'
    ],
    role: 'I built the sensor and control setup: the rain sensor, LDR, ultrasonic end stop and Bluetooth link around the Arduino. The wooden frame and shelter were fabricated by a teammate.',
    sections: [
      { type: 'heading', content: 'Design' },
      { type: 'text', content: 'The aim was a prototype that detects rain and darkness and gathers all the clothes under a shelter, can be run automatically or by hand, and can be controlled remotely. We sketched four concepts. The chosen design has three railings under a polymer roof on a wooden frame. The middle railing is the control rod: it is tied to a GT2 6 mm timing belt running on 40-tooth GT2 pulleys, and pulls the hangers along. An extra cross bar was added to the frame for stability.' },
      {
        type: 'gallery',
        contain: true,
        images: [
          { src: DECK('ID5', 'concept_1.webp'), caption: 'Concept 1' },
          { src: DECK('ID5', 'concept_2.webp'), caption: 'Concept 2' },
          { src: DECK('ID5', 'concept_3.webp'), caption: 'Concept 3' },
          { src: DECK('ID5', 'concept_4.webp'), caption: 'Concept 4' }
        ]
      },
      { type: 'video', src: DECK('ID5', 'railing_sim.mp4'), caption: 'Simulation of the hangers sliding along the railing.' },

      { type: 'heading', content: 'Sizing the motor' },
      { type: 'text', content: 'Each hanger was assumed to carry at most 0.4 kg of wet clothing, with the hanger mass and air resistance ignored. The static friction coefficient between the aluminium and mild steel railing parts was taken as 0.61. Fifteen hangers then need about 36 N of pull, which at the 0.06 m pulley radius is 2.15 N·m of torque.' },
      { type: 'image', src: DECK('ID5', 'force_sketch.webp'), caption: 'Free-body sketch of the hangers on the railing.' },
      { type: 'equation', content: 'R = 0.4 × 9.81 = 3.924 N\nF = µR = 0.61 × 3.924 = 2.393 N per hanger' },
      { type: 'equation', content: 'P = 15 × 2.393 = 35.9 N\nT = P × r = 35.9 × 0.06 = 2.15 N·m' },

      { type: 'heading', content: 'Control logic' },
      { type: 'text', content: 'When the main switch is on, the Arduino keeps reading the LDR and the rain sensor. A dark reading or rain sends the clothes to the shelter; light with no rain sends them back out. The thresholds are an LDR value of 500 and a rain value of 10.' },
      { type: 'image', src: DECK('ID5', 'flowchart.webp'), caption: 'Flow chart of the control algorithm.', narrow: true },
      { type: 'text', content: 'Two overrides sit on top of the sensors. A manual switch sends the clothes to the shelter when it is on and back out when it is off. Over Bluetooth, through an HC-05 module and a phone app, "0" sends them to the shelter and "1" sends them out. To stop at the end of the rail, a sheet fixed to the middle railing travels with the clothes, and the ultrasonic sensor stops the motor when the sheet reaches it.' },

      { type: 'heading', content: 'Build' },
      {
        type: 'gallery',
        contain: true,
        images: [
          { src: DECK('ID5', 'pulley_shaft.webp'), caption: 'Pulley shaft and bearing' },
          { src: DECK('ID5', 'pulley_motor.webp'), caption: 'DC gear motor driving the pulley' },
          { src: DECK('ID5', 'railings.webp'), caption: 'Joining the three railings' },
          { src: DECK('ID5', 'motor_stop.webp'), caption: 'Ultrasonic end stop' },
          { src: DECK('ID5', 'sensors.webp'), caption: 'Sensor assembly' },
          { src: DECK('ID5', 'circuit.webp'), caption: 'Control circuit' }
        ]
      },
      { type: 'image', src: DECK('ID5', 'finished.webp'), caption: 'The finished prototype.', narrow: true },
      { type: 'text', content: 'The parts cost LKR 14,765 in total. The prototype met all three objectives: it shelters the clothes automatically on rain or nightfall, it can be switched between automatic and manual control, and it can be controlled remotely.' }
    ]
  }
];

/** How my name appears in author lists, so the paper cards can bold it */
export const OWN_NAME = 'G. K. Dhananjaya';

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: 'p4',
    title: 'FusionGrasp: A Modular Framework for Integrating Heterogeneous 6D Grasp Planners for Multimodal Cluttered Sorting',
    abstract: 'Cluttered waste sorting involves an open-ended mix of heterogeneous contaminants with diverse physical properties, requiring complementary grasping capabilities. Multimodal grasping addresses this diversity by integrating complementary grasping modalities; however, independently trained grasp planners produce confidence scores with different numerical scales and grasp-quality representations, making direct cross-modal comparison unreliable. This paper presents FusionGrasp, a modular framework for integrating independently trained 6D grasp planners for multimodal cluttered sorting without retraining or labelled grasp outcomes. A post-training quantile-based confidence harmonisation layer is introduced to compare grasp candidates according to their relative standing within planner-specific confidence distributions while preserving their original rankings. Real-world 6D grasping experiments achieved an overall grasp success rate of 81.90%, exceeding both constituent single-modality baselines and demonstrating the effectiveness of FusionGrasp for integrating complementary grasping modalities in cluttered waste sorting.',
    image: `${import.meta.env.BASE_URL}research_papers/fusiongrasp_figure.webp`,
    link: FUSIONGRASP_PDF,
    publisher: 'Australasian Conference on Robotics and Automation (ACRA)',
    venue: 'ACRA',
    authors: ['M. Thilakarathna', 'G. K. Dhananjaya', 'A. Wijesinghe', 'M. Vasziljevics', 'E. Hood', 'D. Herath'],
    contribution: 'Second author: wrote the paper.',
    date: '2026',
    summary: {
      problem: 'Grasp planners trained on different sensing modalities score grasps on scales that cannot be compared.',
      built: 'A quantile-based harmonisation layer that fuses 6D grasp planners without retraining or labelled data.',
      result: '81.90% grasp success on a real UR10, higher than either single-modality baseline.'
    },
    highlight: { value: '81.90%', label: 'grasp success on a real UR10 arm, over 20 percentage points above parallel or suction grasping alone' },
    tags: ['Multimodal Grasping', '6D Grasp Planning', 'Waste Sorting']
  },
  {
    id: 'p1',
    title: 'Design and Development of a Five-Bar Parallel-Leg Quadruped Robot for Inspection in Structured Human-Inaccessible Environments',
    abstract: 'Quadruped robot platforms are attractive for inspection in human-inaccessible environments, but many focus on complex and dynamic locomotion with control rather than simple and reliable operation in structured environments. The aim of this study is to understand whether such a quadruped robot can be used as a practical inspection platform that can offer computationally efficient control and stable locomotion on flat terrains. To accomplish this goal, a 2.6 kg quadruped with five-bar parallel legs was designed, structurally verified by finite element analysis, and built from low-cost components (approximately US$600 in total). A closed-form, non-iterative inverse kinematics solution based on circle-circle intersection was implemented on the onboard computer. Ten foot trajectories were compared using an IMU-based stability score; the trajectories differed significantly (one-way ANOVA, p = 0.03), with Types 1, 3 and 8 forming the most stable group. Experimental testing showed that the robot could reach a linear velocity of about 20 cm/s and a rotational velocity of about 30°/s on flat ground, with joint targets computed in real time. The results indicate that the proposed parallel-leg quadruped is a feasible low-cost platform for inspection-oriented locomotion in structured, human-inaccessible spaces.',
    image: `${import.meta.env.BASE_URL}research_papers/quadruped_figure.webp`,
    link: '#',
    publisher: 'International Journal of Intelligent Robotics and Applications (Springer Nature)',
    venue: 'IJIRA',
    authors: ['G. K. Dhananjaya', 'L. Wickramaarachchi', 'W. Silva', 'M. Dabare', 'I. Naotunna'],
    contribution: 'First author: led the project, derived the inverse kinematics, wrote all the firmware and wrote the paper.',
    date: 'Under Review',
    summary: {
      problem: 'Most quadrupeds target dynamic locomotion, not simple, reliable inspection in structured spaces.',
      built: 'A 2.6 kg, ~US$600 quadruped with FEA-checked five-bar legs and a closed-form circle-intersection IK.',
      result: 'Walks at ~20 cm/s, turns at ~30°/s, solves IK in real time; foot trajectories differ in stability (ANOVA p = 0.03).',
      limitation: 'Open-loop servos and flat terrain only.'
    },
    tags: ['Five-bar parallel mechanism', 'Inverse kinematics', 'Quadruped robot', 'ROS2', 'Trajectory optimization']
  },
  {
    id: 'p2',
    title: 'Prediction of Coronary Artery Disease Using Artificial Neural Network',
    abstract: 'Machine learning techniques offer powerful tools for early prediction and diagnosis of Coronary Artery Disease (CAD), a major cause of global mortality, by analyzing complex medical data to recognize patterns that conventional methods might miss, potentially leading to timely interventions and reduced death rates. The objective of this study is to model an Artificial Neural Network for CAD diagnosis, achieving an accuracy of roughly 90%. The Synthetic Minority Over-sampling Technique was employed to address the problem of data imbalance. Leveraging the expertise of a cardiologist, we tuned the feature search to include key clinical characteristics only, such as basic demographics, clinical history, and diagnostic test results. This approach made the interpretations more feasible, and at the same time, improved the predictive efficiency of the model. Optimized tuning of the hyper parameters was done while designing the Artificial Neural Network and the use of dropout layers as an anti- over-fitting technique and batch normalization technique for stabilizing the training phase. To support the created model cross validation at a lower level named stratified k-fold cross validation was done. The model was accurate and reliable compared to conventional machine learning methods. Moreover, it was beneficial to combine clinical knowledge in qualitative feature reduction with the presented technical approach because it led to a more clinically pertinent and accurate model.',
    image: `${import.meta.env.BASE_URL}research_papers/cad_figure.webp`,
    link: 'https://doi.org/10.64701/irc2024/345/8770',
    publisher: 'KDU 17th International Research Conference, oral presentation',
    venue: 'KDU IRC',
    authors: ['G. K. Dhananjaya', 'J. A. C. A. Perera', 'G. R. A. Senarathne', 'J. A. D. I. Priyashan', 'B. Hettige'],
    contribution: 'First author: built the neural network and wrote the whole paper.',
    date: '2024',
    summary: {
      problem: 'Diagnosing coronary artery disease early from clinical records with few positive cases.',
      built: 'A neural network using SMOTE, cardiologist-chosen features and stratified k-fold validation.',
      result: 'About 90% accuracy, ahead of the conventional ML methods it was compared with.'
    },
    tags: ['Neural Networks', 'Coronary Artery Disease', 'SMOTE']
  },
  {
    id: 'p3',
    title: 'Development of an Automated Clothesline System',
    abstract: 'This presents the design, fabrication, and integration of various sensors and actuators to solve the problem of drying clothes outside. This design mainly aimed to overcome challenges related to unexpected rain, getting clothes in when it’s dark, and remote controlling capabilities. Traditionally, the method of drying clothes outdoors requires manpower, to put the clothes and to get them in. This causes various inconveniences to people. The proposed system addresses many of those concerns and gives positive feedback. By detecting the change in weather and darkness, this system will automatically shelter the clothes in a sheltered area ensuring the clothes are dry and undamaged. In addition, this system possesses the ability to control remotely and manually making it user-friendly. Additionally, this will help positively with domestic chores and demonstrate the advantages of using technology to overcome day-to-day activities. Further, this paper explains the detailed methodology, conceptual designs, and results.',
    image: `${import.meta.env.BASE_URL}projects/ID5/clothesline_photo.webp`,
    link: 'https://ir.kdu.ac.lk/handle/345/7491',
    publisher: 'KDU 16th International Research Conference, poster presentation',
    venue: 'KDU IRC',
    authors: ['M. L. Saputantri', 'G. K. Dhananjaya', 'J. A. C. A. Perera', 'U. A. N. D. Ubeysiriwardana'],
    contribution: 'Second author: built the sensor and control setup and wrote some sections of the paper. Fabrication was done by a co-author.',
    date: '2023',
    summary: {
      problem: 'Clothes left out to dry get caught by rain or left out after dark.',
      built: 'A clothesline that senses rain or darkness and moves clothes under cover, with manual and remote override.'
    },
    tags: ['Automation', 'Clothesline', 'Smart']
  }
];

const papersWith = (test: (status: string) => boolean) =>
  RESEARCH_PAPERS.filter((p) => test(p.date.toLowerCase())).length;

/** Grades and paper counts, shown under the tagline on the first screen. The counts follow RESEARCH_PAPERS. */
export const RECORD = [
  { value: '3.91 / 4.00', label: 'GPA, ranked first in class' },
  { value: String(papersWith((s) => s !== 'under review' && s !== 'accepted')), label: 'papers published' },
  { value: String(papersWith((s) => s === 'under review')), label: 'under review' },
].filter(({ value }) => value !== '0');

export const SKILLS: SkillCategory[] = [
  {
    // Same line as in the CV; first because it backs up the research interests
    title: 'Planning & Control',
    icon: 'Bot',
    skills: ['MPC (OSQP)', 'Trajectory Optimisation', 'Inverse Kinematics', 'State Estimation']
  },
  {
    title: 'Mechanical Design',
    usedIn: ['Elissa 1.0 quadruped', 'Mars rover'],
    icon: 'PenTool',
    skills: ['SolidWorks', 'Fusion 360', 'FreeCAD with CalculiX', 'ANSYS', 'MATLAB/Simulink']
  },
  {
    title: 'PCB & Electronics',
    icon: 'Layers',
    context: 'KiCad and EasyEDA for small boards: buck converters, servo power distribution and LED chasers. Proteus and LTspice from university coursework.',
    skills: ['KiCad', 'EasyEDA', 'FEMM', 'Proteus', 'LTspice']
  },
  {
    title: 'Robotics',
    usedIn: ['Lazy Coulomb Planner (C++, Nav2)', 'Elissa 1.0 quadruped', 'Mars rover'],
    icon: 'Bot',
    skills: ['ROS 2', 'Gazebo', 'MuJoCo', 'Kinematic Modeling']
  },
  {
    title: 'Programming & AI',
    usedIn: ['Lazy Coulomb Planner (C++, Nav2)', 'CAD prediction ANN', 'Mars rover'],
    icon: 'Code',
    skills: ['Python', 'C++', 'Machine Learning', 'CNN/Computer Vision']
  },
  {
    title: 'PLC & Automation',
    icon: 'Cpu',
    context: "Used at MAS to build a strap sawing, ironing and cutting machine. The work is IP-protected, so it isn't shown here.",
    skills: ['ISPSoft', 'SIMATIC STEP7', 'HMI Programming', 'Nextion IDE']
  },
  {
    title: 'Rapid Prototyping',
    icon: 'Wrench',
    skills: ['3D Printing', 'Laser Cutting', 'Electronics Assembly', 'System Integration']
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'BSc (Hons) Mechatronics Engineering | KDU',
    highlight: true,
    year: 'Aug 2021 – Jul 2025',
    description: 'Graduated from General Sir John Kotelawala Defence University with First Class Honours (CGPA 3.91), and received the award for Best Academic Performance in Mechatronics Engineering.',
    image: ''
  },
  {
    title: 'Autonomation Engineer (Intern) | MAS Intimates',
    year: 'Oct 2023 – Mar 2024',
    description: 'Developed self-driven sewing machines and designed autonomous pipeline systems at Autonomation Lab, MAS Intimates, Ratmalana.',
    image: ''
  },
  {
    title: 'Tutor, then Head of Operations | 360Labs',
    year: 'Dec 2023 – Dec 2024',
    description: 'Delivered robotics courses in schools and designed STEM learning kits. Promoted to Head of Operations in Sep 2024, running automation projects for agriculture and workshops in Colombo for students aged 5–20.',
    image: ''
  },
  {
    title: '3D Modeling & Printing | Freelancer',
    year: 'Jan 2024 – Apr 2025',
    description: 'Designed mechanical models and brought them to life on my Ender 3 Pro FDM printer.',
    image: ''
  },
  {
    title: 'Product Development Engineer | MAS Intimates',
    year: 'Apr 2025 – Aug 2025',
    description: 'Fabricated and developed mechanical systems to improve process efficiency, and researched new technologies for product development at Innovation, MAS Intimates, Biyagama.',
    image: ''
  },
  {
    title: 'Senior Robotics Engineer | Hype Insight Global',
    highlight: true,
    year: 'Sep 2025 –',
    description: "Part of a cross-functional team building embodied AI at Hype Insight Global. Our stack runs on a four-wheel ground robot, already built and deployed at events in Sri Lanka, and on a drone now in fabrication. I've also built several IoT products.",
    image: ''
  }
];

// =========================================
// 🧪 THOUGHT LAB DATA
// =========================================
/*
 * ====================================================================================
 * HOW TO ADD CONTENT TO YOUR ARTICLES:
 * ====================================================================================
 * 
 * Each article uses "contentBlocks" - an array of different block types.
 * Mix and match these blocks in any order to create your article:
 * 
 * ─────────────────────────────────────────────────────────────────────────────────────
 * 📝 TEXT BLOCK - Regular paragraph
 * ─────────────────────────────────────────────────────────────────────────────────────
 *    { type: 'text', content: 'Your paragraph text here. Can be multiple sentences.' }
 * 
 * ─────────────────────────────────────────────────────────────────────────────────────
 * 📌 HEADING BLOCK - Section titles
 * ─────────────────────────────────────────────────────────────────────────────────────
 *    { type: 'heading', content: 'My Section Title', level: 2 }   // Big heading
 *    { type: 'heading', content: 'Smaller Subsection', level: 3 } // Smaller heading
 * 
 * ─────────────────────────────────────────────────────────────────────────────────────
 * 🖼️ IMAGE BLOCK - Image with caption
 * ─────────────────────────────────────────────────────────────────────────────────────
 *    { 
 *      type: 'image', 
 *      src: '/thought-lab/my-robot.jpg',           // Path in public folder
 *      caption: 'My robot during initial testing',  // Optional caption below image
 *      alt: 'Robot on test bench'                   // Optional alt text
 *    }
 * 
 *    For external images:
 *    { type: 'image', src: 'https://example.com/image.jpg', caption: 'External image' }
 * 
 * ─────────────────────────────────────────────────────────────────────────────────────
 * 🎬 VIDEO BLOCK - Video with caption (YouTube or local)
 * ─────────────────────────────────────────────────────────────────────────────────────
 *    YouTube:
 *    { 
 *      type: 'video', 
 *      src: 'https://www.youtube.com/watch?v=VIDEO_ID', 
 *      caption: 'Demo of the walking gait' 
 *    }
 * 
 *    Local video (put in public folder):
 *    { 
 *      type: 'video', 
 *      src: '/thought-lab/demo.mp4', 
 *      caption: 'Testing in the lab' 
 *    }
 * 
 * ─────────────────────────────────────────────────────────────────────────────────────
 * 💬 QUOTE BLOCK - Highlighted quote
 * ─────────────────────────────────────────────────────────────────────────────────────
 *    { 
 *      type: 'quote', 
 *      content: 'The best way to predict the future is to invent it.', 
 *      author: 'Alan Kay'  // Optional
 *    }
 * 
 * ─────────────────────────────────────────────────────────────────────────────────────
 * 📋 LIST BLOCK - Bullet or numbered list
 * ─────────────────────────────────────────────────────────────────────────────────────
 *    Bullet list:
 *    { type: 'list', items: ['First point', 'Second point', 'Third point'] }
 * 
 *    Numbered list:
 *    { type: 'list', items: ['Step one', 'Step two', 'Step three'], ordered: true }
 * 
 * ─────────────────────────────────────────────────────────────────────────────────────
 * ➖ DIVIDER BLOCK - Horizontal line separator
 * ─────────────────────────────────────────────────────────────────────────────────────
 *    { type: 'divider' }
 * 
 * ─────────────────────────────────────────────────────────────────────────────────────
 * 💡 CALLOUT BLOCK - Highlighted info box
 * ─────────────────────────────────────────────────────────────────────────────────────
 *    { type: 'callout', content: 'Important note here!', variant: 'info' }
 *    { type: 'callout', content: 'Warning message', variant: 'warning' }
 *    { type: 'callout', content: 'Pro tip for readers', variant: 'tip' }
 * 
 * ====================================================================================
 * EXAMPLE ARTICLE WITH ALL BLOCK TYPES:
 * ====================================================================================
 * See the first article 'foundation-models' below for a complete example!
 */

export const THOUGHT_LAB_DATA: ThoughtLabData = {
  pageTitle: 'THOUGHT LAB',
  pageSubtitle: '// PERSPECTIVES & PROJECTS ON ROBOTICS, AI & INTELLIGENT SYSTEMS',
  introduction: `This is where I collect what I build: robots and research projects, software I've released, hardware I've made by hand, and things I've built with AI as a collaborator. Each one is written up with what worked and what didn't.`,
  ctaTitle: 'THOUGHT LAB',
  ctaSubtitle: 'Explore my perspectives and AI-built projects',
  articles: [
    // =====================================================================
    // Lazy Coulomb Planner - physics-inspired path planner (JS + ROS2 Nav2)
    // =====================================================================
    {
      id: 'lazy-coulomb-planner',
      title: 'Lazy Coulomb Planner',
      subtitle: 'Core ideology and mathematical foundation of a physics-inspired path planner',
      icon: 'Cpu',
      category: 'perspective',
      coverImage: `${import.meta.env.BASE_URL}thought_lab/lcp/Coverpage.webp`,
      introduction: "The Lazy Coulomb Planner (LCP) treats navigation as a correction problem, not a search problem: start with a straight line from start to goal, and apply localized, physics-inspired corrections only where the path actually collides with an obstacle. Inspired by the repulsion between like charges in Coulomb's Law, LCP aims for cheap, interpretable path planning in open environments — implemented both as a JavaScript visualization and as a full ROS 2 Nav2 global planner plugin.",
      tags: ['Path Planning', 'Physics-Inspired Robotics', 'ROS2 Nav2', 'Autonomous Navigation'],
      status: 'published',
      publishedDate: 'August 2026',
      readTime: '15 min read',
      contentBlocks: [
        { type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/lcp/LCP_Vid5.mp4`, caption: 'LCP running as a Nav2 global planner in ROS 2 Humble' },

        { type: 'heading', content: 'At a Glance', level: 2 },
        {
          type: 'list',
          items: [
            'Problem: grid planners such as A* search cell by cell, so their work grows with map resolution and path length even when the straight line to the goal is almost clear.',
            'Built: a planner that starts from the straight line and pushes waypoints sideways only where the path hits an obstacle, released as an open-source ROS 2 Nav2 global planner in C++.',
            'Result: runs as a Nav2 global planner in ROS 2 Humble and has been tested on a 1.8 m-tall mobile robot. Compared qualitatively with A*/Dijkstra and potential fields below; no quantitative benchmark yet.',
            'Limitation: can fail in narrow corridors and around concave obstacles, paths are not globally optimal, and smoothing can clip obstacle edges.'
          ]
        },

        { type: 'heading', content: 'The Core Idea', level: 2 },
        { type: 'quote', content: 'Assume the simplest path is valid — and only react when reality proves otherwise.' },
        { type: 'text', content: "Most planners approach navigation as a search problem. They explore the environment, weigh costs across a grid or graph, and produce an optimal path before the robot moves a single meter. The Lazy Coulomb Planner (LCP) rejects this premise entirely." },
        { type: 'text', content: 'LCP treats navigation as a correction problem:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Start with the most optimistic assumption possible — a straight line from start to goal.',
            'Do nothing until that assumption is proven wrong by a real collision.',
            'When a failure is found, apply a localized, physics-inspired correction — and only at that failure point.',
            'Repeat until no failures remain.'
          ]
        },
        { type: 'text', content: "This is not laziness as a shortcut. It is laziness as a design principle: spend zero computation on paths that might never be needed, and spend targeted computation only where the environment demands it. The aim is a planner that is cheap in open environments, highly interpretable, and whose behavior you can trace step by step without inspecting a heatmap." },

        { type: 'heading', content: "Physical Inspiration — Coulomb's Law", level: 2 },
        { type: 'text', content: "The idea behind the correction comes from electrostatics. Coulomb's Law describes the force between two point charges:" },
        { type: 'equation', content: 'F = k · q₁q₂ / r²' },
        {
          type: 'list',
          items: [
            'F = force magnitude',
            "k = Coulomb's constant",
            'q₁, q₂ = charge magnitudes',
            'r = distance between charges'
          ]
        },
        { type: 'text', content: 'The r² denominator is what inspired the planner: repulsion is negligible far from a charge and dominant close to it. Carried over to planning, that says an obstacle far from the path should not matter, and the obstacle the path is actually entering should be the only one that acts on it.' },

        { type: 'heading', content: 'Mapping to Path Planning', level: 3 },
        {
          type: 'list',
          items: [
            'Obstacle → Point charge (source of repulsion)',
            'Blocked waypoint → Test charge of the same sign (like charges repel, so it is pushed away)',
            'Force → The push that moves the waypoint clear: its direction comes from the analogy, its size does not'
          ]
        },
        { type: 'text', content: 'The analogy stops at the idea, not the formula. LCP never computes a Coulomb force: it does not sum over obstacles and 1/r² does not appear in the update. A blocked waypoint is pushed sideways in fixed steps of size α (section 5) until it is clear. What the analogy contributes is locality, since only the obstacle the path has entered acts on it, and the sign, since the push is always away from that obstacle. Making the step size depend on distance, which would bring the inverse-square law into the update itself, is listed under future work.' },

        { type: 'divider' },

        { type: 'heading', content: 'Complete Mathematical Foundation', level: 2 },

        { type: 'heading', content: '1. Path Representation', level: 3 },
        { type: 'text', content: 'A path is a finite ordered sequence of 2D points:' },
        { type: 'equation', content: 'P = {p₀, p₁, …, pₙ},  pᵢ ∈ ℝ²' },
        { type: 'text', content: 'At initialization, LCP sets:' },
        { type: 'equation', content: 'P₀ = {Start, Goal}' },
        { type: 'text', content: 'This is the laziest possible path — a single straight segment. All subsequent computation is about inserting and correcting intermediate points.' },

        { type: 'heading', content: '2. Segment Parameterization', level: 3 },
        { type: 'text', content: 'Any segment between two consecutive path points pᵢ and pᵢ₊₁ can be written as:' },
        { type: 'equation', content: 'p(t) = pᵢ + t·(pᵢ₊₁ − pᵢ),  t ∈ [0, 1]' },
        { type: 'text', content: 'This parameterization is used for two purposes:' },
        {
          type: 'list',
          items: [
            'Collision detection: sample p(t) at N values of t and test each sample against the costmap.',
            'Intersection finding: the first t at which p(t) enters an obstacle gives the insertion point for a new waypoint.'
          ]
        },
        { type: 'text', content: 'In the Nav2 implementation, the number of samples per segment is:' },
        { type: 'equation', content: 'N = max( segment_check_steps, ⌈‖pᵢ₊₁ − pᵢ‖ / Δmap⌉ )' },
        { type: 'text', content: 'where Δmap is the cost map resolution. This ensures no obstacle cell is skipped regardless of segment length.' },

        { type: 'heading', content: '3. Collision Condition', level: 3 },
        { type: 'text', content: 'A point (x, y) is considered in collision if its costmap cost C(x,y) meets or exceeds the lethal threshold:' },
        { type: 'equation', content: 'C(x, y) ≥ C_lethal' },
        { type: 'text', content: 'For circle-shaped obstacles (used in the JS visualisation), the geometric equivalent is:' },
        { type: 'equation', content: '√((x − cₓ)² + (y − c_y)²) ≤ r_obs + ρ' },
        { type: 'text', content: 'where ρ is an inflation radius added to guarantee a safety margin around the obstacle boundary. In the Nav2 plugin, this inflation is handled by the costmap’s own inflation layer — LCP reads the already-inflated cost directly.' },

        { type: 'heading', content: '4. The Directional Constraint — Key Innovation', level: 3 },
        { type: 'text', content: 'This is where LCP diverges most sharply from classical potential field planners.' },
        { type: 'text', content: 'In a standard potential field, the repulsion force on a point has arbitrary direction — it pushes away from whatever obstacles are nearby, which can pull the path in unpredictable directions or trap it in local minima.' },
        { type: 'text', content: 'LCP constrains all corrections to be perpendicular to the current path direction. This single constraint is what keeps detours minimal and behaviour interpretable.' },
        { type: 'text', content: 'Given the two locked neighbours of the blocked waypoint p_new:' },
        { type: 'equation', content: 'd = (p_next_locked − p_prev_locked) / ‖p_next_locked − p_prev_locked‖' },
        { type: 'text', content: 'The two perpendicular directions are:' },
        { type: 'equation', content: 'd_left = (−d_y, d_x)' },
        { type: 'equation', content: 'd_right = (d_y, −d_x)' },
        { type: 'text', content: 'The algorithm then probes outward in both directions (at cost map resolution steps) to find which side reaches free space first:' },
        { type: 'equation', content: 'd_left_clear = min{ d | C(p_new + d·d_left) < C_lethal }' },
        { type: 'equation', content: 'd_right_clear = min{ d | C(p_new + d·d_right) < C_lethal }' },
        { type: 'text', content: 'The push direction is chosen as whichever side reaches free space with the shorter distance: F_push = d_left if d_left_clear ≤ d_right_clear, otherwise d_right.' },
        { type: 'text', content: 'This means LCP always takes the shortest detour perpendicular to its heading — the detouring geometry is locally optimal even when the global path is not.' },

        { type: 'heading', content: '5. The Discrete Motion Update', level: 3 },
        { type: 'text', content: 'Once the push direction is determined, the blocked waypoint is iteratively displaced:' },
        { type: 'equation', content: 'p_new^(k+1) = p_new^(k) + α · F̂_push' },
        { type: 'text', content: 'Where:' },
        {
          type: 'list',
          items: [
            'α = step_size (metres per iteration)',
            'F̂_push = unit vector in the push direction'
          ]
        },
        { type: 'text', content: 'This repeats until C(p_new) < C_lethal or max_push_iterations is exhausted.' },
        { type: 'text', content: 'The normalisation to a unit vector is important: it makes the displacement per iteration constant regardless of how many obstacles are nearby, giving predictable convergence behaviour.' },

        { type: 'heading', content: '6. Force Balance Fallback', level: 3 },
        { type: 'text', content: 'In rare cases — typically when the waypoint is centred symmetrically inside a narrow passage — both d_left_clear and d_right_clear may be equal, or the net force magnitude falls below the threshold ε:' },
        { type: 'equation', content: '|F_push| < ε_balance' },
        { type: 'text', content: 'When this happens, LCP applies a deterministic perturbation: it always pushes perpendicular-left by perturbation_strength. This breaks the symmetry without randomness, preserving deterministic behaviour across repeated plan requests.' },

        { type: 'heading', content: '7. The Lock Mechanism', level: 3 },
        { type: 'text', content: 'Once a waypoint has been pushed clear, it is locked. Locked points are never moved again. This is critical to correctness: without locking, a later correction could re-enter a point into an obstacle that a previous correction had already avoided.' },
        { type: 'text', content: 'The path at any moment consists entirely of locked points. The algorithm terminates when a full scan of all segments finds no collision — meaning every locked point has been verified clear and every segment between them has been sampled.' },

        { type: 'heading', content: '8. Chaikin Smoothing (Optional Post-Process)', level: 3 },
        { type: 'text', content: "After the main loop, LCP can apply Chaikin's corner-cutting algorithm to smooth the piecewise-linear path into a curve. Given a sequence of control points, each pass generates two new points per segment:" },
        { type: 'equation', content: 'qᵢ = (3/4)pᵢ + (1/4)pᵢ₊₁' },
        { type: 'equation', content: 'rᵢ = (1/4)pᵢ + (3/4)pᵢ₊₁' },
        { type: 'text', content: 'After n passes, the path converges toward a quadratic B-spline approximation of the control polygon. Crucially, start and goal points are pinned — they are never moved by Chaikin — so the path always begins and ends exactly at the requested poses.' },
        { type: 'callout', variant: 'warning', content: 'Chaikin does not re-validate the smoothed path against the costmap. If the path is very close to obstacle boundaries, smoothing can potentially re-introduce small violations. In tight environments, this is worth checking, and it is one area flagged for future work.' },

        { type: 'divider' },

        { type: 'heading', content: 'Full Algorithm Loop (Conceptual)', level: 2 },
        {
          type: 'list',
          ordered: true,
          items: [
            'P ← {Start, Goal} — the laziest possible initialisation. lock(Start), lock(Goal).',
            'While iterations < max_iterations: find the first segment in P that intersects an obstacle. If none exists, the path is solved — break.',
            'p_new ← entry point of the collision on that segment; insert p_new into P right after the segment’s start.',
            'While p_new is inside the obstacle and push_iters < max_push_iters: determine the push direction from p_new’s locked neighbours, then p_new ← p_new + α·d, push_iters++.',
            'lock(p_new) — it will never move again. Remove all unlocked intermediates, keeping only locked points.',
            'If enable_smoothing, apply Chaikin smoothing to P.',
            'Return P.'
          ]
        },
        { type: 'text', content: 'The scan always restarts from the beginning of the path after each fix. This is by design: a correction at segment i can change the geometry in a way that affects segments i−1 or earlier.' },

        { type: 'divider' },

        { type: 'heading', content: 'LCP vs. Traditional Planners', level: 2 },
        {
          type: 'list',
          items: [
            'Search space — LCP: path segments only · A*/Dijkstra: the grid graph, explored node by node · Potential Fields: a field defined over the grid',
            'Computation on a clear path — LCP: one collision check along the straight line · A*: expands nodes mainly along the line with a good heuristic, more with a weak one · Dijkstra: expands outward in all directions · Potential Fields: field evaluated along the descent',
            'Getting stuck — LCP: no potential to fall into, but a push can fail to clear a waypoint (narrow corridors, concave obstacles) · A*/Dijkstra: complete on the grid, so they find a path if one exists · Potential Fields: can stall in local minima',
            'Path interpretability — LCP: very high · A*/Dijkstra: moderate · Potential Fields: low',
            'Narrow corridors — LCP: struggles · A*/Dijkstra: handles well · Potential Fields: struggles',
            'Replanning cost — LCP: not yet measured · A*/Dijkstra: replan from scratch, while incremental variants such as D* Lite reuse earlier work · Potential Fields: not measured here',
            'Optimality — LCP: not globally optimal · A*/Dijkstra: globally optimal (with admissible heuristic) · Potential Fields: not optimal',
            'Determinism — LCP: full (no randomness) · A*/Dijkstra: full · Potential Fields: full'
          ]
        },
        { type: 'text', content: "LCP occupies a distinct niche: it is not trying to compete with A* on optimality. It trades global optimality for simplicity, interpretability and computational locality. Whether that also makes it faster than A* in practice is what the planned benchmark will measure. In open environments with scattered obstacles, LCP's straight-line-first assumption holds most of the time and only a few corrections are needed." },

        { type: 'divider' },

        { type: 'heading', content: 'Design Philosophy — Why "Lazy" is the Right Word', level: 2 },
        { type: 'text', content: 'The name is not just a quip. There is a formal sense in which LCP embodies lazy evaluation from functional programming: computation is deferred until the result is demanded. A* searches outward from the start, expanding nodes in the order its heuristic suggests, until it reaches the goal. LCP evaluates nothing until a segment actually fails.' },
        { type: 'text', content: "This has a useful property: if the environment is mostly open, LCP solves in very few iterations, potentially just one or two corrections. A* still expands nodes along the way, and many more if its heuristic is weak or obstacles block the direct line. In those cases LCP's path is a straight line with small detours, close to optimal, for very little computation. How that compares with A* in run time has not been measured yet." },
        { type: 'text', content: 'The flip side is honest: when the environment is dense, LCP may struggle to find corrections that work, and A* or Smac should be used. LCP is designed to know its own limits, which is why the Nav2 plugin documents its failure modes explicitly and recommends fallback strategies.' },
        { type: 'quote', content: 'Why plan ahead when physics can push you around?', author: 'Kaveesha Dhananjaya' },

        { type: 'divider' },

        { type: 'heading', content: 'Known Limitations & Future Work', level: 2 },
        { type: 'heading', content: 'Current Limitations', level: 3 },
        {
          type: 'list',
          items: [
            'Narrow corridors: the perpendicular-push approach works best when there is open space on at least one side. In tight passages where both sides have obstacles at similar distances, the algorithm can fail to clear the point within max_push_iterations.',
            'Chaikin re-validation: smoothing is applied as a post-process and does not re-check the cost map. Near obstacle boundaries, smoothed paths may clip.',
            'No path shortcutting: LCP only adds points; it never re-evaluates whether existing locked points could be removed if later corrections make them redundant. This can lead to slightly longer paths than necessary.'
          ]
        },
        { type: 'heading', content: 'Planned Improvements', level: 3 },
        {
          type: 'list',
          items: [
            'Hybrid fallback: detect narrow-corridor failure and switch to A* / Smac for that segment',
            'Distance-dependent push: replace the fixed step α with one that depends on the distance to free space, bringing the inverse-square idea into the update itself (analogous to variable step size in ODE solvers)',
            'Dynamic obstacle support: re-flag locked points as unlocked when the underlying cost map changes',
            'Post-lock shortcutting: after full solution, attempt to remove redundant locked points by checking if their neighboring segments are obstacle-free',
            'Smoothing re-validation: run a lightweight cost map check on the Chaikin-smoothed path and revert locally if violations are introduced'
          ]
        },

        { type: 'divider' },

        { type: 'heading', content: 'External References', level: 2 },

        { type: 'heading', content: 'Stage 1 — JavaScript Visualization', level: 3 },
        {
          type: 'list',
          items: [
            'GitHub: https://github.com/KD-27/Lazy-Coulomb-Planner/tree/main',
            'LinkedIn Post: https://www.linkedin.com/feed/update/urn:li:activity:7403726788021116928/'
          ]
        },
        { type: 'heading', content: 'Demonstration', level: 4 },
        { type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/lcp/LCP_Vid4.mp4`, caption: 'LCP Stage 1 demo' },
        { type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/lcp/LCP_Vid1.mp4`, caption: 'LCP Stage 1 demo' },
        { type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/lcp/LCP_Vid2.mp4`, caption: 'LCP Stage 1 demo' },
        { type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/lcp/LCP_Vid3.mp4`, caption: 'LCP Stage 1 demo' },

        { type: 'heading', content: 'Stage 2 — Nav2 Global Planner Plugin (ROS 2 Humble)', level: 3 },
        {
          type: 'list',
          items: [
            'GitHub: https://github.com/KD-27/Lazy-Coulomb-Planner/tree/humble',
            'LinkedIn Post: https://www.linkedin.com/feed/update/urn:li:activity:7442531996205109250/'
          ]
        },
      ]
    },

    // =====================================================================
    // Daredevil Bot - simulated two-legged wheeled robot that does a stunt show
    // =====================================================================
    {
      id: 'daredevil-bot',
      title: 'Daredevil Bot',
      subtitle: 'A simulated two-legged robot with wheels for feet that does a whole stunt show by itself, backflip included',
      icon: 'Bot',
      category: 'project',
      coverImage: `${import.meta.env.BASE_URL}thought_lab/daredevil_bot/cover.webp`,
      liveLink: { href: 'https://github.com/KD-27/daredevil-bot', label: 'View on GitHub' },
      introduction: "Can a robot that falls over if it stops balancing do a stunt show? This one has two legs, a wheel on the end of each, and six motors in total. It dances, takes a ramp on one leg, jumps onto a 45 cm step, backflips off it, and leans through bends like a dirt bike. Nobody steers it.",
      tags: ['MuJoCo', 'Python', 'LQR', 'Legged Robots', 'Wheeled Balancing', 'Simulation', 'Blender', 'Claude'],
      status: 'published',
      publishedDate: 'December 2026',
      readTime: '4 min read',
      contentBlocks: [
        { type: 'callout', variant: 'info', content: 'This is a simulation project. Everything was designed and tested in simulation, and no robot has been built.' },
        { type: 'text', content: 'I built it with Claude (Opus 5.6) as a collaborator. The physics runs in MuJoCo. The videos here show one complete simulated show drawn again in Blender: every move comes from the simulation, and the scenery is only decoration.' },

        { type: 'heading', content: 'The show', level: 2 },
        {
          type: 'timeline',
          entries: [
            {
              label: 'ACT 1',
              title: 'Balance and tricks',
              detail: 'It takes two shoves, then hops, dances, spins and sways. The tricks and their order change from show to show.',
              stat: { value: '20 of 20', label: 'full shows finished without a crash' },
              media: [{ type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/daredevil_bot/tricks.mp4` }]
            },
            {
              label: 'ACT 2',
              title: 'One-leg ramp',
              detail: 'One wheel climbs a 20 cm ramp while the other stays on the ground. One leg folds as the other stretches, so the body stays level.',
              stat: { value: '0.3°', label: 'most the body tilted sideways' },
              media: [{ type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/daredevil_bot/ramp.mp4` }]
            },
            {
              label: 'ACT 3',
              title: 'Step jump and backflip',
              detail: 'It jumps onto a 45 cm step, rides across it and backflips off the far edge, landing on its wheels. The flip is shown in slow motion.',
              stat: { value: '24 of 24', label: 'landings of each jump, with small random changes to the approach' },
              media: [{ type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/daredevil_bot/flip.mp4` }]
            },
            {
              label: 'ACT 4',
              title: 'Bends and a banked wall',
              detail: 'It takes the bends at full speed, both ways, then rides a wall banked at 38°.',
              stat: { value: '23 km/h', label: 'top speed, leaning up to 45°' },
              media: [{ type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/daredevil_bot/bends.mp4` }]
            }
          ]
        },

        { type: 'heading', content: 'How it works', level: 2 },
        { type: 'list', items: [
          'Balance: the robot is a stick standing on wheels. To speed up, it first leans forwards, then drives to stay under itself. The balance gains come from an LQR controller, worked out for each leg length.',
          'Ramp: each leg acts as a spring that changes length by itself, and the two work against each other to keep the body level.',
          'Jumps: it crouches, pushes off, folds its legs and stretches them for the landing. Folding makes it spin faster, and in the air it trims its angle by speeding up or braking its wheels.',
          'Bends: it leans in until gravity and the turn cancel out. To start a lean it first steers slightly the wrong way, as a motorbike rider does. Until it did that, it kept falling when it switched from one side to the other.'
        ] },

        { type: 'heading', content: 'Learning the jumps', level: 2 },
        { type: 'text', content: 'The step jump and the backflip came from practice: the program tried hundreds of versions of each, kept the best and searched again near those. A front flip got 448 tries and never landed, so the show has a backflip.' },

        { type: 'heading', content: 'What breaks it', level: 2 },
        { type: 'text', content: 'I made the show harder, without telling the robot, until it fell:' },
        { type: 'list', items: [
          'A body 10% heavier is fine. At 20%, it falls on the backflip.',
          'With tyre grip down to 0.9 it finishes. At 0.8, it falls in the bends.',
          'Motors 10% weaker are enough. At 20% weaker, it does not make it up the step.',
          'A tilt sensor that is off by about 1° does not stop it.'
        ] },

        { type: 'heading', content: 'What it leaves out', level: 2 },
        { type: 'list', items: [
          'It knows the track in advance and does not see it.',
          'It feels its tilt, joints and position exactly, with no delay. Real sensors would be harder.',
          'Motors reach their torque at once and at any speed, and the gears have no play.',
          'It cannot stand up again after a fall.'
        ] },

        { type: 'heading', content: 'Try it', level: 2 },
        { type: 'text', content: 'It runs in Python, and a new show starts each time one ends. The guide, code and full video are on GitHub: https://github.com/KD-27/daredevil-bot' }
      ]
    },

    // =====================================================================
    // Table Tennis Bots - simulated robots that pass, swap and play squash
    // =====================================================================
    {
      id: 'table-tennis-bots',
      title: 'Table Tennis Bots',
      subtitle: 'Simulated robots that pass a ball through the air, survive your attacks, and play squash against each other',
      icon: 'Bot',
      category: 'project',
      coverImage: `${import.meta.env.BASE_URL}thought_lab/table_tennis_bots/cover.webp`,
      liveLink: { href: 'https://github.com/KD-27/table-tennis-bots', label: 'View on GitHub' },
      introduction: "What does it take for two robots to keep a table tennis ball in the air? Each of mine has a four-wheel swerve base, a 6-joint arm and a bat, and nothing moves the ball except gravity, air drag and whatever it hits. It began as two robots and one ball, and ended with four robots under attack from my keyboard and a squash match.",
      tags: ['MuJoCo', 'FreeCAD', 'Python', 'Swerve Drive', '6-Joint Arm', 'Simulation', 'Claude'],
      status: 'published',
      publishedDate: 'December 2026',
      readTime: '5 min read',
      contentBlocks: [
        { type: 'callout', variant: 'info', content: 'This is a simulation project. Everything was designed and tested in simulation, and no robot has been built.' },
        { type: 'text', content: 'I built it with Claude (Opus 5.6) as a collaborator. The robot is drawn in FreeCAD and simulated in MuJoCo, and both read their sizes from the same file, so the drawing and the physics always agree.' },

        { type: 'heading', content: 'Four games', level: 2 },
        {
          type: 'timeline',
          entries: [
            {
              label: 'VERSION 1',
              title: 'Two robots, one ball',
              detail: 'The robots pass one ball back and forth. Each pass is aimed up to 0.3 m to either side, so the bases have to drive and turn to reach it while the arms swing.',
              stat: { value: '220', label: 'passes from 10 random starts, no drops' },
              media: [{ type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/table_tennis_bots/rally.mp4` }]
            },
            {
              label: 'VERSION 2',
              title: 'Four robots that swap places',
              detail: 'Two pairs keep two balls up. After each of their hits, the two robots on the left change places and play each other\'s ball.',
              stat: { value: '90', label: 'swaps without a drop or a collision' },
              media: [{ type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/table_tennis_bots/swap.mp4` }]
            },
            {
              label: 'VERSION 3',
              title: 'Chaos mode',
              detail: 'Four robots in a circle pass at random, spin, hit high lobs and swap places. Nothing is scripted. You are the villain: from the keyboard you can shove robots, blow wind, smack balls and throw in extra ones.',
              stat: { value: '316', label: 'hits in calm play, no drops' },
              media: [{ type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/table_tennis_bots/chaos.mp4` }]
            },
            {
              label: 'VERSION 4',
              title: 'Squash',
              detail: 'Two robots, one wall, first to 5 points. This time each one tries to make the other miss.',
              stat: { value: '9 of 10', label: 'matches won by picking shots over hitting at random' },
              media: [{ type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/table_tennis_bots/squash.mp4` }]
            }
          ]
        },

        { type: 'heading', content: 'How a pass works', level: 2 },
        { type: 'list', ordered: true, items: [
          "A filter works out the ball's path from 250 position readings a second, each off by about 2 mm.",
          'The receiver predicts where the ball will fall to hitting height, and works out the bat angle and speed that send it back.',
          'The base drives there while the arm brings the bat to that point at that moment.',
          "After each hit, the robot compares the ball's path with its plan and corrects the next one."
        ] },

        { type: 'heading', content: 'How a robot picks a squash shot', level: 2 },
        { type: 'text', content: 'Before each hit, a robot imagines 315 shots. For each one it works out the bounces off the wall and floor, and drops the ones that are unsafe or that its arm cannot play. Then it plays the shot that leaves the other robot the least time to get there. All 10 test matches had a winner, with 4.8 hits per rally on average.' },

        { type: 'heading', content: 'What breaks them', level: 2 },
        { type: 'text', content: 'I made each game harder until it failed, because the limits say more than the clean runs:' },
        { type: 'list', items: [
          'Passes 0.8 m to the side are sometimes missed. Up to 0.5 m, none were.',
          'Swapping places in under 1.2 seconds tips the robots over.',
          'A random attack every second for 10 seconds caused 10 drops and 2 falls across three games. From 3 seconds after the attacks stopped, there were none.'
        ] },
        { type: 'text', content: 'Attacking them also showed three faults, now fixed: they tipped over, they learned bad aim from balls I had smacked, and they played on with a twisted arm.' },

        { type: 'heading', content: 'What it leaves out', level: 2 },
        { type: 'list', items: [
          'The robots know their own position exactly, and the ball readings have no delay. Real cameras would be harder.',
          'Motors reach their torque at once and the gears have no play.',
          "Spin changes the bounces in squash, but doesn't bend the ball's flight.",
          'The robot parts are solid shapes, with no motors, bearings or wiring inside, so they cannot be built from these files yet.'
        ] },

        { type: 'heading', content: 'Try it', level: 2 },
        { type: 'text', content: 'It runs in Python, and you can watch each game live or play the villain yourself. The guide, code and full-quality videos are on GitHub: https://github.com/KD-27/table-tennis-bots' }
      ]
    },

    // =====================================================================
    // DIY Drone - open-source indoor drone, designed and simulated
    // =====================================================================
    {
      id: 'diy-drone',
      title: 'DIY Drone',
      subtitle: 'An open-source indoor drone that explores without GPS, finds a marker and flies itself home, in simulation',
      icon: 'Plane',
      category: 'project',
      coverImage: `${import.meta.env.BASE_URL}thought_lab/diy_drone/cover.webp`,
      liveLink: { href: 'https://github.com/KD-27/diy-drone', label: 'View on GitHub' },
      introduction: "A 250 mm drone designed from scratch: the frame, three circuit boards and the software that decides where to fly. In simulation it takes off in a room it has never seen, draws its own map, finds a printed marker, then flies home and lands, all without GPS.",
      tags: ['ArduPilot', 'MuJoCo', 'KiCad', 'FreeCAD', 'Python', 'Autonomous Navigation', 'Open Source', 'Claude'],
      status: 'published',
      publishedDate: 'December 2026',
      readTime: '5 min read',
      contentBlocks: [
        { type: 'callout', variant: 'info', content: "Designed and simulated, not built or flight-tested. The program that reads the real sensors on the drone isn't written yet." },
        { type: 'text', content: 'I built it with Claude (Opus 5.6) as a collaborator. Every design file is free and open.' },
        { type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/diy_drone/film.mp4`, caption: 'The whole project in 76 seconds: the design, the boards and the simulated flights' },

        { type: 'heading', content: 'At a glance', level: 2 },
        { type: 'list', items: [
          '250 mm from motor to motor, with 5-inch propellers inside guards.',
          '617 g at take-off (calculated), and about 10 minutes of hover (estimated).',
          'About $596 in parts for one drone (estimated).',
          'Sees with a 360° laser scanner, a forward depth sensor, a camera, and a flow and height sensor underneath.',
          'A Raspberry Pi Zero 2 W decides where to go, and ArduPilot keeps it flying. A pilot can take over by radio at any moment.'
        ] },

        { type: 'heading', content: 'A frame that grew like a tree', level: 2 },
        { type: 'text', content: 'I compared four organic shapes and chose this one: thin branches split, join again and hold every part in place. It prints in one piece. Every bought part was modelled to size first, so fit, balance and strength were checked before any board was drawn. The propeller guards are two woven vines, 11.4 g each.' },
        { type: 'gallery', images: [
          { src: `${import.meta.env.BASE_URL}thought_lab/diy_drone/frame.webp`, caption: 'The bare frame' },
          { src: `${import.meta.env.BASE_URL}thought_lab/diy_drone/guard.webp`, caption: 'A propeller inside its vine guard' },
          { src: `${import.meta.env.BASE_URL}thought_lab/diy_drone/stack.webp`, caption: 'Boards stacked under the laser scanner' }
        ] },

        { type: 'heading', content: 'Three circuit boards', level: 2 },
        { type: 'text', content: "All three were designed in KiCad for this drone and pass its electrical and layout checks. ArduPilot compiles for the flight controller." },
        { type: 'list', items: [
          'Flight controller (38 × 38 mm, 4 layers): runs ArduPilot on an STM32H743 and keeps the drone level.',
          'Motor drivers (42 × 42 mm, 6 layers): drives four motors, up to 56 A in total in short bursts.',
          'Power and sensors (65 × 30 mm, 4 layers): powers and connects the Raspberry Pi and the sensors.'
        ] },
        { type: 'gallery', contain: true, images: [
          { src: `${import.meta.env.BASE_URL}thought_lab/diy_drone/board_a.webp`, caption: 'Flight controller' },
          { src: `${import.meta.env.BASE_URL}thought_lab/diy_drone/board_b.webp`, caption: 'Motor drivers' },
          { src: `${import.meta.env.BASE_URL}thought_lab/diy_drone/board_c.webp`, caption: 'Power and sensors' }
        ] },

        { type: 'heading', content: 'How it flies itself', level: 2 },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/diy_drone/how-it-works.webp`, caption: 'The Raspberry Pi decides where to go ten times a second, and the flight controller keeps the drone in the air' },
        { type: 'list', ordered: true, items: [
          'Look around: it turns once on the spot and starts its map.',
          'Explore: it flies to the nearest edge of what it knows, keeping clear of anything it sees.',
          'Find the marker: three camera sightings must agree before it counts.',
          'Go home: it plans a route back through its own map and lands.'
        ] },

        { type: 'heading', content: 'Results, all in simulation', level: 2 },
        { type: 'list', items: [
          '30 of 30 random rooms passed: marker found, back home, nothing touched.',
          'With no marker to find, it mapped at least 99.8% of the floor in 3 of 3 rooms.',
          "It stayed at least 45 cm from a table, a lamp and a chair that the flat scanner can't see. Without the forward depth sensor, it hit the lamp.",
          'It held its place within 9 cm for 20 seconds in light wind, without GPS.'
        ] },
        { type: 'text', content: 'An earlier version failed room 5 because the drone waited forever in a doorway. I fixed that, then flew all 30 rooms again with the same code.' },

        { type: 'heading', content: "What isn't proven yet", level: 2 },
        { type: 'list', items: [
          "Vibration, and the drone's own air bouncing off walls and the floor, are not simulated.",
          'Motor thrust is calculated from a test of a similar motor, not measured.',
          'The room missions have no wind.',
          'The motor driver board can only hold full throttle in bursts, by calculation. It needs checking on a real board.'
        ] },

        { type: 'heading', content: 'Try it', level: 2 },
        { type: 'text', content: 'The simulation runs on an ordinary Windows laptop, and you can fly the drone yourself with the keyboard. Code, CAD, boards and the build guide: https://github.com/KD-27/diy-drone' }
      ]
    },

    // =====================================================================
    // DIY Motor - closed-loop brushless motor, designed and simulated.
    // The GitHub repo is private, so nothing here links to it.
    // =====================================================================
    {
      id: 'diy-motor',
      title: 'DIY Motor',
      subtitle: 'A closed-loop brushless motor designed from scratch: magnets, encoder, driver board and control code',
      icon: 'Cog',
      category: 'project',
      coverImage: `${import.meta.env.BASE_URL}thought_lab/diy_motor/cover.webp`,
      introduction: "Robots are full of motors that somebody else designed. I wanted to understand one all the way down, so I designed my own: the magnetics, the mechanics, a driver board with a built-in encoder, and the firmware that holds torque, speed and position.",
      tags: ['FEMM', 'FreeCAD', 'KiCad', 'MuJoCo', 'Field-Oriented Control', 'STM32', 'C', 'Claude'],
      status: 'published',
      publishedDate: 'December 2026',
      readTime: '5 min read',
      contentBlocks: [
        { type: 'callout', variant: 'info', content: 'This is a simulation project. Everything was designed and tested in simulation, and the motor has not been built.' },
        { type: 'text', content: 'I built it with Claude (Opus 5.6) as a collaborator.' },
        { type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/diy_motor/film.mp4`, caption: 'From specification to closed-loop control in 103 seconds' },

        { type: 'heading', content: 'At a glance', level: 2 },
        { type: 'list', items: [
          'Brushless outrunner with 12 slots and 14 magnets, 60 mm across and 58 mm long.',
          '0.33 Nm of continuous torque with no heatsink, and 0.52 Nm when mounted on metal.',
          '24 V supply, about 2,900 rpm with no load.',
          '441 g, calculated, without the electronic parts.',
          '14-bit magnetic encoder and driver on one round board at the back.'
        ] },

        { type: 'heading', content: 'Starting with the magnetic field', level: 2 },
        { type: 'text', content: "The core, magnets and winding came first, in FEMM. Torque worked out separately from the magnet flux agrees with FEMM's own figure to within 0.1% at 5 A. A heat model then set the limits: at 5 A the motor can run all day in still air, but at 8 A it has to be mounted on metal." },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/diy_motor/magnetics.webp`, caption: 'The simulated magnetic field at 5 A' },

        { type: 'heading', content: 'Every part, drawn by a script', level: 2 },
        { type: 'text', content: 'The FreeCAD model takes its sizes straight from the magnetic design, so the two always agree. A script checks that nothing overlaps, and a strength check gives the shaft a safety factor of 4.6 at three times the 8 A torque.' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/diy_motor/exploded.webp`, caption: 'Every part, spread out along the shaft' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/diy_motor/cutaway.webp`, caption: 'Cut open: coils, bearings, the encoder magnet and the driver board' },

        { type: 'heading', content: 'A driver board you can swap', level: 2 },
        { type: 'text', content: "The board is 53 mm across with 6 layers of copper. The motor wires end on threaded posts, so a burnt board comes off with a screwdriver and no soldering. It passes KiCad's electrical and layout checks." },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/diy_motor/board.webp`, caption: 'Left: the side facing the motor, with the encoder in the centre. Right: the side facing the cover' },
        { type: 'text', content: 'Passing those checks was not enough. A design review still found real problems:' },
        { type: 'list', items: [
          'Current readings were up to 15% high on one phase, because the sense lines joined the ground copper in the wrong place. After the fix, all three are within 1.4%.',
          'The board ran too hot. Raised lands in the cover with soft thermal pads brought its hottest point at 8 A from about 130 °C down to 105 °C.',
          'Five parts were rated only to 85 °C, next to a motor base that can reach 101 °C. They are now 125 °C versions.'
        ] },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/diy_motor/heat.webp`, caption: 'Simulated board temperature, without and with thermal pads' },

        { type: 'heading', content: 'Closing the loop', level: 2 },
        { type: 'text', content: "The firmware runs field-oriented control 20,000 times a second. The control code touches no hardware, so the same file runs on the board's processor and in the MuJoCo simulation, where it sees only raw sensor counts with noise, delay and offsets included. It passes 30 tests." },
        { type: 'list', items: [
          'Torque step to 0.33 Nm: 90% reached in 0.3 ms.',
          'Speed step to 1,910 rpm: 65 ms, with 0.5% overshoot.',
          'Sudden 0.3 Nm load at that speed: slows by 90 rpm and recovers in 13 ms.',
          'Position: within 0.32° in the worst of 8 simulated motors, each with its own random sensor errors.'
        ] },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/diy_motor/closed_loop.webp`, caption: 'Torque, speed and position steps, load changes, and position error across 8 simulated motors' },

        { type: 'heading', content: 'What it leaves out', level: 2 },
        { type: 'list', items: [
          "The magnetic simulation is 2D, so a real motor's torque would be a little lower.",
          'Cooling figures are typical values, not measurements. With half the assumed cooling, 5 A would be too much and the limit drops to 4.5 A.',
          'The firmware has run in a processor emulator, not on a real chip.',
          'Manufacturing tolerances are not included.'
        ] }
      ]
    },

    // =====================================================================
    // Games - browser card games (games.kd27.dev). Was the 'omi' article.
    // New game: add its heading, picture and text under "The games", then update the
    // subtitle, introduction and cover (public/thought_lab/games/).
    // =====================================================================
    {
      id: 'games',
      title: 'Games',
      subtitle: 'Free 3D card games you can play in your browser: Omi, Spades and Call Break',
      icon: 'Gamepad2',
      category: 'project',
      coverImage: `${import.meta.env.BASE_URL}thought_lab/games/cover.webp`,
      liveLink: { href: 'https://games.kd27.dev', label: 'Play the games' },
      introduction: "It started with Omi (ඕමි), the card game every Sri Lankan has played at some point: at home, in the office break room, on a long bus trip. I wanted a version that feels like sitting at a real table, opens from a WhatsApp link and lets you grab three friends for a quick game. Then the same table turned out to work for other card games, so now there are three, and more are on the way.",
      tags: ['Game', 'Three.js', 'Cloudflare', 'Multiplayer', 'Monte Carlo bots', 'Claude'],
      status: 'published',
      publishedDate: 'December 2026',
      readTime: '6 min read',
      contentBlocks: [
        { type: 'callout', variant: 'tip', content: 'Play them all here, free, with no download and no sign-up: https://games.kd27.dev' },
        { type: 'text', content: 'I built them pair-programming with Claude. This post covers what each game is and how they work under the hood.' },

        { type: 'heading', content: 'The games', level: 2 },

        { type: 'heading', content: 'Omi (ඕමි)', level: 3 },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/games/omi.webp`, alt: 'Omi on a green 3D card table' },
        { type: 'text', content: "Sri Lanka's favourite: two teams of two, 32 cards, eight tricks a hand, and a lot of shouting when someone goes for කපෝති. It has the real rules, including the regional ones: calling trumps from the first 4 cards, Half Court and Full Court, සෙපොරු and රෙපොරු draws, and යටින් අදිනවා (Yatin adinawa) when cutting. Pick a game length from 5 to 10 කැටකොළ, so a quick 5 fits in a lunch break." },
        { type: 'text', content: 'Play Omi: https://omi.kd27.dev' },

        { type: 'heading', content: 'Spades', level: 3 },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/games/spades.webp`, alt: 'Spades on a blue 3D card table' },
        { type: 'text', content: 'The American classic, in two teams of two. Bid your tricks, watch your bags, and go Nil if you dare. Every hand ends with a clear breakdown of the points, and games run to 250, 300 or 500.' },
        { type: 'text', content: 'Play Spades: https://spades.kd27.dev' },

        { type: 'heading', content: 'Call Break', level: 3 },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/games/callbreak.webp`, alt: 'Call Break on a red 3D card table' },
        { type: 'text', content: "A favourite in Nepal and India, and everyone plays for themselves. Call how many tricks you'll win, beat the highest card when you can, and remember that spades are always trump. The highest total after 5 rounds wins. You can set the bots to easy, normal or hard." },
        { type: 'text', content: 'Play Call Break: https://callbreak.kd27.dev' },

        { type: 'heading', content: "How they're built", level: 2 },
        { type: 'text', content: 'All three share the same design: a 3D table, bots that play fair, and a server that runs the online tables. Only the rules, the scoring and the look change from game to game.' },

        { type: 'heading', content: 'The table: Three.js', level: 3 },
        { type: 'text', content: "The table, cards and animations are plain JavaScript with Three.js. There's no game engine and no build step. Each card is a small 3D object that can flip, fan and slide. The interface (scoreboards, prompts, the move clock) sits on top as ordinary HTML, so it stays sharp on phones." },

        { type: 'heading', content: 'The bots: they play fair', level: 3 },
        { type: 'text', content: "I wanted bots that play well without cheating, so they never see anyone else's cards. Each bot uses Perfect Information Monte Carlo (PIMC):" },
        { type: 'list', ordered: true, items: [
          'It keeps track of what it legally knows: its own hand, every card played, and which suits each player has run out of.',
          'It deals the unseen cards to the other players at random, dozens of times, but only in ways that fit what it knows.',
          'For each card it could play, it plays the rest of the hand out quickly on each of those imagined deals.',
          "It plays the card with the best average result, counted in that game's own points, not just tricks."
        ] },
        { type: 'text', content: 'The same idea drives the bidding: trump calls and කපෝති in Omi, bids in Spades and calls in Call Break. To tune the Omi bots, I ran thousands of bot-against-bot hands and kept only the changes that actually helped.' },

        { type: 'heading', content: 'Multiplayer: the server runs the game', level: 3 },
        { type: 'text', content: "I didn't want a design where one player's browser runs the game, because that player could peek at everyone's cards. Instead, every online table is a Cloudflare Durable Object, a small stateful server that:" },
        { type: 'list', items: [
          'shuffles, deals, checks every move and runs the bots for empty seats;',
          'sends each player only what that player is allowed to see, so the other hands never reach your phone;',
          'runs the same rules-and-bots code as the single-player game.'
        ] },
        { type: 'text', content: 'Some details that made it feel solid:' },
        { type: 'list', items: [
          'Create a table, share the link and start. Bots take the empty seats.',
          'You get 30 seconds for a move. If time runs out, a bot makes that one move for you.',
          'If you lose your connection, your seat is held for 30 seconds so you can come back.',
          "Emoji reactions only, no chat, so partners can't signal their cards."
        ] },

        { type: 'heading', content: 'Hosting: almost free', level: 3 },
        { type: 'list', items: [
          'Game websites: Cloudflare Pages (free)',
          'Online tables: Cloudflare Workers + Durable Objects (free at this size)',
          'Feedback box: Supabase, insert-only (free)',
          'Domain: kd27.dev (about $8 for the first year), with each game on its own subdomain'
        ] },
        { type: 'text', content: 'Every push to GitHub redeploys both the website and the table server automatically.' },

        { type: 'heading', content: 'Things I learned', level: 2 },
        { type: 'list', items: [
          'Card games are mostly about hidden information. Fair bots and a cheat-proof server both come down to the same question: who is allowed to know what, and when.',
          '"Feel" is in the small things: tapping the pack exactly where you want to cut, or a clock draining next to your friend\'s name.',
          'Real rules are regional. Players can send me how they play from inside each game, and that decides which rule options to add next.'
        ] },

        { type: 'callout', variant: 'tip', content: 'Find a bug, or play by different rules? Use the feedback button inside any game. I read every one. https://games.kd27.dev' }
      ]
    },

    // =====================================================================
    // SDIS - rule-based expert system for swallowing difficulty screening
    // =====================================================================
    {
      id: 'swallowing-expert-system',
      title: 'Swallowing Difficulty Identification System',
      subtitle: 'A rule-based expert system that screens adults for swallowing difficulty and explains every result',
      icon: 'Stethoscope',
      category: 'project',
      coverImage: `${import.meta.env.BASE_URL}thought_lab/expert_system/cover.webp`,
      introduction: "Dysphagia, difficulty moving food, drink or saliva from the mouth to the stomach, is common in older adults and people with neurological conditions, and reaching a speech pathologist can be slow, especially outside the cities. SDIS is a screening tool a person can complete about themselves. It asks 29 questions, records 4 medical conditions and applies 31 rules to reach one of six outcomes, from \"Call 000 now\" to \"No swallowing difficulty identified\". There is no machine learning in it: it is a classic expert system, a knowledge base of IF–THEN rules and a forward-chaining inference engine, so every result can be traced back to the answers that produced it. I built it over seven weekly iterations with Claude as a collaborator, and it runs as a single offline HTML file.",
      tags: ['Expert Systems', 'Forward Chaining', 'Explainable AI', 'Healthcare', 'Rule-Based Reasoning', 'JavaScript', 'Claude'],
      status: 'published',
      publishedDate: 'October 2026',
      readTime: '9 min read',
      contentBlocks: [
        { type: 'heading', content: 'Why an Expert System', level: 2 },
        { type: 'text', content: "Existing swallowing screens give an observation, a pass or fail, or a score against a cut-off. None of them tells the person or their clinician why. For a screening decision that sends someone to, or away from, a speech pathologist, the reasoning has to be visible. That ruled out a trained model explained after the fact, and pointed straight at the oldest form of AI: production rules, where the knowledge is written down and the explanation is simply the list of rules that fired." },
        { type: 'quote', content: "The rules named in the explanation are the rules that produced the result. The explanation is faithful by construction, not a guess about a black box." },
        { type: 'text', content: "Rule-based systems lost ground to machine learning wherever data is plentiful. They are still a good fit when the knowledge already exists in written guidance, labelled data is scarce, and the people responsible for the decision need to read the reasoning. Screening from a validated questionnaire meets all three." },

        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/expert_system/verdict.webp`, caption: 'A finished screen: the outcome, and the plain-language reasons from the rules that fired' },

        { type: 'divider' },

        { type: 'heading', content: 'Where the Knowledge Comes From', level: 2 },
        { type: 'text', content: "Expert systems are usually built by interviewing an expert, which Feigenbaum famously called the knowledge acquisition bottleneck. I reversed the order: the knowledge base was built first from published sources, and clinical review comes afterwards. That way every rule carries a source string a reviewer can check, instead of relying on anyone's memory of an interview." },
        {
          type: 'list',
          items: [
            'Sydney Swallow Questionnaire (SSQ) — the 17-item validated self-report instrument the swallowing questions are adapted from, and its normative study, which set 234 as the upper limit of normal.',
            'ASHA Adult Dysphagia Practice Portal — the signs of dysphagia, the risk conditions, and the principle that signs should be weighed together rather than one at a time.',
            'MedlinePlus — the emergency question and the reflux-related symptoms.'
          ]
        },
        { type: 'text', content: "Where no source gave a usable answer, such as a threshold for a single question, I made a judgement and marked it PROVISIONAL in the tool itself. There are 24 such items: the total score, three subscores and 20 rules. Together they form a defined list for a speech pathologist to confirm, revise or remove, rather than a request to endorse the whole system." },

        { type: 'divider' },

        { type: 'heading', content: 'How It Reasons', level: 2 },
        {
          type: 'flow',
          steps: [
            { title: 'Ask', detail: '1 safety question, 16 swallowing items adapted from the SSQ, 10 further signs, and 2 on medication and teeth, one per screen. 4 medical conditions are answered on the details page.', icon: 'ClipboardList', phase: 'KNOWLEDGE', tools: ['29 questions', '4 conditions'] },
            { title: 'Store', detail: 'Numbers go into a values store, everything else into a facts set. Nothing is ever stored as false: answering "no" asserts no_voice_change, so a missing fact always means "not answered".', icon: 'Database', phase: 'KNOWLEDGE', tools: ['values', 'facts'] },
            { title: 'Derive', detail: 'Each item is weighted to 0–100, giving a total out of 1600 and three subscores. Derivation is all or nothing: a partial total would look like a low score and give false reassurance.', icon: 'Calculator', phase: 'KNOWLEDGE', tools: ['total', '3 subscores'] },
            { title: 'Infer', detail: 'Forward chaining: fire every eligible rule, add its conclusion to the facts, and repeat until a full pass fires nothing new. No conflict resolution, and each rule fires at most once.', icon: 'Repeat', phase: 'REASONING', tools: ['31 rules', 'fixed point'], note: '"Not breathing properly" stops the screen at once → Call 000' },
            { title: 'Decide', detail: 'After inference, the six outcomes are ranked by severity and the most serious one proposed by any fired rule wins. Every rule that proposed it becomes a reason.', icon: 'ListOrdered', phase: 'REASONING', tools: ['severity ladder'] },
            { title: 'Explain', detail: 'The report walks back through the chain of fired rules to the person\'s own answers, and a second view shows all 31 rules with every condition ticked or crossed.', icon: 'MessageSquareText', phase: 'EXPLANATION', tools: ['rule trace', 'sources'] }
          ],
          outputs: [
            { label: 'Outcome', detail: '1 of 6, ranked', icon: 'ShieldAlert' },
            { label: 'Reasons', detail: 'from fired rules', icon: 'MessageSquareText' },
            { label: 'Rule trace', detail: 'all 31 evaluated', icon: 'ListOrdered' },
            { label: 'PDF report', detail: 'with review box', icon: 'FileDown' }
          ],
          caption: 'From answers to an explained result, entirely in the browser'
        },

        { type: 'heading', content: 'Four Operators, 31 Rules', level: 3 },
        { type: 'text', content: "Every rule condition is built from just four operators. Fact tests whether a fact is present. AtLeast and AtMost compare a raw or derived value against a threshold. CountAtLeast counts how many items in a list are satisfied, which is how the ASHA principle of weighing signs together is encoded: R09 fires when 3 of the 5 airway items reach 3. Missing data always makes a condition false, never true and never an error." },
        { type: 'text', content: "Several rules often feed one shared fact that a single downstream rule turns into an outcome. Five different rules can each assert elevated_airway_risk from different evidence, and none of them refers the person on its own. R11 then turns that fact into a speech pathology referral, however it was reached. That funnel keeps the referral logic in one place." },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/expert_system/cycles.webp`, caption: 'The inference sequence for the worked case: cycle 1 asserts the intermediate findings, cycle 2 turns them into referrals' },

        { type: 'heading', content: 'Six Outcomes', level: 3 },
        {
          type: 'list',
          ordered: true,
          items: [
            'EMERGENCY — Call 000 now',
            'REFER_URGENT — Speak to a health professional today',
            'REFER_SLP — Ask for a speech pathology assessment',
            'REFER_GP — Talk to your doctor about these symptoms',
            'RESCREEN — Nothing needing a referral right now',
            'NO_ACTION — No swallowing difficulty identified'
          ]
        },
        { type: 'text', content: "The outcome is chosen after inference, not during it. Other findings above a rescreen are still reported, so a GP referral isn't lost when a speech pathology referral takes precedence." },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/expert_system/emergency.webp`, caption: 'Answering "no" to "Are you breathing properly right now?" ends the screen immediately' },

        { type: 'divider' },

        { type: 'heading', content: 'The Journey: Seven Weeks', level: 2 },
        { type: 'text', content: "The tool was built in weekly increments, each one shown at a weekly review. Throughout, the knowledge base and the engine stayed separate, so growing the knowledge never meant touching the reasoning." },
        {
          type: 'timeline',
          entries: [
            {
              label: 'WEEK 1',
              title: 'Prove the engine on a toy domain',
              detail: "Before any clinical content, a small expert system that diagnoses why a car won't start, with a live architecture diagram, a goal-driven mode that only asks what it needs, and a trace of every rule it matches. The footer says it plainly: the engine does not know what a car is.",
              stat: { value: '6', label: 'rules, car diagnosis' },
              added: ['Forward chaining', 'Goal-driven mode', 'Live trace', 'Explanation module'],
              media: [{ type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/expert_system/week1_engine.webp`, caption: 'Week 1 — watching the engine reason, mid-consultation' }]
            },
            {
              label: 'WEEK 2',
              title: 'Reasoning over a scaled questionnaire',
              detail: 'The car rules were swapped for 8 swallowing questions and 10 rules. This introduced the split between numeric values and boolean facts, all-or-nothing derivation, and an explanation that walks each conclusion back to the answer behind it.',
              stat: { value: '8 / 10', label: 'questions / rules' },
              added: ['values vs facts', 'Weighted scores', 'Airway subscore'],
              media: [{ type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/expert_system/week2_ssq.webp`, caption: 'Week 2 — the same engine, now reasoning over swallowing answers' }]
            },
            {
              label: 'WEEKS 3–5',
              title: 'The full questionnaire and a real interface',
              detail: 'The full 17-item SSQ with its real maximum of 1700 and the published limit of 234, so every threshold shown was the real one. Then the knowledge base grew to 36 questions and 29 rules, with a one-question-per-screen interface and a downloadable PDF report.',
              stat: { value: '36 / 29', label: 'questions / rules' },
              added: ['Full SSQ', 'Clinical red flags', 'PDF report', 'Draft recovery']
            },
            {
              label: 'WEEK 7',
              title: 'Version 5, after review',
              detail: 'The questions were reviewed and reworked for a better flow: five removed, four moved to the details page, two added, and "not applicable" answers with scaling. Rules went to 31, and the whole change was verified against 48,000 random patients.',
              stat: { value: '29 / 31', label: 'questions / rules' },
              added: ['Not applicable answers', 'Vomiting rule', 'Conditions on details page'],
              media: [{ type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/expert_system/question.webp`, caption: 'Version 5 — one question per screen, keyboard shortcuts for every answer' }]
            }
          ]
        },

        { type: 'divider' },

        { type: 'heading', content: 'A Session, Start to Finish', level: 2 },
        { type: 'text', content: "A session has three stages. Details and the four medical conditions are entered first, and the screen won't start without a name, a valid date of birth and an answer to every condition. The questions are then answered one per screen. Finally a report is produced. Nothing is ever sent anywhere: an unfinished session is kept on the device so a refresh doesn't lose it, and it is deleted the moment the report is produced. The patient below is invented." },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/expert_system/intake.webp`, caption: 'Details and medical conditions — head and neck cancer is highlighted because it directly affects swallowing' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/expert_system/scores.webp`, caption: 'Scores — every score derived from the project\'s own thresholds carries a PROVISIONAL badge' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/expert_system/explain.webp`, caption: '"How this result was reached" — the rules that carried the outcome, the intermediate findings behind them, and the source of each' },

        { type: 'heading', content: 'Rule Evaluation: Reasoning You Can Inspect', level: 3 },
        { type: 'text', content: "The second tab is the main evidence that the reasoning can be inspected rather than taken on trust. It lists all 31 rules, including the ones that didn't fire, with every condition evaluated against the actual value tested. If a clinician disagrees with a result, they can point at the exact rule and threshold responsible and challenge that piece of knowledge, instead of rejecting the whole tool." },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/expert_system/rules.webp`, caption: 'Each rule with its conditions ticked or crossed, the fact it concludes, the outcome it proposes, and its source' },

        { type: 'divider' },

        { type: 'heading', content: 'Verification', level: 2 },
        {
          type: 'list',
          items: [
            '48,000 random patients compared against the previous version, with the differences predicted in advance. Fired rules matched the prediction for all 48,000.',
            '40,000 random version-5 patients: all 31 rules fired at least once and all six outcomes were reached.',
            '21 cases worked out by hand to reach every branch, including the borderline band, the age boundary at 65 and score scaling with not-applicable answers. All 21 matched.',
            'A consistency check over the knowledge base: no rule reads a fact that nothing asserts.',
            'Complete sessions driven in a headless browser, including an emergency stop, a refresh part-way through, and no network requests.',
            'The question and rule appendices of the documentation are generated from the code by script, so the docs cannot drift from the implementation.'
          ]
        },
        { type: 'callout', content: 'These checks test the logic, not clinical accuracy. The 24 provisional items are awaiting review by a speech pathologist, and accuracy will next be measured against case vignettes written by clinicians. Until then, SDIS is a transparent basis for clinical review, not a screening service.', variant: 'warning' },

        { type: 'heading', content: 'What I Learned', level: 2 },
        {
          type: 'list',
          items: [
            "Prove the engine before the domain. Week 1's car diagnoser had nothing to do with swallowing, and that was the point: once the engine was right, every later week was only knowledge.",
            'Never store "false". Giving every answer its own named fact means an unanswered question can never be mistaken for a "no", which matters a lot in a medical screen.',
            'Fire everything, decide at the end. Letting every eligible rule fire removes conflict resolution entirely, so rule order can never change the result.',
            'A faithful explanation is not automatically a good one. A trace through 31 rules is honest but long, so the report leads with plain-language reasons and keeps the full trace in its own tab.',
            'Mark your guesses. Labelling every unsourced threshold as provisional, right in the interface, turned a vague "please review this" into a list of 24 specific decisions.',
            'Working with Claude as a collaborator made a new, reviewable version every week realistic, from the interface and PDF report to the random-patient test harnesses.'
          ]
        },

        { type: 'callout', content: 'SDIS is a single HTML file with no dependencies on a server. It runs fully offline in any modern browser, and the PDF report includes a clinician review box on its first page.', variant: 'tip' }
      ]
    },

    // =====================================================================
    // Monthly Plan - self-help gamified daily discipline tracker
    // =====================================================================
    {
      id: 'monthly-plan',
      title: 'Monthly Plan',
      subtitle: 'A gamified daily discipline tracker, modeled on the "System" from Solo Leveling',
      icon: 'Trophy',
      category: 'project',
      coverImage: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/calendar.webp`,
      introduction: "Monthly Plan is a single-page, offline daily discipline tracker built for exactly one user: me. Every day is a quest with assigned tasks, the day locks in at midnight, and failing a task costs points instead of just earning none. It's not a neutral habit checklist — the penalty is the point. It started in August 2026 as a calendar and a score, and daily use grew it into a journal, a finances drawer, deadlines, mind maps, a focus timer, a dark theme and a phone app that stays in sync with the laptop. It was designed and built end-to-end through iterative collaboration with Claude.",
      tags: ['Gamification', 'Self-Improvement', 'Habit Tracking', 'Claude', 'Local-First', 'Firebase', 'PWA'],
      status: 'published',
      publishedDate: 'October 2026',
      readTime: '8 min read',
      contentBlocks: [
        { type: 'heading', content: 'Why It Exists', level: 2 },
        { type: 'text', content: "Monthly Plan exists to keep one person honest about a daily routine — diet, gym, water, sleep, spending, and weight — by scoring each day and turning the run into a visible rank, level, and set of titles. It was built after the previous version's log was silently wiped by Chrome clearing local storage, so the whole architecture is designed around one hard rule: opening the app must never require a manual step, or the log goes cold and the habit dies with it." },

        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/calendar.webp`, caption: 'The main screen — sticky notes on the left, the month colored by score in the middle, deadlines and mind maps on the right, with the flip clock and Focus tile below' },

        { type: 'heading', content: 'How It Runs', level: 3 },
        {
          type: 'list',
          items: [
            'A launcher script starts a tiny stdlib-only Python server on localhost and opens the app full screen in its own dedicated Chrome app-window profile, isolated from normal browsing so clearing browser data can never touch it again.',
            'The laptop keeps the log in a JSON file, written atomically (temp file + replace) with a rolling backup copy. The server shuts itself down about 90 seconds after the window closes.',
            'Signed in with Google, every key of the log is also its own Firestore document. A change on one device reaches the other in a second or two, keys merge one by one, and the latest change to a day wins.',
            "If Python isn't available, the app falls back to a plain file:// page backed by localStorage, so it still works, just without durable file storage."
          ]
        },

        { type: 'divider' },

        { type: 'heading', content: 'The Day Sheet', level: 2 },
        { type: 'text', content: "Tapping any day opens its sheet: tasks grouped into All day / Morning / Afternoon / Evening / Night, with a live score bar against that day's maximum. Water is entered in millilitres and scored on a curve toward a 3.0 L target (bottle icons fill at 1 L each), and sleep is scored on a curve that gives full points inside 6–8 hours and falls off outside it. Ticking \"Went to gym\" swaps the morning tasks to their gym-day variants." },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/day-sheet.webp`, caption: 'Day sheet — every unticked task shows the points it will cost' },

        { type: 'heading', content: 'The Design Signature: Penalty-Based Scoring', level: 2 },
        { type: 'quote', content: "An unchecked task actively subtracts its weight rather than simply not adding — it mirrors a game system's daily quest penalty, not a forgiving habit tracker." },
        { type: 'text', content: "With the built-in tasks a day runs from −77 to +77, and gym days and rest days cap at the same total. Days land in three zones: Good (60+), Moderate (20–59) and Bad (below 20). Missing the weekly 4-session gym target docks that week's average by a flat 5 points, without touching or repainting any individual day's score." },
        { type: 'text', content: "A task added mid-run carries a start date. On days before it, it shows faded and doesn't count, so adding a task never rewrites past scores." },

        { type: 'heading', content: 'Rank and Level', level: 3 },
        { type: 'text', content: "Rank (E → D → C → B → A → S) is a rolling 7-day average that can rise or fall, with a 3-day confirmation before promotion and a 3-day grace period before demotion, so one great or one bad day can't whipsaw it. The top two ranks are gated: A needs full hygiene on 5 of the 7 days, and S needs all 7 plus last week's gym quota." },
        { type: 'text', content: "Level is the permanent record and never falls. XP is the sum of positive day scores, so a bad day earns nothing but takes nothing back. Nothing derived is stored anywhere — rank, level and titles are recomputed from the log on every load, so editing a past day correctly rewrites everything downstream." },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/rank.webp`, caption: 'Rank & Level drawer — the ladder, the gates on A and S, and how the rank has moved' },

        { type: 'heading', content: 'Titles Instead of Points', level: 3 },
        { type: 'text', content: "Weekly body-weight and daily spending are deliberately kept outside the score — logged, charted and totaled, but never penalized, because biology and money don't answer to willpower the way a checklist does. Each earns a title instead: weight climbs Unforged → Kindled → Tempered → Ironclad → Ascendant, and spending climbs Spendthrift → Steward → Warden → Ironpurse → Vaultkeeper." },

        { type: 'divider' },

        { type: 'heading', content: 'Analytics', level: 2 },
        { type: 'text', content: 'The Analytics view shows the stat tiles, the rank history, a daily score chart shaded by zone, the weekly average with the gym-quota table, a per-task breakdown of where the points actually go, weight progress toward the target, and hydration month by month.' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/analytics-overview.webp`, caption: 'Stat tiles, rank history and the daily score chart' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/analytics-weekly.webp`, caption: 'Weekly average — weeks under the gym quota lose 5 points' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/analytics-weight.webp`, caption: 'Where the points go, and weight progress toward the target' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/hydration.webp`, caption: 'Hydration — each month against the 3.0 L target' },

        { type: 'divider' },

        { type: 'heading', content: 'Everything Around the Score', level: 2 },
        { type: 'text', content: 'Daily use kept asking for more than a checklist. Each of these lives completely outside the score:' },
        {
          type: 'list',
          items: [
            'Journal — a spiral notepad that slides in from the right, one page per day with 14 ruled lines and a strip summarising the day. Pages curl as you turn them.',
            'Finances drawer — dated income, the credit card bill, a "Where it went" split, daily spending against the budget line, and a standing list of fixed deposits.',
            'Deadlines — a yellow rail of dated to-dos, soonest first, with "In N days" / "Due today" / "N days overdue". Nothing is ever deleted; completing or cancelling only changes the status.',
            'Mind maps — linked to a deadline, with tapered branches, tick circles that fade finished branches toward the centre, folding, drag-to-move, undo/redo and spring animation.',
            'Sticky notes — a light-orange rail of free-form notes with basic formatting, five colours and drag-to-reorder.',
            'Flip clock and Focus — a 24-hour flip clock that grows to full screen, and a Forest-style focus timer where every session grows a different generated tree.'
          ]
        },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/journal.webp`, caption: 'Journal — one page per day, saved as you type' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/finances.webp`, caption: 'Finances drawer — money stays apart from the daily score' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/mind-map.webp`, caption: 'Mind map linked to a deadline — finished branches fade toward the centre' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/focus.webp`, caption: 'Focus — drag the ring to set 10–120 minutes, then plant' },

        { type: 'divider' },

        { type: 'heading', content: 'Phone, Sync and Dark Mode', level: 2 },
        { type: 'text', content: 'Under 640 px wide the app turns into pages picked from a bar at the bottom: Today, Calendar, Notes, Deadlines and More. Hosted on GitHub Pages, it installs from Chrome as a full-screen app, and a service worker keeps an offline copy. Firestore keeps a copy on the device too, so the app opens without signal and sends queued changes once it is back online.' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/phone.webp`, caption: 'The phone layout — Today and Calendar' },
        { type: 'text', content: 'Settings hold the Google sign-in, your name, which parts are shown, data and backups, and the theme. Switching between light and dark spreads the new theme out in a circle from the button you pressed.' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/Monthly%20plan/dark-mode.webp`, caption: 'Dark theme' },

        { type: 'divider' },

        { type: 'heading', content: 'Data & Backups', level: 2 },
        {
          type: 'list',
          items: [
            'One log, two devices: the laptop file and the Firestore copy are kept in step, and each account can reach only its own folder.',
            'An automatic previous-copy backup is refreshed on every save.',
            'A damaged file is quarantined to its own timestamped file rather than silently discarded, and a file that is only locked for a moment by cloud sync or antivirus is retried, never overwritten.',
            'A linked CSV copy (optional, e.g. on Google Drive) serves as a portable, human-readable spare, with export and import as a fallback.'
          ]
        },

        { type: 'callout', content: 'The code is public on GitHub (KD-27/monthly-plan) under the MIT license — copy config.example.js to config.local.js to set your own tasks, points and targets. Visiting with ?demo=1 loads made-up sample data from a separate storage key, so the real log is never read or written while demoing. All the screenshots here come from demo mode.', variant: 'tip' }
      ]
    },

    // =====================================================================
    // Blunder Breakdown - automated chess YouTube channel pipeline
    // =====================================================================
    {
      id: 'blunder-breakdown',
      title: 'Blunder Breakdown',
      subtitle: 'One month of trying to run a YouTube chess channel on an automated video pipeline',
      icon: 'Clapperboard',
      category: 'project',
      coverImage: `${import.meta.env.BASE_URL}thought_lab/blunder_breakdown/cover.webp`,
      introduction: "Blunder Breakdown started as a simple question: could my own Lichess games become YouTube videos with almost no manual editing? Over about a month I built, with Claude as a pair programmer, a pipeline that fetches my games, uses Stockfish to find the most dramatic mistake, writes and voices a narration, renders the board animation, and outputs a finished video with its thumbnail, title, description and tags. It then grew into five video formats, a local dashboard, a YouTube analytics tab and scheduled uploads. The channel published 60+ videos and passed 11,000 views, mostly from Shorts.",
      tags: ['Content Automation', 'Python', 'Stockfish', 'LLM Narration', 'ElevenLabs', 'YouTube API', 'Claude'],
      status: 'published',
      publishedDate: 'October 2026',
      readTime: '8 min read',
      contentBlocks: [
        { type: 'heading', content: 'The Idea', level: 2 },
        { type: 'text', content: "I play a lot of fast games on Lichess, and every game is already a complete record in PGN form. Every move, every mistake and the result are all there. The idea was to treat that PGN as raw material and let software do the editing a human creator would normally do: pick the interesting game, find the moment that matters, explain it, and package it for YouTube." },
        { type: 'quote', content: "Stockfish decides what is true on the board. The AI only decides how to say it." },
        { type: 'text', content: "That split was the most important design rule. Language models are not trusted to calculate chess. Every evaluation, blunder, missed mate and best move comes from Stockfish. The LLM is only used for wording: narration scripts, titles and descriptions. If the narration service fails, the pipeline falls back to a deterministic script and still produces a video." },

        { type: 'heading', content: 'How the Pipeline Works', level: 2 },
        {
          type: 'flow',
          steps: [
            { title: 'Fetch', detail: 'Pull my recent games from Lichess as PGN files.', icon: 'Download', phase: 'FIND THE MOMENT', tools: ['Lichess API'] },
            { title: 'Rank', detail: 'Score every game for drama, not accuracy. A CSV remembers which games are already used.', icon: 'BarChart3', phase: 'FIND THE MOMENT', tools: ['Stockfish', 'CSV'] },
            { title: 'Extract', detail: 'Pick the one key move: missed mate › blunder › eval swing.', icon: 'Crosshair', phase: 'FIND THE MOMENT', tools: ['Stockfish'] },
            { title: 'Story', detail: 'Three acts: what happened, why it was wrong, the best move.', icon: 'BookOpen', phase: 'TELL THE STORY', tools: ['Python'] },
            { title: 'Narrate', detail: 'A long script and a condensed Shorts script, written from facts Stockfish supplied.', icon: 'PenLine', phase: 'TELL THE STORY', tools: ['DeepSeek', 'OpenRouter'], note: 'LLM fails? Fall back to a deterministic script' },
            { title: 'Voice', detail: 'Read in a clone of my own voice, then loudness-normalized.', icon: 'Mic', phase: 'TELL THE STORY', tools: ['ElevenLabs', 'FFmpeg'] },
            { title: 'Render', detail: 'Board, arrows, captions, capture animations and eval bar. The voice-over length sets the timeline.', icon: 'Clapperboard', phase: 'MAKE THE VIDEO', tools: ['Pillow', 'NumPy', 'FFmpeg'] },
            { title: 'Package', detail: 'Thumbnails plus title options, description and tags.', icon: 'Package', phase: 'MAKE THE VIDEO', tools: ['Pillow', 'DeepSeek'] }
          ],
          outputs: [
            { label: '16:9 Video', detail: 'long-form', icon: 'Monitor' },
            { label: '9:16 Short', detail: 'captions + intro', icon: 'Smartphone' },
            { label: 'Thumbnails', detail: 'both formats', icon: 'Image' },
            { label: 'Metadata', detail: 'titles · desc · tags', icon: 'FileText' }
          ],
          caption: 'One run: from a raw PGN file to an upload-ready folder'
        },

        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/blunder_breakdown/thumb_blunder.webp`, caption: 'An auto-generated thumbnail: the key square highlighted, text drawn from the highlight type' },

        { type: 'divider' },

        { type: 'heading', content: 'The Journey: How It Evolved', level: 2 },
        { type: 'text', content: "The first version made 16:9 long-form blunder breakdown videos and nothing else. The design guide I wrote for myself at the start had one rule in bold: publish for one month before over-engineering anything, and let real YouTube numbers decide what to improve. Here is roughly how that month went." },

        {
          type: 'timeline',
          entries: [
            {
              label: 'WEEK 1',
              title: 'Long-form blunder videos',
              detail: "Daily 30–50 second landscape videos in three acts. The pipeline worked, but impressions weren't turning into clicks or watch time.",
              stat: { value: '30–70', label: 'views per video' },
              added: ['16:9 three-act video', 'Cloned voice', 'Auto thumbnails'],
              media: [{ type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/blunder_breakdown/blunder_long.mp4`, caption: 'The original 16:9 three-act format' }]
            },
            {
              label: 'WEEK 2',
              title: 'Shorts: the turning point',
              detail: 'A 9:16 Shorts generator with its own condensed narration, plus a local dashboard so a full run became a few clicks. Views jumped the week the Shorts went out.',
              stat: { value: '21×', label: 'weekly views (242 → 5,185)' },
              added: ['9:16 Shorts', 'Burned-in captions', 'Rook intro + SFX', 'Flask dashboard'],
              media: [{ type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/blunder_breakdown/blunder_short.mp4`, caption: 'A blunder Short', vertical: true }]
            },
            {
              label: 'WEEK 3',
              title: 'New formats',
              detail: '~7 minute opening lessons built from the Lichess Opening Explorer with Stockfish-checked traps, and short games replayed move by move with a live eval bar.',
              stat: { value: '2:37', label: 'avg view on the Italian Game lesson' },
              added: ['Opening theory', 'Full game replays', 'Analytics tab'],
              media: [
                { type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/blunder_breakdown/theory_excerpt.mp4`, caption: 'First minute of the Italian Game lesson' },
                { type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/blunder_breakdown/full_game_short.mp4`, caption: 'Full game replay', vertical: true }
              ]
            },
            {
              label: 'WEEK 4',
              title: 'Puzzles and hands-off publishing',
              detail: "'Find the win' puzzles from a Lichess study, with the eval bar hidden so it doesn't spoil the answer. A script uploads a batch with YouTube's publishAt, so they go live daily with my computer off.",
              stat: { value: '16', label: 'Shorts auto-scheduled' },
              added: ['Brilliancy puzzles', 'YouTube API upload', 'publishAt scheduling'],
              media: [{ type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/blunder_breakdown/brilliancy_short.mp4`, caption: "'Find the win' puzzle", vertical: true }]
            }
          ]
        },

        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/blunder_breakdown/shorts_covers.webp`, caption: 'Auto-generated 9:16 covers for three formats: blunder Short, full game replay, brilliancy puzzle' },

        { type: 'divider' },

        { type: 'heading', content: 'The Control Room: A Local Dashboard', level: 2 },
        { type: 'text', content: "Running a dozen scripts from a terminal every day doesn't last, so the whole pipeline sits behind a local Flask dashboard opened from a desktop shortcut. Each format has its own tab with live progress and logs. Every generated video can be previewed with its thumbnail and copy-ready metadata, and a password-protected settings area keeps the API keys out of the code." },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/blunder_breakdown/dash_home.webp`, caption: 'Dashboard: fetch games, run the lesson pipeline, or build a full game replay with one click' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/blunder_breakdown/dash_media.webp`, caption: 'Media tab: every run in its own folder, with the video, thumbnail and one-click copy for titles, description and tags' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/blunder_breakdown/dash_theory.webp`, caption: 'Theory tab: the opening catalog with done and published tracking' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/blunder_breakdown/dash_database.webp`, caption: 'Database tab: the Stockfish drama ranking that decides which game becomes the next video' },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/blunder_breakdown/dash_analytics.webp`, caption: 'Analytics tab: live YouTube numbers, monetization progress and daily views, pulled over OAuth' },

        { type: 'divider' },

        { type: 'heading', content: 'Results', level: 2 },
        {
          type: 'list',
          items: [
            '60+ videos published across five formats, nearly all generated end to end by the pipeline.',
            '11,400+ views, 30 hours of watch time and 30 subscribers in the 28 days to August 5, on a brand-new channel with no existing audience. Daily views peaked at around 1,400 in mid-July.',
            'In the first month of analytics, 84% of views (6,599 of 7,833) came from the Shorts feed.',
            "Best performer: 'White Had a Forced Mate – Then Played This', a 26 second Short with 1,842 views and 82% average viewed.",
            'The Italian Game theory video held viewers for an average of 2 min 37 s, against roughly 20–30 s for blunder-style videos. That told me that teaching content keeps people watching.'
          ]
        },
        { type: 'callout', content: 'Shorts brought the reach and long-form theory brought the watch time. Tweaking titles barely moved the numbers. Changing the format did.', variant: 'info' },

        { type: 'heading', content: 'What I Learned', level: 2 },
        {
          type: 'list',
          items: [
            'Ship first, then optimize. The pipeline was rough when the first video went out, and real analytics changed my priorities more than any amount of polishing beforehand would have.',
            "Keep the source of truth deterministic. PGN plus Stockfish is the ground truth, and the LLM only adds wording on top. That made AI mistakes easy to spot and contain. The one time the metadata step claimed a variation that didn't exist, it was traced and fixed the same day.",
            'Every optional step must fail softly. LLM APIs sometimes return empty or malformed output. When narration, voice, thumbnail or metadata fails, the pipeline logs a warning and still finishes a video.',
            'Let the audio drive the timeline. Sizing each video to the measured voice-over solved the cut-off narration problems that fixed-length renders kept causing.',
            'Retention and click-through rate are what count. Most YouTube SEO advice turned out to be noise. The opening seconds and the thumbnail matter most.',
            'Working with Claude as a collaborator made a month-long solo project possible. It handled the rendering math, FFmpeg plumbing and API integration while I made the product and content decisions.'
          ]
        },

        { type: 'heading', content: 'Tech Stack', level: 3 },
        {
          type: 'list',
          items: [
            'Python, python-chess, Stockfish, Pillow, NumPy, imageio, FFmpeg',
            'OpenRouter (DeepSeek) for narration and metadata, ElevenLabs voice cloning, Microsoft edge-tts for free drafts',
            'Lichess API and Opening Explorer, YouTube Data and Analytics APIs (OAuth)',
            'Flask dashboard with Chart.js, launched from a desktop shortcut and shut down automatically when the last tab closes',
            'Channel: https://www.youtube.com/channel/UCAW9Z0uZu_nww26nI5ZF8hA'
          ]
        }
      ]
    },

    // =====================================================================
    // Smart Relief Robot - autonomous line-follow, obstacle and pick-and-place robot
    // =====================================================================
    {
      id: 'smart-relief-robot',
      title: 'Smart Relief Robot',
      subtitle: 'An autonomous robot that dodges obstacles, picks up a cube and follows 12.8 m of broken line to deliver it',
      icon: 'Bot',
      category: 'hardware',
      coverImage: `${import.meta.env.BASE_URL}thought_lab/relief_robot/cover.webp`,
      introduction: "A fully autonomous robot for a 4 m × 4 m disaster-relief arena. It starts in one corner, steers around two obstacles, finds a 3.8 cm cube in a blue pickup zone and grips it, crosses onto a black line, and follows about 12.8 m of it through curves, 45° bends, 90° corners, a diamond, branches and seven 10 cm gaps to a green EXIT zone, where it puts the cube down. I designed the chassis and gripper in SolidWorks, 3D printed them, wired everything by hand on veroboard around an Arduino Mega, and wrote the firmware. The final version completed the full run on the real 4 m × 4 m arena.",
      tags: ['Mobile Robotics', 'Arduino Mega', 'Line Following', 'PID Control', 'Sensor Fusion', 'SolidWorks', '3D Printing'],
      status: 'published',
      publishedDate: 'October 2026',
      readTime: '10 min read',
      contentBlocks: [
        { type: 'heading', content: 'The Brief', level: 2 },
        { type: 'list', items: [
          'At most 20 × 25 × 15 cm, fully autonomous, own chassis (no kits)',
          'A 4 m × 4 m white arena with a 5 cm black line: straights, 90° and 45° turns, S-curves, hairpins, intersections and alternate paths',
          'Seven 10 cm gaps in the line. The robot has to notice the gap, predict where the line continues and pick it up again',
          'Two obstacles near the start, a 35–50 g cube in a blue zone, and a green EXIT zone to place it in',
          'Everything within 10 minutes'
        ] },
        { type: 'callout', content: "The rule I built to: reliability over speed. Every trade-off went toward \"boringly repeatable\": slow speeds, retries and map-based fallbacks.", variant: 'info' },
        {
          type: 'gallery',
          images: [
            { src: `${import.meta.env.BASE_URL}thought_lab/relief_robot/arena_map.webp`, caption: 'The arena: blue pickup zone top left, obstacles in red, EXIT in green' },
            { src: `${import.meta.env.BASE_URL}thought_lab/relief_robot/arena_plan.webp`, caption: 'The same arena as the code sees it, in cm. Blue is the encoder-and-gyro path to the line' }
          ],
          contain: true
        },
        { type: 'text', content: "Any line that reaches the exit is allowed. I chose the outer path and gave the robot map \"hints\" at the junctions so it stays on it: go straight at the dead-end branch and the T, take the diagonal at the top peak, and turn east before the dashed loop." },

        { type: 'divider' },

        { type: 'heading', content: 'The Hardware', level: 2 },
        {
          type: 'gallery',
          images: [
            { src: `${import.meta.env.BASE_URL}thought_lab/relief_robot/cover.webp`, caption: 'Full assembly (SolidWorks)' },
            { src: `${import.meta.env.BASE_URL}thought_lab/relief_robot/cad_side.webp`, caption: 'Side view: gripper on the top deck, QTR array under the front tongue' }
          ],
          contain: true
        },
        { type: 'list', items: [
          'Arduino Mega 2560, chosen for pins rather than speed: two interrupt encoders, an 8-channel array, I²C sensors and two servos',
          '2 × N20 6 V encoder motors on a TB6612FNG driver, 45 mm wheels, 132 mm track, ball casters',
          'QTR-8RC reflectance array for the line, VL53L0X time-of-flight sensor for obstacles and the cube, MPU6050 gyro for heading',
          'Two MG90S servos (lift and clamp) and a micro limit switch on the gripper',
          '2S 1500 mAh LiPo with two LM2596 buck converters, hand-wired on veroboard with screw terminals',
          'Two flat 3D-printed plates on brass standoffs, about Rs 20,500 of parts in total'
        ] },
        { type: 'heading', content: 'A Gripper Designed for Short Lifts', level: 3 },
        { type: 'text', content: "I rejected a long four-bar gripper and a 180° overhead swing and designed my own. A lift servo at the front of the top deck swings the arm 165° down to the cube. A fixed L-shaped rear jaw acts as the backstop and the front jaw is a gate on the clamp servo. The limit switch sits on the fixed jaw. While carrying, the arm folds back over the deck. Every servo move is cosine-eased in 20 ms steps, which stopped the chassis rocking when the arm moves." },

        { type: 'heading', content: 'Power and Wiring', level: 3 },
        { type: 'text', content: "The motors run straight from the 2S pack, with firmware capping the PWM so the 6 V motors aren't over-driven. One buck gives 6 V to the servos only and the other gives 5 V to all the logic, so the spiky motor current never passes through a buck. All grounds meet at one star point. I drew every subsystem as its own wiring page and only ever wired from those, checked wire by wire." },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/relief_robot/wiring_power.webp`, caption: 'Power: motors on the raw 2S pack, separate 6 V servo and 5 V logic rails, one ground star', alt: 'Power distribution wiring diagram' },
        {
          type: 'gallery',
          images: [
            { src: `${import.meta.env.BASE_URL}thought_lab/relief_robot/wiring_motors.webp`, caption: 'Motor driver and encoders' },
            { src: `${import.meta.env.BASE_URL}thought_lab/relief_robot/wiring_sensors.webp`, caption: 'QTR-8RC, VL53L0X and MPU6050' },
            { src: `${import.meta.env.BASE_URL}thought_lab/relief_robot/wiring_servos.webp`, caption: 'Gripper servos on the isolated 6 V rail' }
          ],
          caption: 'The other wiring pages. Click one to view it full size.',
          contain: true
        },

        { type: 'divider' },

        { type: 'heading', content: 'The Mission, Step by Step', level: 2 },
        {
          type: 'flow',
          steps: [
            { title: 'Boot', detail: 'Print saved logs, 5 s key window, I²C bus clear, gyro and ToF checks, gyro calibration.', icon: 'Cpu', phase: 'START', tools: ['EEPROM', 'MPU6050'] },
            { title: 'Avoid obstacles', detail: 'Drive north on encoders and gyro. The ToF spots each obstacle and the robot side-steps right around it.', icon: 'ShieldAlert', phase: 'REACH', tools: ['VL53L0X', 'Encoders'], note: 'ToF only trusted near the mapped position, with a map fallback' },
            { title: 'Scan for the cube', detail: 'Two slow ToF sweeps, the median direction of each, averaged and clamped to within 6 cm of the map.', icon: 'Crosshair', phase: 'PICK', tools: ['VL53L0X'] },
            { title: 'Pick', detail: 'Line the gripper up (2.5 cm right of the ToF), open, lower, creep, clamp. The limit switch confirms the grip.', icon: 'Package', phase: 'PICK', tools: ['MG90S × 2', 'Limit switch'], note: 'Up to 4 clamps 2 cm further, then 1.5 cm right / left rounds' },
            { title: 'Find the line', detail: 'Drive east onto the black separator block, then creep along the line until it is centred under the array.', icon: 'Compass', phase: 'FOLLOW', tools: ['QTR-8RC'] },
            { title: 'Follow the line', detail: 'PID with angle damping through curves, corners and gaps, with dead reckoning and map hints at the junctions.', icon: 'Activity', phase: 'FOLLOW', tools: ['QTR-8RC', 'Gyro', 'Encoders'] },
            { title: 'Place', detail: 'Where the line ends near the EXIT, drive in 10 cm, lower, open, back off 8 cm and stow.', icon: 'Footprints', phase: 'DELIVER' }
          ],
          outputs: [
            { label: 'Cube delivered', detail: 'line ends at EXIT', icon: 'Package' },
            { label: 'Stop and hold', detail: 'line lost anywhere else', icon: 'ShieldAlert' }
          ],
          caption: 'mission_full: about 1,100 lines, built from separately proven parts'
        },
        { type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/relief_robot/obstacles_pick.mp4`, caption: 'Phase 1 on the mock arena: past both obstacles, scan, pick, and onto the line', vertical: true },

        { type: 'heading', content: 'Motion Control', level: 3 },
        { type: 'text', content: "Fixed low PWM values stalled on the floor, so each wheel tracks a position instead. A target ramps along a trapezoid speed profile and the PWM is a feed-forward term plus speed and position-error terms, capped at 190 of 255. Heading comes from the gyro, with its bias measured at boot and a ×1.020 scale measured by hand (a 360° turn read 352.9°)." },
        { type: 'equation', content: 'PWM = 40 + 0.06 · (counts/s) + 1.0 · position error   (max 190)' },
        { type: 'text', content: "A 50 cm straight came out at 51 cm with about 1 cm of drift, and a 30 cm square finished at a heading of −360.3°." },

        { type: 'divider' },

        { type: 'heading', content: 'Line Following: v1 to v14', level: 2 },
        { type: 'text', content: "The steering is a PID on the line's position under the array, plus a damping term from the robot's angle to the line. That angle term is what removed the zig-zag. Speed drops from 140 mm/s on a centred line to 80 in curves. The hard parts were corners and gaps, and the cause of most of the difficulty was one geometric fact: the array is only 3 cm ahead of the axle." },
        { type: 'list', items: [
          'Corners: a 5 cm line already covers 6–7 of the 8 sensors, so a corner is all 8 black and then the line lost. The turn side comes from which outer sensor went black last. My first rule had this backwards in every log, and reversing it gave 5/5.',
          'Pivoting: because the array sits so close to the axle, the corner patch is still visible at 35–60° into the spin. The robot only accepts the new line between 70° and 87°.',
          'Gaps: the robot drives along the averaged line direction, not its heading at that instant. In the first 6 cm only a centred line ends the gap. After that any line does.',
          'Off-centre corners look like gaps. With no line within 16 cm the robot reverses to where it lost the line and pivots toward the side it was last on.',
          'A search never accepts the line it just came in on.'
        ] },
        {
          type: 'timeline',
          entries: [
            {
              label: 'v4–v8',
              title: 'Getting corners right',
              detail: "Corner = all 8 black. Accept the line only after 70° of turning. The outer-sensor rule was backwards in all three logs, so I reversed it and made it the primary rule.",
              stat: { value: '5 / 5', label: 'corner sides correct after reversing the rule' },
              added: ['All-black corner test', '70° accept window', 'Reversed outer-sensor rule']
            },
            {
              label: 'v9–v11',
              title: 'Wobble and gaps',
              detail: "Reverse-and-pivot for corners met off-centre, the angle-to-line damping term, and gaps crossed along the averaged line direction. Any line counts after 6 cm into a gap, since the robot often exits 2 cm to one side. The first full mock-arena run passed on v11.",
              stat: { value: '4 / 5', label: 'double-L + gap track on v10' },
              added: ['Angle damping (KTH)', 'Gap heading', 'Backup + pivot']
            },
            {
              label: 'v12–v14',
              title: 'Locked',
              detail: "The first corner try was narrowed to 70–87° after a false incoming line appeared at 92–101°. Then 10 runs: 5/5 perfect in the normal direction and 5/5 completed in reverse. From then on this version was frozen as line_follow_final and never touched again.",
              stat: { value: '10 / 10', label: 'test runs, 5 each direction' },
              added: ['line_follow_final'],
              media: [
                { type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/relief_robot/line_following.mp4`, caption: 'line_follow_final on the home test track: curves, 45° bends, 90° corners and a gap', vertical: true },
                { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/relief_robot/test_track.webp`, caption: 'The test track, in black electrical tape', vertical: true }
              ]
            }
          ]
        },

        { type: 'heading', content: 'Logging Made It Possible', level: 2 },
        { type: 'text', content: "Every event (corner, gap, pivot, scan result, pick attempt, position) is written to EEPROM during the run through a small queue, so switching off mid-run loses nothing. The last few runs are kept in slots and printed at the next boot, which I captured with PuTTY session logging. A 5 s key window at boot lets me calibrate, view the sensors live, erase the logs or cancel. Most fixes in this project came straight from a log line." },
        { type: 'quote', content: "Writing events to EEPROM during the run and reading them back turned guessing into evidence." },

        { type: 'divider' },

        { type: 'heading', content: 'The Hardest Part: Picking Up the Cube', level: 2 },
        { type: 'text', content: "Phase 1 was repeatable early: 5/5 runs, with end positions within about 1 cm. The pick was not. The first scan aimed at 12.4, 16.2, 20.4 and 26 cm for a cube sitting at 20 cm. I tried an arc average, then map-only aiming (the ±2 cm start error was enough to miss), then the arc midpoint (3/3 picks, then 1/3 in the next batch), and finally a two-way sweep using the median direction of each pass." },
        { type: 'callout', content: "The root cause was the sensor, not the code. The VL53L0X sees a cone of about 25°, which at 25 cm is about 11 cm wide, three times the width of the cube. It can't place a 3.8 cm cube sideways better than a few centimetres. The fix had to be mechanical patience: creep in, clamp, check the switch, try 2 cm further, then shift 1.5 cm right or left and repeat.", variant: 'tip' },
        { type: 'text', content: "Two other lessons from the pick. The limit switch only clicks when the cube is actually clamped, not when the jaw touches it, which is why each attempt is clamp-then-check. And the creep toward the cube once ran away past 4 m, because a \"no reading\" value of 9999 was being treated as a distance." },

        { type: 'heading', content: 'Other Things That Went Wrong', level: 2 },
        { type: 'list', items: [
          'Both the right motor and the right encoder were reversed. I first concluded "direction 1 = forward on both motors", which was wrong, and fixed it in code.',
          'At 4 mm off the floor the clone QTR array read whole groups of sensors as black on white. Its range is very short, and at 2 mm the readings were clean.',
          'My first test track was black A4 paper, which is transparent to infrared and reads as white. Black electrical tape fixed it.',
          'Running on USB power alone froze the robot at the gyro check with the I²C bus stuck. I added a bus clear and a rule: battery on first, and pull the 5 V link whenever USB is plugged in.',
          'The robot "found" the separator block while still in the blue zone and started the line too early. The block now only counts near its mapped position.',
          'A known 90° corner hint kept firing and spun the robot round. Each hint is now used once, and only while heading east.',
          'The home mock arena was a 4 m × 1 m strip of shiny tiles, so the full track could never be driven end to end at home, and the shine changed the sensor readings. The first complete run of the whole course happened on the real arena.'
        ] },

        { type: 'heading', content: 'Results', level: 2 },
        { type: 'list', items: [
          'Phase 1 (obstacles): 5/5, end positions within about 1 cm',
          'line_follow_final: 5/5 perfect in the normal direction, 5/5 completed in reverse',
          'Picks across the mission_full batches: 3/3, then 1/3, then 2/3',
          'Final version (mission_full v11): completed the full 4 m × 4 m arena. It cleared both obstacles, picked the cube, followed the line through every gap and corner to the EXIT and placed the cube'
        ] },

        { type: 'divider' },

        { type: 'heading', content: 'What I Learned', level: 2 },
        { type: 'list', items: [
          'Log everything, on the robot. The EEPROM log was the single most useful tool in the project.',
          'Test each subsystem alone before combining them. Bring-up found the reversed motor, the QTR height and the IR-transparent paper early.',
          "Measure, don't trust the label. The wheels were 45 mm, not 43. The gyro needed a 1.020 scale. The ToF read 3–11 cm long.",
          'Sensor physics sets the limit. The 3 cm look-ahead shaped all of the corner logic, and the ToF cone limits cube aiming. Software can work around a sensor but not past it.',
          'One change per test batch, and lock a version once it works. Changing several things at once left me with "it worked 2/2 earlier, now it doesn\'t" and no idea why.',
          'Use the known map. Trigger windows and fallbacks based on the arena map stopped false triggers and made phase 1 repeatable.'
        ] },

        { type: 'heading', content: 'Honest Limitations', level: 2 },
        { type: 'list', items: [
          'Cube aiming is the weak point. Pick success per batch ranged from 1/3 to 3/3, and the sideways retries that rescue it cost time.',
          'The QTR array only looks 3 cm ahead and only works at about 2 mm off the floor, so it can scrape on board joins.',
          'Position is dead reckoning over 12.8 m with a single position fix, and the EXIT is found by position rather than colour.',
          'No battery-voltage compensation on the motor PWM, and the Mega is mounted upside down, so its reset button is out of reach.'
        ] },

        { type: 'heading', content: "What I'd Change", level: 2 },
        { type: 'list', items: [
          'A narrower distance sensor, two ToFs or a small camera for aiming, plus wider funnel-shaped jaws',
          'Move the line array further forward and add a skid to protect it',
          'A colour check at the EXIT on top of the position estimate',
          'Drop the colour sensor I tested but never used. It adds weight and pins for no function'
        ] },

        { type: 'heading', content: 'Tech Stack', level: 3 },
        { type: 'list', items: [
          'Arduino Mega 2560 (C++), Pololu QTRSensors and VL53L0X libraries, Wire, EEPROM and Servo',
          'SolidWorks for the chassis and gripper, FDM 3D printing, draw.io for the wiring pages',
          'PuTTY for reading the run logs over USB'
        ] }
      ]
    },

    // =====================================================================
    // Seven-IMU Gait Monitor - wearable gait deviation detector
    // =====================================================================
    {
      id: 'gait-imu-monitor',
      title: 'Seven-IMU Gait Monitor',
      subtitle: 'A wearable that learns how I walk, then tells me what changed and when',
      icon: 'Footprints',
      category: 'hardware',
      coverImage: `${import.meta.env.BASE_URL}thought_lab/gait_imu/cover.webp`,
      introduction: "Seven motion sensors strapped to the thighs, shins, feet and lower back, one ESP32-S3 at the waist, and a Wi-Fi stream into a Python pipeline that turns raw accelerometer and gyroscope readings into knee, hip and ankle angles. The goal was narrow and testable: record one good walk to learn what normal looks like for me, then check any other walk against it and say what was wrong and when. On a deliberately stiff-kneed walk it flagged the right joint in the right 45–86 second window, without being told the fault was there.",
      tags: ['Wearables', 'ESP32-S3', 'IMU Sensor Fusion', 'Gait Analysis', 'Python', 'SolidWorks'],
      status: 'published',
      publishedDate: 'October 2026',
      readTime: '9 min read',
      contentBlocks: [
        { type: 'heading', content: 'The Idea', level: 2 },
        { type: 'text', content: "Gait labs use force plates and optical motion capture. I wanted to see how far a cheap wearable could get with the simplest useful question: is this walk different from my own normal one? Comparing against my own baseline instead of a textbook curve sidesteps most of the accuracy problems of cheap sensors. The system doesn't need to know the true hip angle. It only needs to measure the same thing the same way twice." },
        { type: 'quote', content: "Faults are local in time, so detection has to be local in time too." },

        { type: 'heading', content: 'The Hardware', level: 2 },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/gait_imu/kit.webp`, caption: 'The harness: waist band with the electronics, and six leg bands with printed sensor mounts' },
        { type: 'list', items: [
          'ESP32-S3 at the waist, streaming over Wi-Fi',
          '7 × MPU6050 6-axis IMUs: thigh, shank and foot on each leg, plus one on the pelvis',
          'TCA9548A I²C multiplexer, one sensor per channel',
          'Buzzer on the waist band for on-device alerts, plus a vibration module for haptic feedback (not yet wired in)',
          '3D-printed sensor mounts and electronics housing designed in SolidWorks, on Velcro straps',
          'JST connectors at every segment so the harness can be taken apart'
        ] },
        { type: 'callout', content: "Every MPU6050 has the same I²C address (0x68), so only one can be on the bus at a time. The multiplexer switches between them, which means the seven sensors are never sampled at exactly the same moment. Each reading carries its own microsecond timestamp so the pipeline can line them back up, and almost every later design decision follows from this.", variant: 'info' },
        {
          type: 'gallery',
          images: [
            { src: `${import.meta.env.BASE_URL}thought_lab/gait_imu/cad_waist.webp`, caption: 'Waist band (CAD)' },
            { src: `${import.meta.env.BASE_URL}thought_lab/gait_imu/cad_sensor.webp`, caption: 'Sensor mount (CAD)' },
            { src: `${import.meta.env.BASE_URL}thought_lab/gait_imu/cover.webp`, caption: 'Waist electronics' },
            { src: `${import.meta.env.BASE_URL}thought_lab/gait_imu/straps.webp`, caption: 'Printed sensor mounts' }
          ]
        },

        { type: 'divider' },

        { type: 'heading', content: 'The Build, Phase by Phase', level: 2 },
        { type: 'text', content: "I built it in small verified steps, one sensor on its own first, so that every new problem had only one new thing that could be causing it. That paid off more than once." },
        {
          type: 'timeline',
          entries: [
            {
              label: 'PHASE 1',
              title: 'Hardware bring-up',
              detail: "One sensor wired straight to the ESP32, then through the multiplexer, then all seven. Two channels failed on the first full test; swapping sensors between channels showed the fault moved with the jumper wires, not the sensors. On the soldered harness the bus went completely silent. After stripping back to a breadboard to prove nothing was damaged, the cause turned out to be the multiplexer's power wire soldered one pin over.",
              stat: { value: '7 / 7', label: 'sensors answering through the mux' },
              added: ['Mux channel scanner', 'Soldered harness', 'JST leads']
            },
            {
              label: 'PHASE 2',
              title: 'Timestamped capture and Wi-Fi streaming',
              detail: "A paced round-robin loop reads all seven sensors 150 times a second and packs each sweep into a 126-byte binary frame with a sequence number, sent over a WebSocket to a browser dashboard. The first 5-minute test had 18 pauses of about 0.18 s each. The frames were intact, but the stream kept stalling. The cause was Wi-Fi modem power-saving, and one line (WiFi.setSleep(false)) fixed it.",
              stat: { value: '0.004%', label: 'dropped samples after the fix (was ~1%)' },
              added: ['WebSocket stream', 'Live dashboard', 'Capture validator'],
              media: [{ type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/gait_imu/live_stream.mp4`, caption: 'The live dashboard: all seven sensors at 150 Hz, tapping one lights up its lane' }]
            },
            {
              label: 'PHASE 3',
              title: 'From raw signals to joint angles',
              detail: "One complementary filter per body segment fuses the gyroscope (smooth but drifts) with the accelerometer (noisy but drift-free). Heel strikes from the foot sensors cut the walk into strides, each one stretched onto a 0–100% gait cycle. The first right-knee curve peaked in completely the wrong place because only the thigh's sign was being corrected, not the shank's. Fixing that took the left/right difference from 37° down to 5°.",
              stat: { value: '5.2°', label: 'left vs right knee difference over the gait cycle' },
              added: ['Complementary filter', 'Heel-strike detection', 'Stride normalization'],
              media: [{ type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/gait_imu/gaitcycle.webp`, caption: 'Normalized knee gait cycle, mean ± SD across strides, both legs' }]
            },
            {
              label: 'PHASE 4',
              title: 'Calibration and fault detection',
              detail: "A short routine at the start of each session (stand, sit, extend each knee, flex each ankle) pins down how every sensor is actually sitting on the leg. Then the real test: a walk that was normal for the first half, then deliberately stiff-kneed. Averaging all its strides only showed a mild change. Tracking knee swing in short windows along the walk showed the fault clearly, and exactly when it started and stopped.",
              stat: { value: '45–86 s', label: 'fault window found without being told' },
              added: ['Per-session calibration', 'Windowed detector', 'gait_monitor.py'],
              media: [{ type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/gait_imu/alert.webp`, caption: 'Alert timeline: knee swing per window against my normal band. Red = under-flexion, grey = standing' }]
            }
          ]
        },

        { type: 'divider' },

        { type: 'heading', content: 'How the Pipeline Works', level: 2 },
        {
          type: 'flow',
          steps: [
            { title: 'Sample', detail: 'The mux selects each sensor in turn for a 14-byte burst read, timestamped to the microsecond. 150 sweeps a second.', icon: 'Cpu', phase: 'CAPTURE', tools: ['ESP32-S3', 'TCA9548A', 'MPU6050'] },
            { title: 'Stream', detail: 'One binary frame per sweep over a WebSocket. A sequence number makes any dropped frame countable.', icon: 'Wifi', phase: 'CAPTURE', tools: ['WebSocket', 'Wi-Fi'], note: 'Modem power-save caused stalls → WiFi.setSleep(false)' },
            { title: 'Calibrate', detail: "A short movement routine finds each segment's bending axis for this wearing of the rig.", icon: 'Compass', phase: 'MEASURE', tools: ['Python', 'NumPy'] },
            { title: 'Orient', detail: 'A complementary filter per segment gives a drift-free angle. Knee = thigh − shank.', icon: 'Activity', phase: 'MEASURE', tools: ['Complementary filter'] },
            { title: 'Segment', detail: 'Heel strikes split the walk into strides, each normalized to 0–100%. Turning strides are rejected using the pelvis sensor.', icon: 'Footprints', phase: 'MEASURE', tools: ['NumPy'] },
            { title: 'Learn normal', detail: 'One good walk becomes a personal reference band for knee swing.', icon: 'Ruler', phase: 'JUDGE', tools: ['reference_band.json'] },
            { title: 'Check', detail: 'Slide a 4 s window along a new walk, compare against the band, skip standing, group the red windows into fault episodes with a severity.', icon: 'Gauge', phase: 'JUDGE', tools: ['gait_monitor.py'] }
          ],
          outputs: [
            { label: 'Alert timeline', detail: 'what & when', icon: 'BarChart3' },
            { label: 'Cycle overlay', detail: 'which part of the stride', icon: 'Activity' },
            { label: 'Browser analyzer', detail: 'no install', icon: 'Monitor' },
            { label: 'JSON report', detail: 'episodes + severity', icon: 'FileText' }
          ],
          caption: 'From strapping on the rig to a verdict on a walk'
        },

        { type: 'heading', content: 'The Lesson: Don\'t Average a Fault Away', level: 2 },
        { type: 'text', content: "My first attempt pooled every stride of the faulty walk into one average and compared it against normal. The result was a weak, everywhere-at-once change of a few degrees, easy to dismiss as noise. In reality the fault was strong (knee swing roughly halved) but only lasted about 40 seconds, and averaging it together with the normal half of the walk hid it. The fix was to judge the walk window by window along the timeline and leave out the periods spent standing still. The per-stride overlay below makes the same point from the other side: the faulty strides fall clearly outside the band." },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/gait_imu/vs_normal_cycle.webp`, caption: 'Strides from the faulty walk (red) against my good-walk band (green)' },
        { type: 'heading', content: 'An Alert You Can Hear', level: 2 },
        { type: 'text', content: "The pipeline needs a laptop, so I also wrote a much lighter stiff-knee check that runs on the ESP32 itself and sounds the buzzer. It needs no calibration, so it still works after the rig is taken off and put back on. When the knee bends, the thigh and shank rotate at different rates. When it's held stiff, they move together. The firmware watches that difference on both legs, learns my normal level from the first 30–40 seconds of walking, and buzzes if either knee drops below 60% of it for a few seconds while I'm walking. Standing still is ignored." },
        { type: 'callout', content: "Replayed against the recorded walks, the good walk never triggered the buzzer, and the stiff-knee walk set it off from about 51 to 86 seconds on both legs. That matches the window the full pipeline found.", variant: 'tip' },
        { type: 'text', content: "The same detector also runs entirely in the browser. You drop in a calibration file, a good walk and a walk to check, and it produces the same flags as the Python version." },
        { type: 'video', src: `${import.meta.env.BASE_URL}thought_lab/gait_imu/analyzer.mp4`, caption: 'The in-browser analyzer: three files in, fault episodes out' },

        { type: 'divider' },

        { type: 'heading', content: 'Honest Limitations', level: 2 },
        { type: 'list', items: [
          'The knee is the trustworthy joint. Hip and ankle angles depend on weaker sensor axes, so the tool only flags the knee and says so.',
          'It detects stiff-knee (reduced flexion) only. Overstriding and limping have different signatures and need their own test walks.',
          'It measures movement relative to my own baseline. It does not diagnose injuries, which would need muscle and force data.',
          'Taking the rig off and putting it back on means a new calibration, and ideally a fresh good walk.',
          'It still runs from a USB power bank. The battery path browns out under Wi-Fi load and needs a boost converter.'
        ] },

        { type: 'heading', content: 'What\'s Next', level: 2 },
        { type: 'list', items: [
          'Detectors for overstriding (stride length) and limping (left/right asymmetry), each validated with its own normal-then-fault walk',
          'Haptic feedback: drive the vibration module so alerts can be felt as well as heard, with a different buzz pattern for each fault type',
          'A boost converter for untethered battery power'
        ] }
      ]
    },

    // =====================================================================
    // RGB Colour Mixer - three-knob ESP32-C3 colour mixer with OLED readout
    // =====================================================================
    {
      id: 'rgb-colour-mixer',
      title: 'Three-Knob RGB Colour Mixer',
      subtitle: 'Three knobs, one LED, and a hex code on a tiny screen, running all day on one battery',
      icon: 'Palette',
      category: 'hardware',
      coverImage: `${import.meta.env.BASE_URL}thought_lab/rgb_mixer/violet.webp`,
      introduction: "A small battery-powered instrument built on an ESP32-C3. Three potentiometers set the red, green and blue levels of an RGB LED, and a 0.96\" OLED shows each value as a number and a bar, along with the colour's hex code. It's a simple idea, but getting it right on a perfboard with whatever parts were in the drawer took real circuit maths, a few firmware workarounds and a careful power budget.",
      tags: ['Embedded Systems', 'ESP32-C3', 'PWM', 'Circuit Design', 'Arduino', 'Power Budgeting'],
      status: 'published',
      publishedDate: 'October 2026',
      readTime: '5 min read',
      contentBlocks: [
        { type: 'heading', content: 'The Build', level: 2 },
        { type: 'image', src: `${import.meta.env.BASE_URL}thought_lab/rgb_mixer/board.webp`, caption: 'Component placement on the perfboard before wiring: OLED, ESP32-C3 SuperMini, power switch, LED resistors and the three knobs' },
        { type: 'list', items: [
          'ESP32-C3 SuperMini, clocked down to 80 MHz with the radio never started',
          '3 × 10 kΩ linear potentiometers on the ADC1 pins',
          '5 mm common-anode RGB LED driven by 5 kHz, 8-bit PWM (256 levels per channel, 16.7 million colours)',
          '0.96" 128×64 SSD1306 OLED over software SPI',
          '1000 mAh LiPo cell with a TP4056 charger and protection board, and a slide switch'
        ] },
        { type: 'callout', content: "The display I had turned out to be a 7-pin SPI module, not the 4-pin I²C one the design assumed. That meant reassigning five GPIOs and switching the display driver to software SPI, while staying clear of the C3's strapping and USB pins.", variant: 'warning' },

        { type: 'heading', content: 'The Problem with Green and Blue', level: 2 },
        { type: 'text', content: "Each LED colour drops a different voltage. Red drops about 2.0 V, which leaves 1.3 V across its resistor from a 3.3 V pin. Green and blue drop 3.0–3.1 V, which leaves only 0.2–0.3 V. With the usual 330 Ω resistor on every channel, green and blue got well under 1 mA and were barely visible." },
        { type: 'equation', content: 'R = (V_GPIO − V_f) / I   →   green: 0.3 V / 2.7 mA ≈ 110 Ω' },
        { type: 'text', content: "I only had 330 Ω and 1 kΩ resistors, so green and blue each got three 330 Ω resistors in parallel, which gives exactly 110 Ω (R/n for n equal resistors). Even in the worst case, a green chip dropping only 2.8 V draws 4.5 mA, far below the 20 mA pin limit." },
        { type: 'callout', content: "The trade-off is that red still carries about 40% more current than green and twice as much as blue, so full 255/255/255 comes out warm rather than white. That was predicted on paper before the test confirmed it. A per-channel cap in firmware (around 150 on red) balances it.", variant: 'tip' },

        { type: 'heading', content: 'Firmware: Cleaning Up a Noisy Knob', level: 2 },
        { type: 'text', content: "Two parts that should have been on the board weren't: series resistors to keep the ADC in its linear range, and filter capacitors on the knob wipers. The firmware does their job instead. The ESP32-C3's ADC is only linear up to about 2.5 V, and without filter capacitors the last digits flickered." },
        {
          type: 'flow',
          steps: [
            { title: 'Read', detail: 'Average 16 samples per knob, which cuts random noise by √16 = 4×.', icon: 'SlidersHorizontal', phase: 'READ', tools: ['ADC1', '12-bit'] },
            { title: 'Clamp', detail: 'Treat anything at or above 2,500 mV as full scale, where the ADC stops being linear.', icon: 'Gauge', phase: 'READ', note: 'Hardware fix: a 3.3 kΩ series resistor per knob' },
            { title: 'Scale', detail: 'Map 30–2,500 mV to 0–255. The 30 mV floor makes true zero reachable.', icon: 'Ruler', phase: 'CLEAN' },
            { title: 'Filter', detail: 'Exponential smoothing, y = 0.7·y + 0.3·x, about 56 ms time constant at a 50 Hz loop.', icon: 'Filter', phase: 'CLEAN', note: 'Hardware fix: 0.1 µF from each wiper to ground' },
            { title: 'Drive', detail: 'Three 5 kHz, 8-bit PWM channels, inverted for the common-anode LED.', icon: 'Lightbulb', phase: 'SHOW', tools: ['ledcWrite'] },
            { title: 'Display', detail: 'Redraw the OLED only when a value moves by 2+ counts, or once a second, to save power.', icon: 'Monitor', phase: 'SHOW', tools: ['U8g2'] }
          ],
          outputs: [
            { label: 'RGB LED', detail: '16.7M colours', icon: 'Lightbulb' },
            { label: 'OLED readout', detail: 'values · bars · #hex', icon: 'Monitor' }
          ],
          caption: 'The main loop, every 20 ms'
        },

        { type: 'heading', content: 'Results', level: 2 },
        { type: 'text', content: "All eight functional tests passed. The only qualified result was the expected one: with every knob at maximum, the mix leans warm instead of neutral white." },
        {
          type: 'gallery',
          images: [
            { src: `${import.meta.env.BASE_URL}thought_lab/rgb_mixer/red.webp`, caption: '255 / 0 / 0 · #FF0000' },
            { src: `${import.meta.env.BASE_URL}thought_lab/rgb_mixer/green.webp`, caption: '0 / 255 / 0 · #00FF00' },
            { src: `${import.meta.env.BASE_URL}thought_lab/rgb_mixer/blue.webp`, caption: '0 / 0 / 255 · #0000FF' },
            { src: `${import.meta.env.BASE_URL}thought_lab/rgb_mixer/violet.webp`, caption: '143 / 13 / 237 · #8F0DED' }
          ]
        },

        { type: 'heading', content: 'Power Budget', level: 2 },
        { type: 'text', content: "The whole thing draws about 45 mA typical and 63 mA worst case from the 3.3 V rail: roughly 20 mA for the ESP32 with the radio off, 12 mA for the OLED, 8 mA for the LED and the rest for the knobs and board overhead. From a 1000 mAh cell at 85% usable capacity, that's about 18 hours typical and 13 hours worst case. The cell feeds the board's 5 V pin rather than 3V3, so it goes through the onboard regulator. A full cell at 4.2 V would exceed the chip's 3.6 V maximum if fed in directly." },
        { type: 'text', content: "One unexpected result: the battery gives no gradual warning. The rail holds 3.3 V until the cell sags to about 3.4 V, then blue fades first (it has the least voltage headroom), then green. So a white or violet mix drifting warm is the low-battery warning, and a pure red setting gives no warning at all." },

        { type: 'heading', content: 'What I\'d Add Next', level: 2 },
        { type: 'list', items: [
          'The missing 3.3 kΩ and 0.1 µF parts, so the full knob travel is usable and noise is filtered in hardware',
          'MOSFET drivers powering the LED from the battery, so green and blue reach full brightness and true white is possible',
          'Gamma correction, so brightness tracks the knob evenly',
          'A battery-voltage monitor on a spare ADC pin, saved favourite colours and an HSV mode'
        ] }
      ]
    }
  ]
};
