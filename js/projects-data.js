var projectsData = {
  "ac-ev-charger-plastic": {
    title: "AC EV Charger",
    badge: "Plastic",
    badgeClass: "plastic",
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
    summary: "PC+ABS enclosure with IP65 protection. Injection molded, surface modeled in Creo Parametric. Successfully prototyped.",
    images: ["pictures/AC-EV-Charger-Plastic.png"],
    details: [
      "Designed a compact, ergonomic AC EV charger enclosure using Creo Parametric, with a focus on aesthetics, functionality, and manufacturability.",
      "Developed complex surface models to achieve a modern, consumer-friendly appearance while maintaining structural integrity.",
      "Optimized gasket sealing interfaces to achieve IP65 protection against dust and water ingress.",
      "Conducted DFM reviews to ensure injection moldability, uniform wall thickness, draft angles, and proper ejection.",
      "Collaborated with mold makers and prototyping teams to validate the design through rapid prototyping and iterative refinements."
    ],
    specs: [
      { label: "Application", value: "EV Charging" },
      { label: "Material", value: "PC+ABS (High impact strength, UV resistance, thermal stability)" },
      { label: "Protection", value: "IP65" },
      { label: "Software", value: "Creo Parametric" },
      { label: "Manufacturing", value: "Injection Molding" },
      { label: "Role", value: "Mechanical Design Engineer" },
      { label: "Status", value: "Successfully Prototyped" }
    ],
    contributions: ["Plastic Product Design", "Surface Modeling", "Part Assembly", "Engineering Drawings", "DFM Review", "Sealing Design", "Prototype Support"],
    prev: null,
    next: "usb-ac-charger"
  },

  "usb-ac-charger": {
    title: "USB A&C Charger",
    badge: "Plastic",
    badgeClass: "plastic",
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
    summary: "IP65 rated USB Type-A & Type-C charging module enclosure. PC+ABS material, injection molded design in Creo.",
    images: ["pictures/USB-Charger-socket-3D-view.png", "pictures/USB-Charger-socket-front-view.png"],
    details: [
      "Designed a dual-port USB charging module enclosure (Type-A and Type-C) for integrated use in public charging stations and kiosks.",
      "Created precision plastic part geometry to accommodate PCB assemblies, LED indicators, and sealing components within a compact form factor.",
      "Achieved IP65 protection through careful sealing interface design, including overmolded gaskets and screw boss optimization.",
      "Performed tolerance stack-up analysis to ensure proper fit between plastic housing, USB ports, and sealing elements.",
      "Supported prototype development with 3D-printed verification parts before final injection mold tooling."
    ],
    specs: [
      { label: "Application", value: "Charging" },
      { label: "Material", value: "PC+ABS (High impact strength, UV resistance, thermal stability)" },
      { label: "Protection", value: "IP65" },
      { label: "Software", value: "Creo Parametric" },
      { label: "Manufacturing", value: "Injection Molding" },
      { label: "Role", value: "Mechanical Design Engineer" },
      { label: "Status", value: "Successfully Prototyped" }
    ],
    contributions: ["Plastic Product Design", "Surface Modeling", "Part Assembly", "Engineering Drawings", "DFM Review", "Sealing Design", "Prototype Support"],
    prev: "ac-ev-charger-plastic",
    next: "vfd-control-panels"
  },

  "vfd-control-panels": {
    title: "VFD Control Panels",
    badge: "Sheet Metal",
    badgeClass: "sheetmetal",
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="2"/><path d="M8 2v20M16 2v20M2 8h20M2 16h20"/></svg>`,
    summary: "IP42 sheet metal enclosure for compressor controllers. CRCA steel with powder-coated finish. Fabricated.",
    images: ["pictures/Industrial-VFD-panels-IP42-Sheet-Metal.jpg"],
    details: [
      "Designed IP42 sheet metal enclosures for Variable Frequency Drive (VFD) compressor control systems.",
      "Optimized enclosure layout for heat dissipation, component mounting, and cable management using Creo Parametric.",
      "Applied sheet metal design best practices including bend allowance calculation, relief cuts, and formed features for rigidity.",
      "Created detailed manufacturing drawings with proper GD&T for fabrication and assembly.",
      "Coordinated with sheet metal fabricators to resolve manufacturing challenges and ensure quality output."
    ],
    specs: [
      { label: "Application", value: "Compressor Controller" },
      { label: "Material", value: "CRCA Steel with powder-coated finish" },
      { label: "Protection", value: "IP42" },
      { label: "Software", value: "Creo Parametric" },
      { label: "Manufacturing", value: "Sheet Metal Fabrication" },
      { label: "Role", value: "Mechanical Design Engineer" },
      { label: "Status", value: "Successfully Prototyped" }
    ],
    contributions: ["Sheet Metal Design", "Part Assembly", "Engineering Drawings", "DFM Review", "Sealing Design", "Prototype Support"],
    prev: "usb-ac-charger",
    next: "dc-ev-charger-enclosures"
  },

  "dc-ev-charger-enclosures": {
    title: "DC EV Charger Enclosures",
    badge: "Sheet Metal",
    badgeClass: "sheetmetal",
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="2"/><path d="M12 2v20M2 12h20"/></svg>`,
    summary: "IP65 sheet metal enclosures for 60kW & 120kW DC fast chargers. CRCA steel, Creo Parametric design.",
    images: ["pictures/DC-charger-60kW.png", "pictures/DC-charger-120kW-3D.png", "pictures/DC-charger-120kW-2D.png"],
    details: [
      "Developed robust sheet metal enclosures for 60kW and 120kW DC fast-charging stations, designed for outdoor installation.",
      "Engineered weatherproof IP65 enclosures with high-strength CRCA steel fabrication and powder-coated finish for corrosion resistance.",
      "Designed internal mounting structures for power modules, cooling systems, metering, and control electronics.",
      "Incorporated ventilation and thermal management features while maintaining IP65 integrity through labyrinth sealing.",
      "Managed multiple enclosure variants (60kW and 120kW) with shared architectural platforms for cost-efficient manufacturing."
    ],
    specs: [
      { label: "Application", value: "DC Fast Charging" },
      { label: "Material", value: "CRCA Steel with powder-coated finish" },
      { label: "Protection", value: "IP65" },
      { label: "Software", value: "Creo Parametric" },
      { label: "Manufacturing", value: "Sheet Metal Fabrication" },
      { label: "Role", value: "Mechanical Design Engineer" },
      { label: "Status", value: "Successfully Prototyped" }
    ],
    contributions: ["Sheet Metal Design", "Part Assembly", "Engineering Drawings", "DFM Review", "Sealing Design", "Prototype Support"],
    prev: "vfd-control-panels",
    next: "ac-ev-charger-sheet-metal"
  },

  "ac-ev-charger-sheet-metal": {
    title: "AC EV Charger Enclosures",
    badge: "Sheet Metal",
    badgeClass: "sheetmetal",
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
    summary: "IP65 sheet metal enclosures for 3.3kW–22kW AC chargers. Multiple power variants, Creo Parametric.",
    images: ["pictures/AC-EV-Charger-sheet-metal.png"],
    details: [
      "Designed a scalable family of IP65 sheet metal enclosures for AC chargers ranging from 3.3kW to 22kW.",
      "Developed a modular platform architecture that allowed component reuse across 5 power variants, reducing tooling costs.",
      "Engineered weather-sealed enclosures with gasketed doors, hidden hinge systems, and tool-accessed fasteners for security.",
      "Created comprehensive engineering BOMs and assembly drawings for manufacturing and field installation.",
      "Supported prototyping, design validation, and production ramp-up through close collaboration with fabrication partners."
    ],
    specs: [
      { label: "Application", value: "AC EV Charging" },
      { label: "Material", value: "CRCA Steel with powder-coated finish" },
      { label: "Protection", value: "IP65" },
      { label: "Software", value: "Creo Parametric" },
      { label: "Manufacturing", value: "Sheet Metal Fabrication" },
      { label: "Role", value: "Mechanical Design Engineer" },
      { label: "Status", value: "Successfully Prototyped" }
    ],
    contributions: ["Sheet Metal Design", "Part Assembly", "Engineering Drawings", "DFM Review", "Sealing Design", "Prototype Support"],
    prev: "dc-ev-charger-enclosures",
    next: "robotic-automation-cell"
  },

  "robotic-automation-cell": {
    title: "Robotic Automation Cell",
    badge: "Automation",
    badgeClass: "automation",
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2a10 10 0 0 1 10 10c0 2.5-1 4.7-2.6 6.4"/><path d="M12 22a10 10 0 0 1-10-10c0-2.5 1-4.7 2.6-6.4"/><circle cx="12" cy="12" r="3"/></svg>`,
    summary: "Concept development & layout planning for industrial robotic automation system. Robot selection, EOAT, conveyor layout, vision integration.",
    images: ["pictures/Robotic-Automation-1.png", "pictures/Robotic-Automation-2.png", "pictures/Robotic-Automation-3.png", "pictures/Robotic-Automation-4.png", "pictures/Robotic-Automation-5.png", "pictures/Robotic-Automation-6.png"],
    details: [
      "Contributed to the concept development and layout planning of an industrial robotic automation system for product assembly.",
      "Developed the complete automation cell layout based on customer requirements and available floor space.",
      "Planned the assembly sequence and optimized the production workflow for efficient operation.",
      "Selected suitable industrial robots based on payload, reach, cycle time, and product assembly requirements.",
      "Selected robot grippers (End-of-Arm Tooling) appropriate for product handling and assembly operations.",
      "Selected pneumatic cylinders and automation components based on process requirements.",
      "Designed the conveyor system layout considering product alignment, orientation, input/output flow, and cycle time.",
      "Planned robot pedestal height and positioning to maximize workspace coverage and accessibility.",
      "Integrated vision system locations for accurate product positioning, inspection, and robotic guidance.",
      "Planned operator access areas, maintenance clearance, and safety zones in accordance with industrial layout practices.",
      "Prepared concept layouts and collaborated with cross-functional teams during system development."
    ],
    specs: [
      { label: "Application", value: "Industrial Product Assembly" },
      { label: "Domains", value: "Industrial Automation, Robotic Cell Layout, Process Flow Planning" },
      { label: "Software", value: "Creo Parametric / AutoCAD" },
      { label: "Role", value: "Mechanical Design Engineer" },
      { label: "Focus", value: "Concept Development & Layout Planning" }
    ],
    contributions: [
      "Industrial Automation", "Robotic Cell Layout", "Process Flow Planning",
      "Assembly Sequence Planning", "Robot Selection", "EOAT (Gripper) Selection",
      "Pneumatic System Planning", "Conveyor System Design", "Vision System Integration",
      "Safety & Accessibility Planning", "Manufacturing Layout Design", "Creo Parametric / AutoCAD"
    ],
    prev: "ac-ev-charger-sheet-metal",
    next: null
  }
};
