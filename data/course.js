/*
 * Course outline for the Office Machine Mechanic study app.
 *
 * The structure follows two published international programmes:
 *   - Québec "Business Equipment Technical Service" (program 5765, 21 modules)
 *   - Australia "UEE30107 Certificate III in Business Equipment"
 * Their topics are regrouped here into 17 study modules, plus two extension modules (m18 ATMs, m19 shredders). Lesson text, quiz
 * questions and flashcards are original writing for this app.
 *
 * Module content lives in data/modules/mNN.js and registers itself with
 * OMM.registerModule(). Titles, areas and syllabus links come from this file.
 */
(function (root) {
  'use strict';

  var Q = 'Québec 5765';
  var A = 'Australia UEE30107';

  var course = {
    id: 'omm',
    title: 'Office Machine Mechanic',
    subtitle: 'Study guide for the programme of study',
    version: 1,
    passMark: 70,

    areas: [
      { id: 'foundations', label: 'Foundations', blurb: 'Safe working, tools, measuring and technical documents.' },
      { id: 'diagnosis', label: 'Diagnosis and repair', blurb: 'Electrical, mechanical, analogue, power and digital faults, and how to repair them.' },
      { id: 'computing', label: 'Computing and networks', blurb: 'Operating systems, network links and microcomputer hardware.' },
      { id: 'equipment', label: 'Office equipment servicing', blurb: 'Printers, photocopiers, multifunction products and sales registration equipment.' },
      { id: 'practice', label: 'Service practice', blurb: 'Supporting customers remotely and running service work properly.' }
    ],

    modules: [
      {
        id: 'm01', number: 1, area: 'foundations',
        title: 'Workshop safety and professional conduct', short: 'Safety',
        syllabus: [
          Q + ' module 1: The trade and the training process',
          Q + ' module 12: Professional relationships',
          A + ' UEENEEE001B: Apply OHS practices in the workplace',
          A + ' UEENEEE037B: Document occupational hazards and risks in electrotechnology',
          A + ' UEENEEC013B: Participate in business equipment work and competency development activities'
        ]
      },
      {
        id: 'm02', number: 2, area: 'foundations',
        title: 'Tools, measuring and technical documents', short: 'Tools',
        syllabus: [
          Q + ' module 3: Researching information',
          A + ' UEENEEE007B: Use drawings, diagrams, schedules and manuals',
          A + ' UEENEEE005B: Fix and secure equipment'
        ]
      },
      {
        id: 'm03', number: 3, area: 'diagnosis',
        title: 'Electrical circuits and faults', short: 'Electrical',
        syllabus: [
          Q + ' module 2: Diagnosing a malfunction in electrical circuits',
          A + ' UEENEEE003B: Solve problems in extra-low voltage single path circuits',
          A + ' UEENEEE004B: Solve problems in multiple path d.c. circuits'
        ]
      },
      {
        id: 'm04', number: 4, area: 'diagnosis',
        title: 'Mechanical systems and faults', short: 'Mechanical',
        syllabus: [
          Q + ' module 6: Diagnosing a malfunction of mechanical origin',
          A + ' UEENEEE002B: Dismantle, assemble and fabricate electrotechnology components'
        ]
      },
      {
        id: 'm05', number: 5, area: 'diagnosis',
        title: 'Repairing and adjusting parts', short: 'Repair',
        syllabus: [
          Q + ' module 4: Repairing and adjusting parts',
          A + ' UEENEEH002B: Carry out basic repairs to electronic apparatus by replacement of components',
          A + ' UEENEEH003B: Carry out routine repairs to business equipment'
        ]
      },
      {
        id: 'm06', number: 6, area: 'diagnosis',
        title: 'Analogue electronics', short: 'Analogue',
        syllabus: [
          Q + ' module 8: Diagnosing a malfunction in analogue circuits',
          A + ' UEENEEH007B: Carry out repairs of predictable faults in general electronic apparatus',
          A + ' UEENEEH013B: Troubleshoot amplifiers',
          A + ' UEENEEH039B: Troubleshoot basic amplifiers',
          A + ' UEENEEH014B: Troubleshoot frequency dependent circuits'
        ]
      },
      {
        id: 'm07', number: 7, area: 'diagnosis',
        title: 'Power supplies', short: 'Power',
        syllabus: [
          Q + ' module 8: Diagnosing a malfunction in analogue circuits (linear and switched-mode power supplies)',
          A + ' UEENEEH011B: Troubleshoot d.c. power supplies with single phase input',
          A + ' UEENEEH038B: Find and repair faults in complex power supplies'
        ]
      },
      {
        id: 'm08', number: 8, area: 'diagnosis',
        title: 'Digital electronics', short: 'Digital',
        syllabus: [
          Q + ' module 10: Diagnosing a malfunction in digital circuits',
          A + ' UEENEEH012B: Troubleshoot digital subsystems'
        ]
      },
      {
        id: 'm09', number: 9, area: 'computing',
        title: 'Operating systems and software servicing', short: 'Operating systems',
        syllabus: [
          Q + ' module 9: Servicing operating systems',
          A + ' UEENEED001B: Use basic computer applications relevant to a workplace'
        ]
      },
      {
        id: 'm10', number: 10, area: 'computing',
        title: 'Networks and communication links', short: 'Networks',
        syllabus: [
          Q + ' module 7: Establishing communication links',
          Q + ' module 15: Interpretation of a network structure'
        ]
      },
      {
        id: 'm11', number: 11, area: 'computing',
        title: 'Microcomputer hardware service', short: 'PC hardware',
        syllabus: [
          Q + ' module 13: After-sales service on microcomputers'
        ]
      },
      {
        id: 'm12', number: 12, area: 'equipment',
        title: 'Printers, scanners and monitors', short: 'Printers',
        syllabus: [
          Q + ' module 18: After-sales service on microcomputer peripherals',
          A + ' UEENEEH021B: Find and repair faults in high volume office equipment'
        ]
      },
      {
        id: 'm13', number: 13, area: 'equipment',
        title: 'Photocopiers', short: 'Photocopiers',
        syllabus: [
          Q + ' module 14: After-sales service on photocopiers',
          A + ' UEENEEH021B: Find and repair faults in high volume office equipment',
          A + ' UEENEEH003B: Carry out routine repairs to business equipment'
        ]
      },
      {
        id: 'm14', number: 14, area: 'equipment',
        title: 'Multifunction equipment, fax and finishers', short: 'Multifunction',
        syllabus: [
          Q + ' module 11: After-sales service on multifunction equipment',
          Q + ' module 16: After-sales service on photocopier peripherals'
        ]
      },
      {
        id: 'm15', number: 15, area: 'equipment',
        title: 'Sales registration equipment', short: 'Cash registers',
        syllabus: [
          Q + ' module 19: After-sales service on sales registration equipment'
        ]
      },
      {
        id: 'm16', number: 16, area: 'practice',
        title: 'Remote technical support', short: 'Remote support',
        syllabus: [
          Q + ' module 20: Remote technical support',
          A + ' UEENEEC010B: Deliver a service to customers'
        ]
      },
      {
        id: 'm17', number: 17, area: 'practice',
        title: 'Service reports, parts and business administration', short: 'Admin',
        syllabus: [
          Q + ' module 17: Administrative tasks',
          A + ' UEENEEC001B: Maintain documentation',
          A + ' UEENEEC002B: Source and purchase material/parts for installation or service jobs',
          A + ' UEENEEC003B: Provide quotations for installation or service jobs',
          A + ' UEENEEE009B: Comply with scheduled and preventative maintenance program processes',
          A + ' UEENEEK042A: Participate in environmentally sustainable work practices'
        ]
      },
      {
        id: 'm18', number: 18, area: 'equipment',
        title: 'ATMs and cash-handling equipment', short: 'ATMs',
        syllabus: [
          'Extension module: automated teller machines are not listed in ' + Q + ' or ' + A + ', and were added for this app'
        ]
      },
      {
        id: 'm19', number: 19, area: 'equipment',
        title: 'Paper shredders', short: 'Shredders',
        syllabus: [
          'Extension module: paper shredders are studied in depth here and were added for this app'
        ]
      }
    ],

    /* Devices for the fault library. Each has a file data/devices/<id>.js with its groups and faults. */
    devices: [
      { id: 'laser', title: 'Laser printers', blurb: 'Mono and colour laser and LED printers.', modules: ['m12', 'm07', 'm04'] },
      { id: 'inkjet', title: 'Inkjet printers', blurb: 'Printers that fire ink from a print head.', modules: ['m12'] },
      { id: 'dotmatrix', title: 'Dot-matrix printers', blurb: 'Impact printers for multipart forms and continuous paper.', modules: ['m12'] },
      { id: 'receipt', title: 'Thermal receipt printers', blurb: 'Receipt and label printers used with tills.', modules: ['m15'] },
      { id: 'copier', title: 'Photocopiers', blurb: 'Analogue and digital copiers, mono and colour.', modules: ['m13', 'm07', 'm04'] },
      { id: 'mfp', title: 'Multifunction products', blurb: 'Print, copy, scan and fax in one machine.', modules: ['m14', 'm10'] },
      { id: 'fax', title: 'Fax machines', blurb: 'Stand-alone and built-in fax.', modules: ['m14', 'm10'] },
      { id: 'scanner', title: 'Scanners', blurb: 'Flatbed scanners and document feeders.', modules: ['m12', 'm13'] },
      { id: 'finisher', title: 'Finishers and staplers', blurb: 'Sorters, staplers, punches and booklet makers.', modules: ['m14'] },
      { id: 'shredder', title: 'Paper shredders', blurb: 'Strip-cut, cross-cut and micro-cut shredders for confidential paper.', modules: ['m19'] },
      { id: 'monitor', title: 'Monitors and displays', blurb: 'LCD and LED-backlit monitors.', modules: ['m12'] },
      { id: 'pc', title: 'Desktop computers', blurb: 'Office PCs: hardware, operating system and drivers.', modules: ['m11', 'm09'] },
      { id: 'network', title: 'Network links', blurb: 'Cables, switches, addresses and connections.', modules: ['m10'] },
      { id: 'pos', title: 'Cash registers and POS terminals', blurb: 'Tills, drawers, displays and payment devices.', modules: ['m15'] },
      { id: 'barcode', title: 'Barcode scanners and scales', blurb: 'Retail scanners and weighing scales.', modules: ['m15'] },
      { id: 'atm', title: 'ATMs', blurb: 'Cash dispensers and recyclers.', modules: ['m18'] }
    ],

    /* Diagram names that lesson blocks may reference: { t: 'diagram', name: '...' }.
       The drawings themselves are in js/diagrams.js. */
    diagrams: [
      'ohm-triangle',
      'series-parallel',
      'rectifier-chain',
      'smps-block',
      'xerography-cycle',
      'network-topologies',
      'paper-path',
      'hierarchy-controls',
      'warning-signs',
      'isolation-sequence',
      'screw-heads',
      'multimeter-panel',
      'scope-screen',
      'metric-prefixes',
      'ac-waveform',
      'live-neutral-earth',
      'diagnosis-loop',
      'half-split',
      'gear-ratio',
      'drive-types',
      'solder-joints',
      'diode-symbols',
      'transistor-switch',
      'rc-charging',
      'opamp-gain',
      'photo-interrupter',
      'power-rails-map',
      'binary-place-values',
      'logic-gates',
      'microcontroller-block',
      'os-layers',
      'boot-sequence',
      'network-layers',
      'rj45-t568',
      'fax-call-phases',
      'pc-architecture',
      'inkjet-head',
      'scanner-optics',
      'repeating-defect',
      'developer-unit',
      'fuser-cross-section',
      'mfp-structure',
      'scan-to-flow',
      'finisher-path',
      'shredder-cutters',
      'laser-unit',
      'drum-layers',
      'image-voltages',
      'toner-particle',
      'tandem-colour',
      'inkjet-carriage',
      'lcd-layers',
      'adf-duplex',
      'stepper-motor',
      'shredder-circuit',
      'receipt-printer-parts',
      'drawer-signal',
      'ean13',
      'support-levels',
      'remote-support-flow',
      'service-job-flow',
      'atm-layout',
      'note-dispenser-path',
      'atm-host-flow'
    ],

    /* Photographs that lesson blocks may reference: { t: 'photo', name: '...' }. Files are images/photos/<name>.jpg. */
    photos: {
      "laser-scanner-unit": {
        "alt": "Opened laser scanner unit with five numbered parts",
        "caption": "An opened laser scanner unit. 1 laser diode, 2 collimating and focusing lenses, 3 scan correction lens, 4 polygon mirror on its motor, 5 motor driver chip.",
        "author": "Ulfbastel",
        "licence": "Public domain",
        "licenceUrl": "",
        "source": "https://commons.wikimedia.org/wiki/File:Laser_printer_canner_unit.jpg",
        "w": 960,
        "h": 719
      },
      "colour-drum-units": {
        "alt": "Four stacked drum units with green drums",
        "caption": "Four drum units from a colour machine, one for each colour. The green rollers are the photoconductor drums.",
        "author": "Raimond Spekking",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Xerox_WorkCentre_6605_-_photoconductor_drums-8895.jpg",
        "w": 960,
        "h": 810
      },
      "opc-drum": {
        "alt": "Long green photoconductor drum",
        "caption": "A bare photoconductor drum removed from its unit. Never touch the coating of a drum you intend to use.",
        "author": "Raimond Spekking",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Xerox_WorkCentre_6605_-_photoconductor_drum-8998.jpg",
        "w": 960,
        "h": 481
      },
      "toner-bottle": {
        "alt": "Black cylindrical toner container",
        "caption": "A black toner container of the kind used in many copiers.",
        "author": "Adamantios",
        "licence": "CC BY-SA 3.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Toner-container-black-0a.jpg",
        "w": 960,
        "h": 720
      },
      "toner-cartridge": {
        "alt": "Black laser toner cartridge, front view",
        "caption": "A used black toner cartridge from a laser multifunction printer.",
        "author": "W.carter",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Samsung_laser_toner_cartridge_front_view.jpg",
        "w": 960,
        "h": 493
      },
      "office-copier": {
        "alt": "Office multifunction copier",
        "caption": "A floor-standing digital copier with document feeder, touch panel and paper trays.",
        "author": "Solomon203",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Sharp_MX-M465_of_Aurora_Office_Equipment_20161029.jpg",
        "w": 960,
        "h": 1280
      },
      "inkjet-print-head": {
        "alt": "Underside of an inkjet print head",
        "caption": "Close view of an inkjet print head. The nozzle plates are the fine striped areas.",
        "author": "André Karwath aka Aka",
        "licence": "CC BY-SA 2.5",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Canon_S520_ink_jet_printer_-_print_head.jpg",
        "w": 960,
        "h": 683
      },
      "inkjet-cartridge": {
        "alt": "Two views of an inkjet cartridge",
        "caption": "A black inkjet cartridge with a built-in print head, shown from the label side and the contact side.",
        "author": "MarcoTangerino",
        "licence": "Public domain",
        "licenceUrl": "",
        "source": "https://commons.wikimedia.org/wiki/File:HP_Inkjet_Black_Print_Cartridge_21.jpg",
        "w": 960,
        "h": 585
      },
      "dot-matrix-printer": {
        "alt": "Dot-matrix printer on a desk",
        "caption": "A 24-pin dot-matrix printer.",
        "author": "Corvair",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Fujitsu_DL3300_dot_matrix_printer.JPG",
        "w": 960,
        "h": 720
      },
      "flatbed-scanner": {
        "alt": "Open flatbed scanner",
        "caption": "A flatbed scanner with the lid open, showing the platen glass.",
        "author": "Santeri Viinamäki",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Epson_V850_scanner_open_20230920.jpg",
        "w": 960,
        "h": 814
      },
      "office-shredder": {
        "alt": "Grey shredder with paper strips",
        "caption": "A small office shredder head seen from above, with its feed slot.",
        "author": "Unknown author",
        "licence": "Public domain",
        "licenceUrl": "",
        "source": "https://commons.wikimedia.org/wiki/File:Niszczarka_dokumentow.jpg",
        "w": 800,
        "h": 599
      },
      "shredder-inside": {
        "alt": "Opened shredder head showing cutters, motor and board",
        "caption": "Inside a shredder head: cutter block, motor, gears, wiring and control board. Unplug before opening.",
        "author": "Raimond Spekking",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Paper_shredder_-_detail-9831.jpg",
        "w": 960,
        "h": 585
      },
      "shredder-blades": {
        "alt": "Close view of shredder cutter discs",
        "caption": "Close view of the cutter discs. They stay sharp with the power off.",
        "author": "Ajay Suresh",
        "licence": "CC BY 2.0",
        "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Paper_Shredder_-_Blades_(49819760827).jpg",
        "w": 960,
        "h": 600
      },
      "fax-machine": {
        "alt": "Desktop fax machine",
        "caption": "A desktop fax machine with inkjet printing and a telephone handset.",
        "author": "Pittigrilli",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Samsung_SF-370_fax_with_inkjet_printing.jpg",
        "w": 960,
        "h": 752
      },
      "document-feeder": {
        "alt": "Document feeder and control panel",
        "caption": "An automatic document feeder on top of a multifunction printer, above the control panel.",
        "author": "Raimond Spekking",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Xerox_WorkCentre_6605_-7610.jpg",
        "w": 960,
        "h": 540
      },
      "stepper-motor-photo": {
        "alt": "Square stepper motor with wires",
        "caption": "A stepper motor taken from a flatbed scanner.",
        "author": "Raimond Spekking",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:HP_ScanJet_5p_-_stepper_motor_STH-39D1126-02-1885.jpg",
        "w": 960,
        "h": 540
      },
      "digital-multimeter": {
        "alt": "Digital multimeter and probes",
        "caption": "A digital multimeter with its test leads.",
        "author": "Jacek Halicki",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:2017_Cyfrowy_miernik_uniwersalny.jpg",
        "w": 960,
        "h": 691
      },
      "crimping-tool": {
        "alt": "Orange-handled crimping pliers",
        "caption": "Crimping pliers for modular connectors such as RJ45 and RJ11.",
        "author": "Magma",
        "licence": "CC BY-SA 3.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Crimpt%C3%A5ng_f%C3%B6r_modul%C3%A4r_kontakt_RJ11_och_RJ45_Crimping_pliers.jpg",
        "w": 960,
        "h": 543
      },
      "wireless-router": {
        "alt": "Wi-Fi router with antennas",
        "caption": "A wireless router with external antennas.",
        "author": "Dinkun Chen",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg",
        "w": 960,
        "h": 649
      },
      "smps-board": {
        "alt": "Small switch-mode power supply board",
        "caption": "The board from a small 5 V, 1 A switch-mode supply. Machine supplies are larger but have the same stages.",
        "author": "Suyash Dwivedi",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:AC-to-DC_5_Volts_1A_switching_power_supply_circuit_board_(6).jpg",
        "w": 960,
        "h": 640
      },
      "ups-rear": {
        "alt": "Rear panel of an uninterruptible power supply",
        "caption": "The rear of a UPS, with its mains inlet and outlet sockets.",
        "author": "Amakuru",
        "licence": "CC BY-SA 3.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "source": "https://commons.wikimedia.org/wiki/File:UPSRearView.jpg",
        "w": 913,
        "h": 1621
      },
      "pc-motherboard": {
        "alt": "Computer motherboard seen from above",
        "caption": "A desktop computer motherboard.",
        "author": "Jacek Halicki",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:2023_P%C5%82yta_g%C5%82%C3%B3wna_ASRock_A320M-DVS.jpg",
        "w": 960,
        "h": 1045
      },
      "laptop-parts": {
        "alt": "Disassembled laptop",
        "caption": "A laptop taken apart. Keep screws and parts in order.",
        "author": "Tulumnes",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Disassembled_laptop.jpg",
        "w": 960,
        "h": 1280
      },
      "barcode-scanner": {
        "alt": "Handheld barcode scanner",
        "caption": "A handheld barcode scanner.",
        "author": "Raimond Spekking",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Honeywell_4600g-8661.jpg",
        "w": 960,
        "h": 640
      },
      "cash-register": {
        "alt": "Cash register with coloured keys",
        "caption": "An electronic cash register with a keyboard and cash drawer.",
        "author": "Maksym Kozlenko",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:2022-12-19_Cash_register_Oka.jpg",
        "w": 960,
        "h": 720
      },
      "atm-photo": {
        "alt": "Free-standing automated teller machine",
        "caption": "A free-standing lobby ATM.",
        "author": "Artaxerxes",
        "licence": "CC BY-SA 3.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Automated_teller_machine_downtown_Harrisonburg_VA_July_2012.jpg",
        "w": 960,
        "h": 1280
      },
      "flat-cable-connectors": {
        "alt": "Two flat cables beside their connectors",
        "caption": "Flat flexible cables and zero insertion force connectors on a laptop board.",
        "author": "Zeroping",
        "licence": "CC0",
        "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:ZIF_connector_and_FFC.jpg",
        "w": 960,
        "h": 633
      },
      "motor-gear-train": {
        "alt": "Small gears fitted beside a motor",
        "caption": "A motor driving a gear train inside a mechanism.",
        "author": "tony_duell",
        "licence": "CC BY 2.0",
        "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Motor_Gears_fitted.jpg",
        "w": 960,
        "h": 720
      }
    },

    sources: [
      {
        title: 'Québec: Business Equipment Technical Service, program 5765 (Diploma of Vocational Studies, 1800 hours, 21 modules)',
        url: 'https://www.inforoutefpt.org/ministere_docs/publications/archives/PE09BusEquipTechService5765-2004.pdf'
      },
      {
        title: 'Australia: UEE30107 Certificate III in Business Equipment',
        url: 'https://training.gov.au/assets/UEE07/UEE30107_R1.pdf'
      }
    ]
  };

  root.OMM = root.OMM || {};
  root.OMM.course = course;
  root.OMM.modules = root.OMM.modules || {};
  root.OMM.registerModule = function (m) {
    root.OMM.modules[m.id] = m;
  };
  /* Diagnosis cases for a module live in data/cases/mNN.js. */
  root.OMM.cases = root.OMM.cases || {};
  root.OMM.registerCases = function (moduleId, list) {
    root.OMM.cases[moduleId] = list;
  };
  /* Fault library entries live in data/devices/<id>.js. */
  root.OMM.devices = root.OMM.devices || {};
  root.OMM.registerDevice = function (d) {
    root.OMM.devices[d.id] = d;
  };
  /* Manufacturer error codes live in data/errorcodes.js. */
  root.OMM.registerErrorCodes = function (d) {
    root.OMM.errorCodes = d;
  };
  /* Installation guides live in data/install/<id>.js. */
  root.OMM.installs = root.OMM.installs || {};
  root.OMM.registerInstall = function (d) {
    root.OMM.installs[d.id] = d;
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = course;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
