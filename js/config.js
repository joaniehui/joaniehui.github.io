/* =====================================================================
   YOUR PORTFOLIO CONFIG — edit this file, nothing else is required.
   Every piece of text, every project, and every photo lives here.

   PHOTOS: each project is a "record" on the shelf. Its first photo becomes
   the album cover. Save photos in images/projects/ with the names listed
   below (or change the names here). Until a photo exists, the record shows
   a line-art cover instead.
   ===================================================================== */

window.PORTFOLIO = {
  // ---------- Identity ----------
  name: "Joanie Hui",
  initials: "JH",
  role: "Mechanical Engineering · University of Waterloo",
  tagline: "I like seeing a part all the way through, from the first sketch to the last test.",
  location: "Waterloo, ON",
  status: "Open to Summer 2027 co-op",
  email: "joaniehui@gmail.com",
  // Links shown as buttons at the top and in the Contact section. Set either to "" to hide it.
  // You can use a file in this folder (like "assets/resume.pdf") or a Google Drive share link.
  resume: "assets/resume.pdf",
  portfolioPdf: "https://drive.google.com/file/d/1wNL47646Q7aJTWn6l1dW6U0sUfzBA4tb/view?usp=sharing",
  // Your photo, shown in the centre of the spinning record at the top of the page.
  // Save a square-ish photo as images/projects/me.jpg (or change the name here). Set to "" to hide it.
  photo: "images/projects/me.jpg",
  photoSpins: false,                   // true = your photo spins with the record
  // Music for the turntable: drop the needle to play, lift it to stop.
  // Paste a Spotify link to a song, album or playlist (Spotify app → ⋯ → Share → Copy link).
  turntableSpotify: "",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/joaniehui/" },
  ],

  // ---------- Look & feel ----------
  accent: "",                          // leave "" for the grayish blue, or put any color like "#2f6fb0"

  // ---------- About ----------
  about: [
    "I'm a Mechanical Engineering student at the University of Waterloo, currently on co-op in R&D Testing at Musashi North Americas and leading Chassis Safety & Ergonomics on UW Formula Electric.",
    "I'm happiest when a project takes me from CAD and virtual validation all the way to hands-on fabrication and physical testing. I'm always looking for chances to learn something new, especially in fields I haven't explored yet.",
  ],

  // Shown as "Liner notes" beside the About text
  specs: [
    { label: "Program", value: "BASc Mechanical Engineering, University of Waterloo" },
    { label: "Co-op",   value: "R&D Testing, Musashi North Americas" },
    { label: "Team",    value: "UW Formula Electric, Chassis" },
  ],

  // "On rotation": interests (any emoji works as an icon)
  interests: [
    { icon: "🎧", label: "Music",                  note: "✏️ your favourite genres" },
    { icon: "🏎️", label: "Formula Electric",       note: "Building a race car with the team" },
    { icon: "🧵", label: "Composites",             note: "Lightweight structures and layups" },
    { icon: "🖥️", label: "Simulation",             note: "FEA and CFD to test ideas before building" },
  ],

  // ✏️ "Now playing": what you're up to right now
  currently: [
    "Spinning: (your favourite record right now)",
    "R&D Testing co-op at Musashi North Americas",
    "Leading Chassis Safety & Ergonomics on UW Formula Electric",
    "Looking for a Summer 2027 co-op",
  ],

  // ---------- Discography (experience) ----------
  experience: [
    { when: "Sep 2026 – Present", title: "R&D Testing Co-op",                 org: "Musashi North Americas", where: "Waterloo, ON" },
    { when: "Jan – Apr 2026",     title: "Chassis Mechanical Intern",         org: "UW Formula Electric",   where: "Waterloo, ON" },
    { when: "Sep 2025 – Present", title: "Chassis Safety & Ergonomics Lead",  org: "UW Formula Electric",   where: "Waterloo, ON" },
  ],

  // ---------- Projects (the record shelf) ----------
  // Each project can have these sections (leave any out and it won't show):
  //   summary    → one line on the shelf, and the intro when the project opens
  //   role, team, timeline → the "credits" row at the top of the project
  //   challenge  → "Context": what problem you were solving and why it mattered
  //   process    → "Process": the steps you took, one per line
  //   results    → "Results": what came out of it (numbers are great here)
  //   learned    → "What I learned": a sentence or two in your own words
  //   tags       → "Tools"
  //   cover         → the album cover on the shelf (square, so it gets cropped)
  //   contextImages, processImages, resultsImages → photos beside each section.
  //                   A photo that isn't uploaded yet shows as a dashed "photo coming soon" box;
  //                   delete its line if you don't plan to add it.
  // Per photo you can add fit: "contain" (no cropping) or position: "top" / "bottom" / "left" / "right".
  // Set upcoming: true for a "coming soon" sticker. Records alternate vinyl/CD; add format: "cd" or "vinyl" to choose.
  projects: [
    {
      title: "Torque Machine Calibration",
      category: "Musashi",
      year: 2026,
      role: "Project owner",
      team: "R&D Testing, Musashi",
      timeline: "Fall 2026",
      summary: "I owned the calibration of the lab's torque machine across 4 sensors, from fixture design to procedure development.",
      challenge: [
        "The lab's torque test machine needed its sensors calibrated: an angle sensor, two load cells, and a torque transducer. Each sensor needed its own fixture and its own procedure before the machine's results could be trusted.",
      ],
      process: [
        "Designed a protractor holder for the angle sensor and developed a bidirectional calibration procedure that accounts for uncertainty and repeatability.",
        "Designed multi-sensor calibration fixtures in-house, with part and assembly drawings, GD&T and BOMs.",
        "Wrote calibration procedures for the two load cells and a multi-level procedure for the torque transducer.",
        "Handled the data acquisition and processing to validate each sensor's accuracy.",
      ],
      results: [
        "Calibrated the angle sensor to ±0.4% of full scale.",
        "Saved about $1,000 in equipment costs by designing the fixtures in-house.",
        "Took ownership of all 4 sensors, from fixture design to final data.",
      ],
      learned: [
        // ✏️ e.g. what surprised you about uncertainty, or what you'd do differently
      ],
      cover: { src: "images/projects/calibration-1.jpg", caption: "Calibration setup on the torque machine" },
      contextImages: [
        { src: "images/projects/calibration-1.jpg", caption: "The torque test machine" },
      ],
      processImages: [
        { src: "images/projects/calibration-2.jpg", caption: "Torque transducer fixture" },
        { src: "images/projects/calibration-3.jpg", caption: "Load cell fixture drawing" },
        { src: "images/projects/calibration-4.jpg", caption: "Angle sensor protractor holder" },
      ],
      resultsImages: [
        { src: "images/projects/calibration-results.jpg", caption: "Calibration results" },
      ],
      stats: [
        { label: "sensors",    value: "4" },
        { label: "full scale", value: "±0.4%" },
        { label: "saved",      value: "$1,000" },
      ],
      tags: ["SolidWorks", "GD&T", "Fixture design", "Uncertainty analysis", "LabVIEW", "Excel"],
      links: [],
    },
    {
      title: "Carbon Fiber Floor Panels & Composites",
      category: "Formula Electric",
      year: "2025–26",
      role: "Design & manufacturing lead",
      team: "UW Formula Electric, Chassis",
      timeline: "2025–26 season",
      summary: "Leading the design and manufacturing of carbon fiber floor panels for a 65% mass reduction, plus the car's other composite parts.",
      challenge: [
        "The floor has to protect the driver and carry loads, but every gram counts on a race car. It also has to fit around the rest of the cockpit and come off easily for servicing.",
      ],
      process: [
        "Validated the composite stacking sequence in Ansys ACP to reach a minimum safety factor of 1.5.",
        "Reduced the total number of panels to make the floor easier to service and assemble.",
        "Refined the driver compartment packaging to integrate 6 sub-assemblies, using water-jet post-processing.",
        // ✏️ Add your layup method (wet layup / vacuum bagging / prepreg) and whether you made the molds
        "Manufactured other composite parts for the car: a Kevlar lid, a Kevlar dash plate, and a carbon fiber headrest plate.",
      ],
      results: [
        "Targeting a 65% mass reduction for the floor.",
        "Minimum safety factor of 1.5 on the composite layup.",
        "33% better serviceability and assembly efficiency.",
      ],
      learned: [],
      cover: { src: "images/projects/floor-1.jpg", caption: "Carbon fiber floor panel" },
      contextImages: [
        { src: "images/projects/floor-1.jpg", caption: "Carbon fiber floor panel" },
      ],
      processImages: [
        { src: "images/projects/floor-2.jpg", caption: "Ansys ACP layup analysis" },
        { src: "images/projects/floor-3.jpg", caption: "Layup in progress" },
      ],
      resultsImages: [
        { src: "images/projects/floor-results.jpg", caption: "Finished floor in the car" },
        { src: "images/projects/composites-1.jpg", caption: "Kevlar dash plate" },
        { src: "images/projects/composites-2.jpg", caption: "Carbon fiber headrest plate" },
      ],
      stats: [
        { label: "mass",                value: "−65%" },
        { label: "min. safety factor",  value: "1.5" },
        { label: "assembly efficiency", value: "+33%" },
      ],
      tags: ["Ansys ACP", "Carbon fiber", "Kevlar", "Composite layup", "Water-jet"],
      links: [],
    },
    {
      title: "FSAE LV Battery Enclosure",
      category: "Formula Electric",
      year: 2026,
      role: "Designer",
      team: "UW Formula Electric, Chassis",
      timeline: "Feb – Apr 2026",
      summary: "A smaller, lighter enclosure for the 46Ah low-voltage battery: 30% less volume, 43% less mass, 75% faster swaps.",
      challenge: [
        "The 46Ah low-voltage battery needed an enclosure that fit a tight rear chassis, met FSAE safety standards, and let the team swap the battery quickly.",
      ],
      process: [
        "Redesigned the enclosure to optimize rear chassis packaging.",
        "Chose UL94 V-0 polycarbonate filament, which meets FSAE safety standards, and 3D-printed the enclosure.",
        "Validated fitment clearances with CAD sweeps and 3D-printed prototypes to eliminate assembly interferences.",
        "Added dedicated service access features and snap-on geometry for faster battery swaps.",
      ],
      results: [
        "30% less volume.",
        "43% less mass.",
        "75% faster battery swaps.",
      ],
      learned: [],
      cover: { src: "images/projects/lv-enclosure-1.jpg", caption: "LV battery enclosure" },
      contextImages: [
        { src: "images/projects/lv-enclosure-2.jpg", caption: "CAD model" },
      ],
      processImages: [
        { src: "images/projects/lv-enclosure-3.jpg", caption: "3D-printed prototype fit check" },
      ],
      resultsImages: [
        { src: "images/projects/lv-enclosure-1.jpg", caption: "Final enclosure" },
      ],
      stats: [
        { label: "volume",    value: "−30%" },
        { label: "mass",      value: "−43%" },
        { label: "swap time", value: "−75%" },
      ],
      tags: ["SolidWorks", "3D printing", "UL94 V-0", "FSAE rules", "Design for service"],
      links: [],
    },
    {
      title: "Primary & Secondary Firewalls",
      category: "Formula Electric",
      year: "2025–26",
      role: "Chassis Safety & Ergonomics Lead",
      team: "UW Formula Electric, Chassis",
      timeline: "2025–26 season",
      summary: "The firewalls that separate the driver from the car's systems, designed to FSAE rules and validated with FEA.",
      challenge: [
        // ✏️ Say what each firewall separates the driver from
        "The firewalls keep the driver safe and must comply with FSAE rules. They also have to fit around the accumulator mounting and leave room for the side closeouts.",
      ],
      process: [
        "Designed and integrated the primary and secondary firewalls along with the cockpit floor.",
        "Ran structural FEA to optimize the firewall material configuration.",
        "Modeled a preliminary firewall that cut the number of sealing interfaces.",
        "Ran a packaging study and tested a physical prototype in the car.",
      ],
      results: [
        "Minimum safety factor of 1.5.",
        "66% fewer sealing interfaces in the preliminary design.",
        "Found interferences with the accumulator mounting early, and confirmed the clearance needed to keep the side closeouts.",
      ],
      learned: [],
      cover: { src: "images/projects/firewall-1.jpg", caption: "Firewall CAD" },
      contextImages: [
        { src: "images/projects/firewall-1.jpg", caption: "Firewall CAD" },
      ],
      processImages: [
        { src: "images/projects/firewall-2.jpg", caption: "FEA results" },
        { src: "images/projects/firewall-3.jpg", caption: "Physical prototype" },
      ],
      resultsImages: [
        { src: "images/projects/firewall-results.jpg", caption: "Firewall in the car" },
      ],
      stats: [
        { label: "sealing interfaces", value: "−66%" },
        { label: "min. safety factor", value: "1.5" },
      ],
      tags: ["SolidWorks", "Ansys Mechanical", "FEA", "Packaging study", "FSAE rules"],
      links: [],
    },
    {
      title: "Radial Lift Test Fixture",
      category: "Musashi",
      year: 2026,
      role: "Designer",
      team: "R&D Testing, Musashi",
      timeline: "Fall 2026",
      summary: "A custom V-block fixture that holds the full range of ball joint housing sizes and loads through the ball center.",
      challenge: [
        "Radial lift testing needed a fixture that could hold ball joints of different housing sizes, while keeping the load applied through the ball center.",
      ],
      process: [
        "Reverse-engineered the radial lift machine in CAD as a parametric model, so the fixture could be designed around its real geometry.",
        "Designed a V-block that fits both the maximum and minimum housing dimensions and uses less material.",
        "Produced part and assembly drawings with GD&T and a BOM.",
      ],
      results: [
        "One fixture covers the full range of housing sizes, from minimum to maximum.",
        "The load stays on the ball center.",
        "Less material than a dedicated fixture per size.",
      ],
      learned: [],
      cover: { src: "images/projects/radial-fixture-1.jpg", caption: "Radial lift fixture" },
      contextImages: [
        { src: "images/projects/radial-fixture-3.jpg", caption: "Reverse-engineered machine model" },
      ],
      processImages: [
        { src: "images/projects/radial-fixture-2.jpg", caption: "V-block design in SolidWorks" },
      ],
      resultsImages: [
        { src: "images/projects/radial-fixture-1.jpg", caption: "Radial lift fixture" },
      ],
      stats: [
        { label: "housing sizes", value: "Min → Max" },
        { label: "CAD",           value: "Parametric" },
      ],
      tags: ["SolidWorks", "Reverse engineering", "Parametric modeling", "GD&T", "BOM"],
      links: [],
    },
    {
      title: "FSAE Vehicle Maintenance Stands",
      category: "Formula Electric",
      year: 2026,
      role: "Designer & fabricator",
      team: "UW Formula Electric, Chassis",
      timeline: "Jan – Mar 2026",
      summary: "4130 steel stands, TIG welded and machined to ±0.1 mm, that give clearance to remove the high-voltage battery.",
      challenge: [
        "The team needed to hold the car securely off the ground, with enough clearance to remove the high-voltage battery and service the car.",
      ],
      process: [
        "Designed the stands in 4130 steel.",
        "TIG welded the frames and machined parts on the lathe and mill.",
        "Wrote a Standard Operating Procedure for lifting the car safely.",
      ],
      results: [
        "±0.1 mm tolerance and 0.0° parallel alignment.",
        "Clearance for high-voltage battery removal.",
        "A lifting SOP that keeps the team fully compliant with its safety protocols.",
      ],
      learned: [],
      cover: { src: "images/projects/stands-1.jpg", caption: "Car on the stands" },
      contextImages: [
        { src: "images/projects/stands-2.jpg", caption: "Stand design" },
      ],
      processImages: [
        { src: "images/projects/stands-3.jpg", caption: "Welding" },
      ],
      resultsImages: [
        { src: "images/projects/stands-1.jpg", caption: "Car on the stands" },
      ],
      stats: [
        { label: "tolerance",   value: "±0.1 mm" },
        { label: "parallelism", value: "0.0°" },
        { label: "material",    value: "4130" },
      ],
      tags: ["SolidWorks", "TIG welding", "Lathe", "Mill", "SOP writing"],
      links: [],
    },
    {
      title: "Ball Joint Testing & Validation",
      category: "Musashi",
      year: 2026,
      role: "R&D Testing co-op",
      team: "R&D Testing, Musashi",
      timeline: "Fall 2026",
      summary: "Prototype correlation testing and production validation of ball joints and control arms against customer specs.",
      challenge: [
        "Prototype and production suspension parts had to be proven against customer specs and tolerances, on weekly deadlines.",
      ],
      process: [
        "Ran a prototype correlation study measuring oscillation and running torque (fast and slow), breakaway torque, and stick-slip.",
        "Verified ball joints with oscillation, torque, and lift durability tests.",
        "Used statistical lot sampling: 6 parts randomly selected from a 40-unit lot stood in for the whole batch. Axial lift was analyzed with hysteresis loop graphs.",
        "Assembled control arms to strict customer tolerances and ran CMM, surface quality, grease burn, caulking validation, and straightness checks.",
      ],
      results: [
        "More than 200 ball joints verified for functional compliance.",
        "More than 500 tests on more than 150 parts for the correlation study.",
        "More than 150 control arms assembled to customer tolerances.",
      ],
      learned: [],
      cover: { src: "images/projects/ball-joint-1.jpg", caption: "Ball joint on the torque test machine" },
      contextImages: [
        { src: "images/projects/ball-joint-1.jpg", caption: "Ball joint on the torque test machine" },
      ],
      processImages: [
        { src: "images/projects/ball-joint-3.jpg", caption: "Control arm assembly" },
      ],
      resultsImages: [
        { src: "images/projects/ball-joint-2.jpg", caption: "Axial lift hysteresis loop" },
      ],
      stats: [
        { label: "ball joints",  value: "200+" },
        { label: "tests",        value: "500+" },
        { label: "control arms", value: "150+" },
      ],
      tags: ["Torque testing", "Durability testing", "CMM", "SPC / lot sampling", "Data acquisition"],
      links: [],
    },
    {
      title: "Chassis Frame",
      category: "Formula Electric",
      year: "Upcoming",
      upcoming: true,
      role: "Tacking & welding",
      team: "UW Formula Electric, Chassis",
      summary: "Next up: tacking and welding the car's chassis frame.",
      process: [
        "I'll be tacking and welding the car's frame, building on the welding experience from the mock front bulkhead and the vehicle stands. I'll update this record as the build progresses.",
      ],
      cover: { src: "images/projects/frame-1.jpg", caption: "Frame build" },
      processImages: [
        { src: "images/projects/frame-1.jpg", caption: "Frame build" },
      ],
      tags: ["TIG welding", "Tacking", "Fabrication"],
      links: [],
    },
    {
      title: "VEX Automated Pipetting Machine",
      category: "Robotics",
      year: 2026,
      role: "Mechanical design & integration",
      team: "Course project team",
      timeline: "May – Jul 2026",
      summary: "A course project: a VEX pipetting machine coded in C++, packaged into a 60 cm footprint on a $100 budget.",
      challenge: [
        "For a course project, we had to automate pipetting with the VEX platform, fitting the whole machine within a 60 cm footprint on a $100 budget.",
      ],
      process: [
        "Integrated the CAD packaging of the machine's 3 subsystems and resolved interferences between them.",
        "Made custom structural parts by 3D printing and laser cutting.",
        "Programmed the machine in C++.",
        "Tested and calibrated the system iteratively to improve accuracy.",
      ],
      results: [
        "Volumetric error at or below 20% across all pipetting volumes.",
        "Fit within the 60 cm footprint.",
        "Stayed within the $100 budget.",
      ],
      learned: [],
      cover: { src: "images/projects/pipetting-1.jpg", caption: "Pipetting machine" },
      contextImages: [
        { src: "images/projects/pipetting-2.jpg", caption: "CAD packaging" },
      ],
      processImages: [
        { src: "images/projects/pipetting-process.jpg", caption: "Building and testing" },
      ],
      resultsImages: [
        { src: "images/projects/pipetting-1.jpg", caption: "Pipetting machine" },
      ],
      stats: [
        { label: "footprint",  value: "60 cm" },
        { label: "budget",     value: "$100" },
        { label: "vol. error", value: "≤20%" },
      ],
      tags: ["C++", "VEX", "SolidWorks", "AutoCAD", "3D printing", "Laser cutting"],
      links: [],
    },
    {
      title: "Pedal Welding Jigs",
      category: "Formula Electric",
      year: 2026,
      role: "Designer & manufacturer",
      team: "UW Formula Electric, Chassis",
      timeline: "Jan – Apr 2026",
      summary: "Custom welding jigs that hold pedal clevis position and concentricity to ±0.1 mm.",
      challenge: [
        "Welding can pull parts out of position, so the pedal clevises needed to be held exactly in place while they were welded.",
      ],
      process: [
        "Designed and manufactured custom pedal welding jigs.",
      ],
      results: [
        "Clevis positioning and concentricity held to ±0.1 mm.",
      ],
      learned: [],
      cover: { src: "images/projects/jigs-1.jpg", caption: "Pedal welding jig" },
      contextImages: [
        { src: "images/projects/pedal-jig-context.jpg", caption: "The pedal assembly" },
      ],
      processImages: [
        { src: "images/projects/jigs-1.jpg", caption: "Pedal welding jig" },
      ],
      resultsImages: [
        { src: "images/projects/pedal-jig-results.jpg", caption: "Welded pedal" },
      ],
      stats: [
        { label: "positioning", value: "±0.1 mm" },
      ],
      tags: ["Jig design", "Welding", "SolidWorks"],
      links: [],
    },
    {
      title: "Headrest Locating Jig",
      category: "Formula Electric",
      year: 2026,
      role: "Designer",
      team: "UW Formula Electric, Chassis",
      timeline: "Jan – Apr 2026",
      summary: "A jig that aligns the headrest during mounting so the car meets FSAE rollover safety rules.",
      challenge: [
        "The headrest has to sit in the right position to meet FSAE rollover safety rules, so it needs to be mounted accurately every time.",
      ],
      process: [
        "Designed a locating jig that holds the headrest in alignment while it's mounted.",
      ],
      results: [
        "Accurate, repeatable headrest placement that keeps the car compliant.",
      ],
      learned: [],
      cover: { src: "images/projects/jig-2.jpg", caption: "Headrest locating jig" },
      contextImages: [
        { src: "images/projects/headrest-context.jpg", caption: "The headrest" },
      ],
      processImages: [
        { src: "images/projects/jig-2.jpg", caption: "Headrest locating jig" },
      ],
      resultsImages: [
        { src: "images/projects/headrest-results.jpg", caption: "Headrest mounted in the car" },
      ],
      tags: ["Jig design", "SolidWorks", "FSAE rules", "Rollover safety"],
      links: [],
    },
    {
      title: "Pedal Heel Cups",
      category: "Formula Electric",
      year: 2026,
      role: "Designer",
      team: "UW Formula Electric, Chassis",
      timeline: "Jan – Apr 2026",
      summary: "Heel cups made 25% lighter by switching from rivets to epoxy bonding, and positioned for multiple driver heights.",
      challenge: [
        "The heel cups needed to be lighter, and positioned so drivers of different heights get consistent pedal control.",
      ],
      process: [
        "Switched the heel cups from rivets to epoxy bonding.",
        "Validated the bond with shear analysis.",
        "Ran a positioning study across multiple driver heights.",
      ],
      results: [
        "25% less mass.",
        "Heel cup positions chosen for better pedal control across driver heights.",
      ],
      learned: [],
      cover: { src: "images/projects/heel-cups-1.jpg", caption: "Pedal heel cups" },
      contextImages: [
        { src: "images/projects/heel-cups-context.jpg", caption: "Original riveted heel cups" },
      ],
      processImages: [
        { src: "images/projects/heel-cups-process.jpg", caption: "Positioning study" },
      ],
      resultsImages: [
        { src: "images/projects/heel-cups-1.jpg", caption: "Pedal heel cups" },
      ],
      stats: [
        { label: "mass", value: "−25%" },
      ],
      tags: ["Epoxy bonding", "Shear analysis", "Ergonomics", "SolidWorks"],
      links: [],
    },
    {
      title: "Mock Front Bulkhead",
      category: "Formula Electric",
      year: "2025–26",
      role: "Lead on tacking & welding",
      team: "UW Formula Electric, Chassis",
      timeline: "2025–26 season",
      summary: "I led the tacking and welding of a mock front bulkhead used to test the impact attenuator.",
      challenge: [
        "The team needed a mock front bulkhead to run quasi-static testing of the impact attenuator.",
      ],
      process: [
        "Was in charge of tacking and TIG welding the mock front bulkhead.",
      ],
      results: [
        "A test-ready bulkhead for quasi-static testing of the impact attenuator.",
      ],
      learned: [],
      cover: { src: "images/projects/bulkhead-1.jpg", caption: "Mock front bulkhead" },
      processImages: [
        { src: "images/projects/bulkhead-1.jpg", caption: "Mock front bulkhead" },
      ],
      resultsImages: [
        { src: "images/projects/bulkhead-2.jpg", caption: "Impact attenuator test" },
      ],
      tags: ["TIG welding", "Tacking", "Fabrication", "Impact attenuator"],
      links: [],
    },
    {
      title: "Taper Holders",
      category: "Musashi",
      year: 2026,
      role: "Designer",
      team: "R&D Testing, Musashi",
      timeline: "Fall 2026",
      summary: "A family of 3D-printed taper holders built from one SolidWorks model using configurations.",
      challenge: [
        "The lab needed taper holders in several sizes.",
      ],
      process: [
        "Designed the taper holders as a single SolidWorks part with configurations, so one model produces every size.",
        "3D-printed the holders.",
      ],
      results: [
        "One model covers every size needed.",
      ],
      learned: [
        "How taper dimensions are specified and formatted on engineering drawings.",
      ],
      cover: { src: "images/projects/taper-1.jpg", caption: "Printed taper holders" },
      processImages: [
        { src: "images/projects/taper-2.jpg", caption: "SolidWorks configurations" },
      ],
      resultsImages: [
        { src: "images/projects/taper-1.jpg", caption: "Printed taper holders" },
      ],
      tags: ["SolidWorks configurations", "3D printing", "Taper dimensioning"],
      links: [],
    },
  ],

  // ---------- Skills ("Credits") ----------
  skills: [
    { group: "Design & Analysis",     items: ["SolidWorks", "AutoCAD", "Ansys Mechanical", "Ansys ACP", "SolidWorks FEA", "GD&T", "Parametric modeling"] },
    { group: "Fabrication",           items: ["TIG welding", "Spot welding", "Lathe", "Mill", "3D printing", "Laser cutting", "Composite layup"] },
    { group: "Testing & Metrology",   items: ["CMM", "Sensor calibration", "Torque & lift testing", "Uncertainty analysis", "SPC / lot sampling"] },
    { group: "Software & Data",       items: ["MATLAB", "Python", "Java", "C++", "LabVIEW", "Excel"] },
  ],

  // ---------- Contact ----------
  contactHeadline: "Let's build something together.",
  contactText: "I'm currently looking for a Summer 2027 co-op. If you think I'd be a good fit for your team, my inbox is open.",

  // A little message for anyone who opens the browser dev console
  consoleMessage: "Thanks for looking under the hood. Feel free to reach out.",
};
