OMM.registerModule({
  "id": "m19",
  "summary": "Choose, install, maintain, dismantle and repair paper shredders, from security levels and cutting mechanisms to motors, sensors, safety devices and fault diagnosis.",
  "outcomes": [
    "Compare shredder cut types and security levels and match a machine to a job.",
    "Describe the cutting block, strippers, gear train, motor, sensors and safety devices.",
    "Calculate job time, shaft speed and duty cycle.",
    "Install a shredder and show a customer how to use it safely.",
    "Carry out preventive maintenance and replace common parts safely.",
    "Diagnose shredder faults in a logical order and prove the repair."
  ],
  "cheatsheet": [
    "Security levels P-1 to P-7: the higher the number, the smaller the piece.",
    "Strip-cut is lowest security, cross-cut is common in offices, micro-cut is finest.",
    "Unplug before touching the feed slot, the cutters or anything inside the head.",
    "Never bypass a head, door or bin switch or a thermal cut-out.",
    "Passes = total sheets ÷ sheets per pass. Shaft speed = motor speed ÷ reduction.",
    "Hum but no turn: jam, capacitor, bearing or winding. Motor turns, shafts do not: gears.",
    "Oil only with the maker’s oil or sheets. Never use flammable sprays.",
    "Discharge and check a motor capacitor before handling it."
  ],
  "lessons": [
    {
      "id": "m19-l1",
      "title": "Shredder types and security levels",
      "minutes": 7,
      "body": [
        {
          "t": "p",
          "text": "This lesson covers the kinds of paper shredder, how their cutting is rated and how to match a machine to a job. A **shredder** destroys documents so that the information on them cannot easily be read again."
        },
        {
          "t": "photo",
          "name": "office-shredder"
        },
        {
          "t": "h",
          "text": "Why offices shred"
        },
        {
          "t": "p",
          "text": "Offices hold staff files, bank details, medical records and contracts. Throwing them away whole puts people at risk and may break data protection rules. Shredding also reduces the bulk of waste paper, which can then be recycled."
        },
        {
          "t": "h",
          "text": "Cut types"
        },
        {
          "t": "table",
          "head": [
            "Type",
            "How it cuts",
            "Typical piece",
            "Use"
          ],
          "rows": [
            [
              "Strip-cut",
              "One cut along the sheet",
              "Long strips about 6 mm wide",
              "General papers"
            ],
            [
              "Cross-cut",
              "Cuts along and across",
              "About 4 × 40 mm",
              "Most offices"
            ],
            [
              "Micro-cut",
              "Many short cuts",
              "About 2 × 15 mm",
              "Confidential records"
            ]
          ],
          "caption": "Typical sizes. The maker's rating gives the exact size."
        },
        {
          "t": "h",
          "text": "Security levels"
        },
        {
          "t": "p",
          "text": "The standard **DIN 66399**, adopted internationally as **ISO/IEC 21964**, gives paper seven levels from P-1 to P-7. A higher number means smaller pieces."
        },
        {
          "t": "table",
          "head": [
            "Level",
            "Maximum particle for paper",
            "Typical use"
          ],
          "rows": [
            [
              "P-1",
              "Strips up to 12 mm wide",
              "Unimportant papers"
            ],
            [
              "P-2",
              "Strips up to 6 mm wide",
              "Internal papers"
            ],
            [
              "P-3",
              "Area up to 320 mm²",
              "Sensitive papers"
            ],
            [
              "P-4",
              "Area up to 160 mm²",
              "Personal data"
            ],
            [
              "P-5",
              "Area up to 30 mm²",
              "Confidential records"
            ],
            [
              "P-6",
              "Area up to 10 mm²",
              "Very secret records"
            ],
            [
              "P-7",
              "Area up to 5 mm²",
              "Highest secrecy"
            ]
          ],
          "caption": "Summary only. The standard also limits particle width and allows strips at P-3. Check the standard for exact limits."
        },
        {
          "t": "p",
          "text": "The same standard has other letters for other materials, such as optical discs, magnetic tape and hard drives. A paper rating says nothing about those."
        },
        {
          "t": "h",
          "text": "Size classes"
        },
        {
          "t": "table",
          "head": [
            "Class",
            "Where used",
            "Features"
          ],
          "rows": [
            [
              "Personal",
              "Home or one desk",
              "Few sheets, short run time"
            ],
            [
              "Office",
              "Shared by a team",
              "Larger bin, longer run time"
            ],
            [
              "Departmental",
              "Large offices",
              "Strong motor, continuous or long duty"
            ],
            [
              "Industrial",
              "Destruction services",
              "Conveyor feed, baling"
            ]
          ]
        },
        {
          "t": "example",
          "title": "Comparing particle areas",
          "steps": [
            "A cross-cut piece measures 4 mm × 40 mm. Area = 160 mm².",
            "A micro-cut piece measures 2 mm × 15 mm. Area = 30 mm².",
            "One A4 sheet is 210 × 297 = 62 370 mm².",
            "Cross-cut gives about 390 pieces a sheet. Micro-cut gives about 2079."
          ]
        },
        {
          "t": "note",
          "kind": "tip",
          "text": "Ask what the most sensitive document is. Choose the security level for that, then the capacity for the daily volume."
        },
        {
          "t": "note",
          "kind": "key",
          "text": "A higher security level needs more cutting, so for the same motor the machine takes fewer sheets and wears faster."
        }
      ]
    },
    {
      "id": "m19-l2",
      "title": "Mechanical construction: cutters, gears and housing",
      "minutes": 6,
      "body": [
        {
          "t": "p",
          "text": "This lesson covers the mechanical parts of a shredder and how paper moves from the slot to the bin. Most repairs involve one of these parts."
        },
        {
          "t": "photo",
          "name": "shredder-inside"
        },
        {
          "t": "h",
          "text": "The paper path"
        },
        {
          "t": "ol",
          "items": [
            "Paper enters the **feed slot**, which is narrow to keep fingers out.",
            "A sensor detects it and the motor starts.",
            "Two **cutter shafts** turn towards each other and pull it in.",
            "The discs shear and chop the paper.",
            "Strippers clear the pieces from the cutters.",
            "The pieces fall into the bin."
          ]
        },
        {
          "t": "diagram",
          "name": "shredder-cutters"
        },
        {
          "t": "h",
          "text": "The cutting block"
        },
        {
          "t": "p",
          "text": "The **cutting block** holds the two shafts, their bearings, side plates and strippers. A **strip-cut** shaft carries plain discs that overlap and shear like scissors. A **cross-cut** or **micro-cut** disc has teeth that also chop across. Shafts may be built from separate discs and spacers, or machined from one steel bar."
        },
        {
          "t": "p",
          "text": "**Strippers**, also called combs, are thin fingers that sit between the discs. They peel paper off so that it cannot wrap around the shaft. A broken or bent stripper leads to repeated jams."
        },
        {
          "t": "h",
          "text": "The gear train"
        },
        {
          "t": "p",
          "text": "The motor turns fast with little turning force. A **gear train** lowers the speed and raises the force, called **torque**. Gears also make the two shafts turn in opposite directions in step."
        },
        {
          "t": "p",
          "text": "Many small machines include plastic or fibre gears. These may be the weakest link by design, so they fail before the motor or shafts when overloaded."
        },
        {
          "t": "h",
          "text": "Bearings, frame and bin"
        },
        {
          "t": "p",
          "text": "Bearings hold the shaft ends. A worn bearing lets the shafts move apart, which leaves paper uncut and makes noise. The **head** holds motor, gears, block and electronics, and sits on the **bin** or cabinet. A switch checks that the head or door is in place."
        },
        {
          "t": "h",
          "text": "Faults you can see"
        },
        {
          "t": "table",
          "head": [
            "Sign",
            "Likely mechanical cause"
          ],
          "rows": [
            [
              "Motor runs but shafts stand still",
              "Stripped gear or broken drive key"
            ],
            [
              "Paper wraps round a shaft",
              "Broken stripper or too much static"
            ],
            [
              "Uncut tabs between strips",
              "Chipped disc or shafts apart"
            ],
            [
              "Regular clicking",
              "Damaged gear tooth"
            ],
            [
              "Squeal",
              "Dry cutters or bearing"
            ]
          ]
        },
        {
          "t": "note",
          "kind": "safety",
          "text": "Cutter shafts are sharp even when the machine is unplugged. Wear cut-resistant gloves to handle the cutting block, and never turn the gears while fingers are near the discs."
        },
        {
          "t": "note",
          "kind": "key",
          "text": "Check strippers and gears before you condemn the motor."
        }
      ]
    },
    {
      "id": "m19-l3",
      "title": "Electrical circuit, sensors and control",
      "minutes": 6,
      "body": [
        {
          "t": "p",
          "text": "This lesson covers the electrical parts of a shredder and how they work together to start, stop and reverse the motor safely."
        },
        {
          "t": "h",
          "text": "The circuit in order"
        },
        {
          "t": "p",
          "text": "Mains → plug and lead → fuse → safety switch → thermal cut-out → control switch or board → motor. The exact order differs between designs, so follow the wiring diagram."
        },
        {
          "t": "diagram",
          "name": "shredder-circuit"
        },
        {
          "t": "h",
          "text": "The parts"
        },
        {
          "t": "table",
          "head": [
            "Part",
            "Job"
          ],
          "rows": [
            [
              "Fuse",
              "Opens on a large fault current"
            ],
            [
              "Safety switch",
              "Breaks the supply when the head, door or bin is moved"
            ],
            [
              "Thermal cut-out",
              "Opens when the motor is too hot"
            ],
            [
              "Selector switch",
              "Chooses off, automatic or reverse"
            ],
            [
              "Control board",
              "Reads sensors and switches the motor"
            ],
            [
              "Relay or triac",
              "The part that actually switches motor current"
            ],
            [
              "Feed sensor",
              "Detects paper in the slot"
            ],
            [
              "Bin-full sensor",
              "Detects a full bin"
            ]
          ]
        },
        {
          "t": "h",
          "text": "Motors"
        },
        {
          "t": "p",
          "text": "A **universal motor** has brushes. It is small and powerful for its size, but noisy, and suited to short run times. A **capacitor motor** is an induction motor with a **capacitor** and no brushes. It is quieter and often used for longer duty. Reversing either kind needs a change in how the windings are connected, done by a switch or relays."
        },
        {
          "t": "h",
          "text": "Sensors"
        },
        {
          "t": "p",
          "text": "An **optical sensor** has a light source and detector. Paper blocks or reflects the light. Some machines use a small **mechanical flap** that presses a microswitch. Dust or a stuck flap can make the machine run non-stop or not start at all."
        },
        {
          "t": "h",
          "text": "Extra protection"
        },
        {
          "t": "p",
          "text": "Some machines measure motor current and reverse when it rises, which signals an overload. Others have a touch-sensitive slot that stops the cutters when skin is near. These features reduce risk but do not remove it."
        },
        {
          "t": "h",
          "text": "Automatic sequence"
        },
        {
          "t": "ol",
          "items": [
            "Selector at automatic.",
            "Paper reaches the sensor.",
            "The motor starts forward.",
            "The sensor clears.",
            "The motor runs a short time to clear the cutters, then stops."
          ]
        },
        {
          "t": "note",
          "kind": "safety",
          "text": "Mains is present inside the head whenever the plug is in, even with the selector off. Unplug before opening, and treat a motor capacitor as charged until you have discharged and checked it."
        },
        {
          "t": "note",
          "kind": "tip",
          "text": "Draw the circuit as you find it before you disconnect any wire. Reversing wires are easy to swap."
        },
        {
          "t": "note",
          "kind": "key",
          "text": "No supply to the motor? Follow the series chain: fuse, safety switch, thermal cut-out, then control."
        }
      ]
    },
    {
      "id": "m19-l4",
      "title": "Performance, duty cycle and calculations",
      "minutes": 6,
      "body": [
        {
          "t": "p",
          "text": "This lesson covers the figures on a shredder specification and how to calculate whether a machine can do a job."
        },
        {
          "t": "h",
          "text": "The figures"
        },
        {
          "t": "table",
          "head": [
            "Term",
            "Meaning"
          ],
          "rows": [
            [
              "Sheet capacity",
              "Most sheets in one pass, at a stated paper weight"
            ],
            [
              "Throat width",
              "Widest paper the slot accepts"
            ],
            [
              "Speed",
              "Length of paper cut each minute"
            ],
            [
              "Duty cycle",
              "Run time allowed before a rest period"
            ],
            [
              "Bin volume",
              "How much shredded waste it holds, in litres"
            ],
            [
              "Noise level",
              "Sound while running, in decibels"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Sheet capacity is usually stated for light office paper. Heavier paper means fewer sheets."
        },
        {
          "t": "h",
          "text": "Time for a job"
        },
        {
          "t": "formula",
          "text": "passes = total sheets ÷ sheets per pass"
        },
        {
          "t": "formula",
          "text": "time per pass = sheet length ÷ cutting speed"
        },
        {
          "t": "example",
          "title": "Time for a job",
          "steps": [
            "The cutting speed is 3 m per minute and capacity is 10 sheets. An A4 sheet is 0.297 m long.",
            "Time per pass = 0.297 ÷ 3 = 0.099 min, about 6 s.",
            "300 sheets need 30 passes.",
            "Total = 30 × 6 = 180 s, about 3 min, without loading time."
          ]
        },
        {
          "t": "h",
          "text": "Capacity with heavy paper"
        },
        {
          "t": "example",
          "title": "Equivalent load",
          "steps": [
            "A machine takes 10 sheets of 80 g/m² paper, a total of 800 g/m².",
            "For 100 g/m² paper, 800 ÷ 100 = 8 sheets.",
            "This is only a guide. Follow the maker's instructions."
          ]
        },
        {
          "t": "h",
          "text": "Gears and shaft speed"
        },
        {
          "t": "formula",
          "text": "shaft speed = motor speed ÷ gear reduction"
        },
        {
          "t": "example",
          "title": "Cutter speed",
          "steps": [
            "A motor turns at 3000 rpm through a 60 to 1 reduction.",
            "Shaft speed = 3000 ÷ 60 = 50 rpm.",
            "A 38 mm cutter has a circumference of 3.14 × 38 = 119 mm.",
            "Paper speed ≈ 119 × 50 = 5950 mm per minute, about 6 m per minute."
          ]
        },
        {
          "t": "h",
          "text": "Duty cycle"
        },
        {
          "t": "p",
          "text": "A rating of 10 minutes on and 40 minutes off means the motor may run for 10 of every 50 minutes, which is 20%. **Continuous duty** machines are designed to run much longer."
        },
        {
          "t": "note",
          "kind": "tip",
          "text": "Add a margin. A machine that must work at full capacity all day will fail early."
        },
        {
          "t": "note",
          "kind": "key",
          "text": "Feeding below the rated capacity reduces jams, heat and gear damage."
        }
      ]
    },
    {
      "id": "m19-l5",
      "title": "Choosing, installing and operating",
      "minutes": 6,
      "body": [
        {
          "t": "p",
          "text": "This lesson covers choosing a shredder with a customer, setting it up and showing people how to use it safely."
        },
        {
          "t": "h",
          "text": "Questions to ask"
        },
        {
          "t": "ul",
          "items": [
            "How confidential are the documents?",
            "How many sheets a day, and how many people will use it?",
            "Which paper sizes?",
            "Will staples, clips, cards or discs go in? Only use what the maker allows.",
            "Where will it stand, and is noise a problem?"
          ]
        },
        {
          "t": "h",
          "text": "Site"
        },
        {
          "t": "p",
          "text": "Choose a level floor near an earthed socket, away from heat, damp and walkways. Leave space for the vents and for pulling out the bin. Keep it where children cannot reach it."
        },
        {
          "t": "h",
          "text": "Set-up"
        },
        {
          "t": "ol",
          "items": [
            "Remove packing and check for damage.",
            "Fit the head on the bin or close the cabinet door.",
            "Fit a bag if the maker allows one.",
            "Connect to a suitable socket.",
            "Test automatic start, reverse, safety switch and bin-full warning."
          ]
        },
        {
          "t": "h",
          "text": "Material rules"
        },
        {
          "t": "table",
          "head": [
            "Material",
            "Typical advice"
          ],
          "rows": [
            [
              "Plain paper",
              "Yes, within capacity"
            ],
            [
              "Staples and clips",
              "Only if rated, and remove large clips"
            ],
            [
              "Plastic cards and discs",
              "Only through a slot rated for them"
            ],
            [
              "Labels and glued items",
              "No, glue sticks to cutters"
            ],
            [
              "Wet paper or cloth",
              "No"
            ],
            [
              "Carbon paper and plastic film",
              "No unless the maker allows it"
            ]
          ]
        },
        {
          "t": "h",
          "text": "Good operating habits"
        },
        {
          "t": "p",
          "text": "Feed paper straight and central, in small stacks. Let the machine finish each pass. Stop at the duty cycle limit. Empty the bin before the waste reaches the cutters. Switch off or unplug when not in use."
        },
        {
          "t": "note",
          "kind": "safety",
          "text": "Warn users about ties, lanyards, long hair, loose sleeves and jewellery. Keep children and pets away. Unplug before clearing a jam."
        },
        {
          "t": "note",
          "kind": "tip",
          "text": "Put a short card on the machine showing capacity, run time and what must not go in."
        },
        {
          "t": "note",
          "kind": "key",
          "text": "A good handover prevents most of the call-outs you would otherwise receive."
        },
        {
          "t": "h",
          "text": "Common user mistakes"
        },
        {
          "t": "p",
          "text": "Most problems after installation come from habits. Users fold sheets and so double the thickness. They push in a whole file with its clips. They run job after job until the motor stops, then think it is broken. Show what correct use looks like and let the user try it while you watch."
        }
      ]
    },
    {
      "id": "m19-l6",
      "title": "Preventive maintenance and safety checks",
      "minutes": 6,
      "body": [
        {
          "t": "p",
          "text": "This lesson covers the routine care that keeps a shredder cutting well, and the checks to make before returning it to use."
        },
        {
          "t": "photo",
          "name": "shredder-blades"
        },
        {
          "t": "h",
          "text": "Oiling"
        },
        {
          "t": "p",
          "text": "Cutters rub against each other and paper dust soaks up oil. Dry cutters run hot, slow and noisy. Many micro-cut and cross-cut makers ask for frequent oiling. Use only the named oil or oil sheets."
        },
        {
          "t": "ol",
          "items": [
            "Follow the maker's method, often a thin zigzag of oil on a sheet of paper.",
            "Feed the sheet through.",
            "Run reverse briefly if the manual says so.",
            "Shred a few waste sheets to remove extra oil."
          ]
        },
        {
          "t": "h",
          "text": "Cleaning"
        },
        {
          "t": "p",
          "text": "Unplug first. Brush dust from the feed slot sensor. Remove trapped scraps with the tool the maker allows. Empty the bin and clear waste around the bin switch. Wipe the housing with a lightly damp cloth."
        },
        {
          "t": "h",
          "text": "Service inspection"
        },
        {
          "t": "table",
          "head": [
            "Item",
            "Look for"
          ],
          "rows": [
            [
              "Mains lead and plug",
              "Cuts, crushed parts, loose pins"
            ],
            [
              "Housing and slot",
              "Cracks, widened opening"
            ],
            [
              "Safety switch",
              "Stops the machine every time"
            ],
            [
              "Strippers",
              "Bent or missing fingers"
            ],
            [
              "Gears",
              "Worn or broken teeth, old grease"
            ],
            [
              "Capacitor",
              "Bulging or leakage"
            ],
            [
              "Motor brushes",
              "Wear, where fitted"
            ]
          ]
        },
        {
          "t": "h",
          "text": "Electrical safety checks"
        },
        {
          "t": "p",
          "text": "After a repair, check that the earth path is continuous on an earthed machine and test insulation as local rules require. Use the correct test instrument and record results."
        },
        {
          "t": "h",
          "text": "Service record"
        },
        {
          "t": "p",
          "text": "Note model, serial number, symptom, checks, parts fitted, test results and when oiling or service is next due."
        },
        {
          "t": "note",
          "kind": "safety",
          "text": "Never use flammable aerosol sprays or air dusters containing flammable gas in or near a shredder. A spark from the motor can ignite the vapour mixed with paper dust."
        },
        {
          "t": "note",
          "kind": "tip",
          "text": "Judge a service by the sound. A well-oiled cutting block runs smoothly and evenly."
        },
        {
          "t": "note",
          "kind": "key",
          "text": "Oil, clear dust, test every safety device, then record."
        },
        {
          "t": "h",
          "text": "How often"
        },
        {
          "t": "p",
          "text": "Intervals depend on use. A busy office may need oil each time the bin is emptied. A lightly used machine needs it less often. Follow the maker's schedule and write the date of each service in the record. Shorter intervals suit micro-cut machines and dusty paper."
        }
      ]
    },
    {
      "id": "m19-l7",
      "title": "Dismantling, repair and reassembly",
      "minutes": 6,
      "body": [
        {
          "t": "p",
          "text": "This lesson covers opening a shredder safely, replacing common parts and putting it back together. Follow the service manual, as designs differ widely."
        },
        {
          "t": "h",
          "text": "Before you start"
        },
        {
          "t": "p",
          "text": "Unplug the machine. Empty the bin. Prepare cut-resistant gloves, labelled trays, a camera and the manual. Check that spare parts are available and worth the cost."
        },
        {
          "t": "h",
          "text": "Order of dismantling"
        },
        {
          "t": "ol",
          "items": [
            "Lift the head from the bin and support it so it cannot fall.",
            "Remove the lower cover.",
            "Photograph wiring, switches and sensor positions.",
            "Discharge the motor capacitor and confirm with a meter.",
            "Disconnect wires, noting each one.",
            "Unfasten the cutting block, motor and gear train as needed."
          ]
        },
        {
          "t": "h",
          "text": "Replacing parts"
        },
        {
          "t": "table",
          "head": [
            "Part",
            "Points to watch"
          ],
          "rows": [
            [
              "Gear",
              "Replace meshing gears if both are damaged, and use the specified grease"
            ],
            [
              "Stripper",
              "Seat it fully so it does not touch the discs"
            ],
            [
              "Cutting block",
              "Often replaced as a complete assembly"
            ],
            [
              "Switch",
              "Same rating and operating position"
            ],
            [
              "Capacitor",
              "Same capacitance, voltage rating and safety type"
            ],
            [
              "Motor",
              "Same voltage, power and rotation arrangement"
            ]
          ]
        },
        {
          "t": "h",
          "text": "Reassembly"
        },
        {
          "t": "p",
          "text": "Refit parts in reverse order. Route wires away from gears and hot surfaces. Keep grease off sensors and electrical contacts. Turn the gears by hand, with the plug out and fingers clear of the cutters, to feel for binding."
        },
        {
          "t": "h",
          "text": "Testing"
        },
        {
          "t": "p",
          "text": "Fit all covers. Test the safety switch, forward, reverse, automatic start, stop and bin-full warning. Shred test sheets at normal load and inspect the pieces."
        },
        {
          "t": "example",
          "title": "Repair or replace",
          "steps": [
            "A new cutting block costs 55 and labour is 20, a total of 75.",
            "A new shredder of the same level costs 80.",
            "The saving is only 5, and the old motor is also worn.",
            "Advise replacement and explain why."
          ]
        },
        {
          "t": "note",
          "kind": "safety",
          "text": "Never test the motor with covers removed and the cutters exposed, and never leave a safety switch bridged, even for a moment."
        },
        {
          "t": "note",
          "kind": "tip",
          "text": "Bag each screw with its part. Screws of the wrong length can reach wiring."
        },
        {
          "t": "note",
          "kind": "key",
          "text": "A repair is complete only after every safety function has been proved."
        },
        {
          "t": "h",
          "text": "When to stop"
        },
        {
          "t": "p",
          "text": "Stop and advise replacement if the frame is cracked, the motor and cutters are both worn, or safe parts of the correct rating cannot be obtained."
        }
      ]
    },
    {
      "id": "m19-l8",
      "title": "Fault diagnosis",
      "minutes": 6,
      "body": [
        {
          "t": "p",
          "text": "This lesson gives a method and symptom guide for finding shredder faults quickly and safely."
        },
        {
          "t": "h",
          "text": "Method"
        },
        {
          "t": "ol",
          "items": [
            "Ask what was being shredded, for how long, and what happened.",
            "Look at the lead, plug, bin, head and slot with the plug out.",
            "Separate the problem: power, control, motor or mechanism.",
            "Test one thing at a time.",
            "Repair the cause and prove it."
          ]
        },
        {
          "t": "h",
          "text": "Symptom guide"
        },
        {
          "t": "table",
          "head": [
            "Symptom",
            "Check in this order"
          ],
          "rows": [
            [
              "Dead",
              "Socket, lead, fuse, head or door switch, thermal cut-out, board"
            ],
            [
              "Hums, does not turn",
              "Jam, capacitor, seized bearing, winding"
            ],
            [
              "Motor turns, cutters do not",
              "Gears, drive key"
            ],
            [
              "Runs non-stop",
              "Paper or dust at sensor, stuck flap, board or relay"
            ],
            [
              "Runs only in reverse",
              "Sensor, selector, forward relay"
            ],
            [
              "Stops during long jobs",
              "Duty cycle, heat, dry cutters"
            ],
            [
              "Repeated jams",
              "Overload, damp paper, strippers, blunt cutters"
            ]
          ]
        },
        {
          "t": "h",
          "text": "Clearing a jam"
        },
        {
          "t": "ol",
          "items": [
            "Switch off.",
            "Use reverse if the maker's method calls for power, keeping hands well away.",
            "Alternate reverse and forward briefly only if the manual allows it.",
            "Unplug before touching anything at the slot.",
            "Pull out loose paper. Do not poke metal tools into the cutters.",
            "Oil and test with a few sheets."
          ]
        },
        {
          "t": "example",
          "title": "Working through a fault",
          "steps": [
            "A shredder is dead after a user moved it.",
            "The socket works and the lead and fuse test good.",
            "The head sits slightly crooked on the bin, so the safety switch is not operated.",
            "Reseating the head restores power. No part is needed."
          ]
        },
        {
          "t": "h",
          "text": "Reading the evidence"
        },
        {
          "t": "p",
          "text": "A burnt smell with a seized mechanism suggests an overheated motor. A clean snapped gear with scraps of metal suggests a clip or other hard object. Show the customer what you found so that it does not happen again."
        },
        {
          "t": "note",
          "kind": "safety",
          "text": "If you smell burning or see damaged insulation, take the machine out of use and unplug it."
        },
        {
          "t": "note",
          "kind": "tip",
          "text": "Check the simple things first: bin seated, head seated, selector position, thermal rest."
        },
        {
          "t": "note",
          "kind": "key",
          "text": "Find why a part failed, not only which part failed."
        },
        {
          "t": "h",
          "text": "Intermittent faults"
        },
        {
          "t": "p",
          "text": "A fault that comes and goes often points to a loose connector, a switch that is only just operated, or heat. Note when it happens. With the plug out, check seating and connections before replacing parts."
        }
      ]
    }
  ],
  "practical": {
    "title": "Service and safety-check a training shredder",
    "objective": "Inspect, clean, oil and test a training shredder, and record its condition and safety functions.",
    "time": "60 minutes",
    "tools": [
      "Training shredder and its manual",
      "Multimeter",
      "Screwdrivers",
      "Soft brush",
      "Maker’s cutter oil or oil sheets",
      "Cut-resistant gloves",
      "Test paper"
    ],
    "safety": [
      "Unplug the shredder before cleaning, inspecting or opening it.",
      "Keep fingers, ties, hair and jewellery away from the feed slot.",
      "Wear cut-resistant gloves near the cutting block.",
      "Discharge and check any motor capacitor before touching its terminals.",
      "Never bridge a safety switch, and never run the machine with covers removed."
    ],
    "steps": [
      "Record the model, serial number, cut type, security level, capacity and duty cycle.",
      "With the plug out, inspect the lead, plug, housing and feed slot.",
      "Empty the bin and clean around the bin switch.",
      "Brush paper dust from the feed sensor and slot.",
      "Check the strippers and cutters with a torch without touching them.",
      "Test the safety switch for continuity as you operate it.",
      "Refit the head, connect the machine and oil the cutters by the maker’s method.",
      "Test automatic start, stop and manual reverse.",
      "Shred sheets within capacity and measure the size of several pieces.",
      "Unplug, lift the head, reconnect only if the manual allows, and confirm the machine cannot run.",
      "Write a service record with results and the next oiling date."
    ],
    "checks": [
      "I can name the parts of the cutting mechanism.",
      "I can show that the safety switch stops the machine.",
      "I can compare piece size with the security level.",
      "I can clear and oil a shredder safely."
    ]
  },
  "quiz": [
    {
      "id": "m19-q01",
      "q": "What does the security level of a shredder describe?",
      "options": [
        "How fast the motor turns the cutter shafts",
        "How many sheets the machine takes in one pass",
        "How loud the machine is while it is shredding",
        "How small the pieces are that the paper is cut into"
      ],
      "answer": 3,
      "level": 1,
      "lesson": "m19-l1",
      "explain": "The security level, for example P-4 or P-5 under DIN 66399, gives the size of the pieces left after shredding. Smaller pieces are harder to put back together. Speed, capacity and noise are separate specifications."
    },
    {
      "id": "m19-q02",
      "q": "A shredder stops in the middle of a big job and starts again by itself after half an hour. What is the most likely reason?",
      "options": [
        "The feed sensor has failed and cannot see the paper",
        "The thermal cut-out tripped because the duty cycle was exceeded",
        "The bin-full switch is stuck in the open position",
        "The cutter shafts have worn out and need to be replaced"
      ],
      "answer": 1,
      "level": 2,
      "lesson": "m19-l3",
      "explain": "A thermal cut-out stops the motor when it overheats and resets when it cools. A machine that restarts itself after a rest was overworked. A failed sensor or a worn cutter would not cure itself after waiting."
    },
    {
      "id": "m19-q03",
      "q": "A shredder feeds 3 metres of paper a minute and takes 10 A4 sheets at a time. An A4 sheet is 0.297 m long. About how long will 300 sheets take?",
      "options": [
        "About 1 minute",
        "About 2 minutes",
        "About 3 minutes",
        "About 9 minutes"
      ],
      "answer": 2,
      "level": 3,
      "lesson": "m19-l4",
      "explain": "One pass takes 0.297 ÷ 3 = 0.099 minutes, about 6 seconds. 300 sheets at 10 per pass is 30 passes, so 30 × 6 = 180 seconds, about 3 minutes. Check the result against the duty cycle."
    },
    {
      "id": "m19-q04",
      "q": "Why must you unplug a shredder before you clear a jam from the feed slot?",
      "options": [
        "The sensor can start the cutters and grip your fingers",
        "The paper dust inside can ignite if it is touched",
        "The thermal cut-out is reset only by pulling the plug",
        "The motor keeps a high voltage even when it is off"
      ],
      "answer": 0,
      "level": 2,
      "lesson": "m19-l8",
      "explain": "The feed sensor starts the motor when it sees paper or a hand, and the cutters can grip a finger in a moment. Removing the plug is the only way to be sure the machine cannot start while you work."
    },
    {
      "id": "m19-q05",
      "q": "Which cut type usually gives long ribbons of paper?",
      "options": [
        "Strip-cut",
        "Cross-cut",
        "Micro-cut",
        "Particle-cut"
      ],
      "answer": 0,
      "level": 1,
      "lesson": "m19-l1",
      "explain": "A strip-cut shaft slits the sheet along its length only."
    },
    {
      "id": "m19-q06",
      "q": "A customer must destroy confidential records to level P-5 instead of P-3. What changes?",
      "options": [
        "The feed slot must be made much wider",
        "The pieces must be much smaller",
        "The bin must be much larger",
        "The motor must run in reverse"
      ],
      "answer": 1,
      "level": 2,
      "lesson": "m19-l1",
      "explain": "A higher level means a smaller maximum particle. Slot width and bin size are separate matters."
    },
    {
      "id": "m19-q07",
      "q": "A piece measures 4 mm by 35 mm. Which is the highest level its area meets, with limits of 320 mm² for P-3, 160 mm² for P-4 and 30 mm² for P-5?",
      "options": [
        "P-3",
        "P-5",
        "P-4",
        "None of these levels"
      ],
      "answer": 2,
      "level": 3,
      "lesson": "m19-l1",
      "explain": "The area is 140 mm², within 160 mm² but far above 30 mm²."
    },
    {
      "id": "m19-q08",
      "q": "What do the strippers in a cutting block do?",
      "options": [
        "Sharpen the discs while the shafts turn",
        "Detect paper entering the feed slot",
        "Cool the motor during long jobs",
        "Peel paper off the cutters so it cannot wrap round"
      ],
      "answer": 3,
      "level": 1,
      "lesson": "m19-l2",
      "explain": "Strippers sit between the discs and clear the cut pieces."
    },
    {
      "id": "m19-q09",
      "q": "Why does a shredder have a gear train between motor and shafts?",
      "options": [
        "To lower speed and raise torque",
        "To raise speed and lower torque",
        "To change the mains voltage",
        "To measure how full the bin is"
      ],
      "answer": 0,
      "level": 2,
      "lesson": "m19-l2",
      "explain": "Cutting needs a large turning force at modest speed."
    },
    {
      "id": "m19-q10",
      "q": "The motor runs normally but neither cutter shaft turns. Which is most likely?",
      "options": [
        "A blown mains fuse",
        "A stripped gear or broken drive key",
        "A bin-full sensor that has failed in the closed position",
        "An open thermal cut-out"
      ],
      "answer": 1,
      "level": 3,
      "lesson": "m19-l2",
      "explain": "The motor has power, so the drive between motor and shafts has failed."
    },
    {
      "id": "m19-q11",
      "q": "Worn shaft bearings are most likely to cause which result?",
      "options": [
        "The machine can no longer be switched off at the selector",
        "The bin-full lamp stays on",
        "Shafts move apart, leaving paper partly uncut",
        "The fuse blows as soon as it is plugged in"
      ],
      "answer": 2,
      "level": 2,
      "lesson": "m19-l2",
      "explain": "Cutting depends on the discs overlapping closely."
    },
    {
      "id": "m19-q12",
      "q": "Which device opens when the motor overheats?",
      "options": [
        "The feed sensor",
        "The selector switch",
        "The bin-full sensor",
        "The thermal cut-out"
      ],
      "answer": 3,
      "level": 1,
      "lesson": "m19-l3",
      "explain": "The thermal cut-out protects against overheating."
    },
    {
      "id": "m19-q13",
      "q": "A shredder runs continuously with an empty slot. What should you check first?",
      "options": [
        "Dust or a stuck flap at the feed sensor",
        "Whether the mains fuse has the right current rating",
        "The bin liner size",
        "The gear grease"
      ],
      "answer": 0,
      "level": 2,
      "lesson": "m19-l3",
      "explain": "A blocked sensor tells the controller that paper is present."
    },
    {
      "id": "m19-q14",
      "q": "A motor receives no voltage. The fuse is good and the thermal cut-out is closed, but the safety switch reads open with the head fitted. What next?",
      "options": [
        "Bridge the switch and leave it so",
        "Check head seating and the switch actuator, then the switch",
        "Replace the motor, because it is receiving no power",
        "Fit a larger fuse"
      ],
      "answer": 1,
      "level": 3,
      "lesson": "m19-l3",
      "explain": "The open safety switch breaks the series path. Bridging it removes protection."
    },
    {
      "id": "m19-q15",
      "q": "A duty cycle is 5 minutes on and 45 minutes off. What share of the time may the motor run?",
      "options": [
        "5%",
        "11%",
        "10%",
        "90%"
      ],
      "answer": 2,
      "level": 2,
      "lesson": "m19-l4",
      "explain": "5 ÷ (5 + 45) = 0.10. The other choices do not describe what this part or step is for."
    },
    {
      "id": "m19-q16",
      "q": "A motor turns at 2800 rpm through a 40 to 1 reduction. What is the shaft speed?",
      "options": [
        "40 rpm",
        "112 000 rpm",
        "700 rpm",
        "70 rpm"
      ],
      "answer": 3,
      "level": 3,
      "lesson": "m19-l4",
      "explain": "2800 ÷ 40 = 70 rpm. The other choices do not describe what this part or step is for."
    },
    {
      "id": "m19-q17",
      "q": "A machine takes 12 sheets a pass. How many passes are needed for 180 sheets?",
      "options": [
        "15",
        "12",
        "18",
        "2160"
      ],
      "answer": 0,
      "level": 3,
      "lesson": "m19-l4",
      "explain": "180 ÷ 12 = 15. The other choices do not describe what this part or step is for."
    },
    {
      "id": "m19-q18",
      "q": "What is throat width?",
      "options": [
        "The width of each piece after it has been shredded",
        "The widest paper the feed slot accepts",
        "The depth of the waste bin",
        "The width of the cutter motor"
      ],
      "answer": 1,
      "level": 1,
      "lesson": "m19-l4",
      "explain": "It is the usable width of the opening. The other choices do not describe what this part or step is for."
    },
    {
      "id": "m19-q19",
      "q": "Which item should not be fed into an ordinary paper shredder?",
      "options": [
        "Plain office paper",
        "A single printed letter",
        "Sticky labels",
        "A thin stack within capacity"
      ],
      "answer": 2,
      "level": 1,
      "lesson": "m19-l5",
      "explain": "Glue sticks to cutters and strippers and causes jams."
    },
    {
      "id": "m19-q20",
      "q": "Where is the best place to install a shredder?",
      "options": [
        "Beside a heater, so that the paper stays dry and cuts cleanly all day",
        "In a corner with the vents against the wall",
        "Under a desk using several extension leads",
        "On a level floor near a suitable socket, clear of walkways"
      ],
      "answer": 3,
      "level": 2,
      "lesson": "m19-l5",
      "explain": "It needs stability, ventilation and a safe supply."
    },
    {
      "id": "m19-q21",
      "q": "A team of eight shreds all day on a personal machine that stops often. What is the best advice?",
      "options": [
        "Move to a machine with a longer duty cycle and higher capacity",
        "Fit a larger fuse",
        "Disconnect the thermal cut-out",
        "Feed thicker stacks each time, so that the job is finished before it stops"
      ],
      "answer": 0,
      "level": 3,
      "lesson": "m19-l5",
      "explain": "The machine is undersized for the volume. The other ideas are dangerous or make it worse."
    },
    {
      "id": "m19-q22",
      "q": "Which lubricant should be used on cutters?",
      "options": [
        "Any thin flammable aerosol spray",
        "The oil or sheets named by the maker",
        "Cooking oil",
        "Thick gear grease"
      ],
      "answer": 1,
      "level": 1,
      "lesson": "m19-l6",
      "explain": "Unsuitable products can clog parts, harm plastics or catch fire."
    },
    {
      "id": "m19-q23",
      "q": "Why are flammable sprays dangerous in a shredder?",
      "options": [
        "They make the paper too strong to cut",
        "The spray changes the security level of the cut",
        "Motor sparks can ignite vapour and paper dust",
        "They raise the mains voltage"
      ],
      "answer": 2,
      "level": 2,
      "lesson": "m19-l6",
      "explain": "Vapour, dust and sparks together can cause a flash fire."
    },
    {
      "id": "m19-q24",
      "q": "After a repair on an earthed shredder, which check is essential?",
      "options": [
        "The bin colour",
        "The number of sheets already shredded",
        "The age of the paper",
        "Continuity of the earth path"
      ],
      "answer": 3,
      "level": 2,
      "lesson": "m19-l6",
      "explain": "A broken earth can leave metal parts live in a fault."
    },
    {
      "id": "m19-q25",
      "q": "What should you do to a motor capacitor before handling it?",
      "options": [
        "Discharge it safely and confirm with a meter",
        "Touch both terminals to check it",
        "Heat it to remove moisture",
        "Replace the mains fuse with a larger one first"
      ],
      "answer": 0,
      "level": 2,
      "lesson": "m19-l7",
      "explain": "A capacitor can hold charge after unplugging."
    },
    {
      "id": "m19-q26",
      "q": "A replacement capacitor has the same capacitance but a lower voltage rating. What should you do?",
      "options": [
        "Fit it because capacitance is all that matters",
        "Reject it and get one with the correct rating and type",
        "Fit it, but tell the user to shorten the duty cycle from now on",
        "Fit two of them in any arrangement"
      ],
      "answer": 1,
      "level": 3,
      "lesson": "m19-l7",
      "explain": "A lower voltage rating can fail dangerously."
    },
    {
      "id": "m19-q27",
      "q": "What should you do before disconnecting wires?",
      "options": [
        "Cut them close to the terminal",
        "Remove the earth first and discard it",
        "Photograph or note their positions",
        "Apply oil to the terminals"
      ],
      "answer": 2,
      "level": 1,
      "lesson": "m19-l7",
      "explain": "A record prevents wrong reconnection, which matters for reversing circuits."
    },
    {
      "id": "m19-q28",
      "q": "The motor hums but does not turn, and the gears move freely by hand with the plug out. What is a likely cause on a capacitor motor?",
      "options": [
        "A full bin",
        "A dirty feed sensor",
        "A broken bin liner",
        "A failed capacitor"
      ],
      "answer": 3,
      "level": 2,
      "lesson": "m19-l8",
      "explain": "The mechanism is free, so the motor lacks the conditions to start, or has a winding fault."
    },
    {
      "id": "m19-q29",
      "q": "A shredder is dead after being moved. Socket, lead and fuse are good. What should you check next?",
      "options": [
        "Whether the head or door is seated on its safety switch",
        "Whether the cutters need sharpening",
        "Whether the paper being shredded is too heavy for the rated capacity",
        "Whether the bin is half empty"
      ],
      "answer": 0,
      "level": 3,
      "lesson": "m19-l8",
      "explain": "A switch that is not operated cuts all power."
    },
    {
      "id": "m19-q30",
      "q": "What is the first step in diagnosing a shredder?",
      "options": [
        "Replace the control board",
        "Ask the user what happened",
        "Remove the cutting block from the head",
        "Oil the motor windings"
      ],
      "answer": 1,
      "level": 1,
      "lesson": "m19-l8",
      "explain": "The history points to the likely area. The other choices do not describe what this part or step is for."
    }
  ],
  "cards": [
    {
      "id": "m19-c01",
      "front": "Shredder cutter shafts",
      "back": "Two shafts of hardened steel discs that turn towards each other, mesh like fingers and tear the paper into strips or particles.",
      "lesson": "m19-l2"
    },
    {
      "id": "m19-c02",
      "front": "Strip-cut, cross-cut and micro-cut",
      "back": "Strips about 6 mm wide, small rectangles about 4 by 40 mm, and tiny pieces about 2 by 15 mm. Each step is harder to put back together.",
      "lesson": "m19-l1"
    },
    {
      "id": "m19-c03",
      "front": "What is DIN 66399?",
      "back": "The standard that rates shredder security from P-1 (coarse) to P-7 (finest), by the size of the pieces left.",
      "lesson": "m19-l1"
    },
    {
      "id": "m19-c04",
      "front": "Shredder duty cycle",
      "back": "How long the machine may run before it must rest, for example 10 minutes on and 30 off. Going over it trips the thermal cut-out.",
      "lesson": "m19-l4"
    },
    {
      "id": "m19-c05",
      "front": "Why does a shredder auto-reverse?",
      "back": "The motor runs backwards for a moment to push paper back out of a jam, so the user can remove it without opening the machine.",
      "lesson": "m19-l3"
    },
    {
      "id": "m19-c06",
      "front": "What is a stripper (comb)?",
      "back": "A thin finger between cutter discs that clears paper and stops it wrapping round the shaft.",
      "lesson": "m19-l2"
    },
    {
      "id": "m19-c07",
      "front": "Why might a shredder use a plastic or fibre gear?",
      "back": "It can act as a weak link that fails before the motor or shafts are damaged.",
      "lesson": "m19-l2"
    },
    {
      "id": "m19-c08",
      "front": "Name the two common shredder motor types.",
      "back": "Universal motor (with brushes) and capacitor induction motor (no brushes).",
      "lesson": "m19-l3"
    },
    {
      "id": "m19-c09",
      "front": "What does a safety switch on the head or door do?",
      "back": "Breaks the supply so the cutters cannot run when the head or door is open.",
      "lesson": "m19-l3"
    },
    {
      "id": "m19-c10",
      "front": "Formula for number of passes",
      "back": "Total sheets ÷ sheets per pass, rounded up.",
      "lesson": "m19-l4"
    },
    {
      "id": "m19-c11",
      "front": "What is sheet capacity?",
      "back": "The most sheets the machine takes in one pass, at a stated paper weight.",
      "lesson": "m19-l4"
    },
    {
      "id": "m19-c12",
      "front": "Name three clothing or body hazards at a shredder slot.",
      "back": "Ties or lanyards, long hair, and jewellery or loose sleeves.",
      "lesson": "m19-l5"
    },
    {
      "id": "m19-c13",
      "front": "Why do dry cutters matter?",
      "back": "They run hot, slow and noisy, jam more and wear faster.",
      "lesson": "m19-l6"
    },
    {
      "id": "m19-c14",
      "front": "Before returning a repaired shredder, what must be proved?",
      "back": "Safety switch, forward, reverse, auto start and stop, bin-full warning and clean cutting.",
      "lesson": "m19-l7"
    },
    {
      "id": "m19-c15",
      "front": "Motor hums but does not turn: name three causes.",
      "back": "A jam, a failed capacitor, or a seized bearing or faulty winding.",
      "lesson": "m19-l8"
    },
    {
      "id": "m19-c16",
      "front": "Motor turns but cutters do not: likely cause?",
      "back": "Stripped gear or broken drive key.",
      "lesson": "m19-l8"
    },
    {
      "id": "m19-c17",
      "front": "Why does folding sheets before shredding cause trouble?",
      "back": "It doubles the thickness, which can overload the motor and jam the cutters.",
      "lesson": "m19-l5"
    },
    {
      "id": "m19-c18",
      "front": "What should a handover card on a shredder show?",
      "back": "Sheet capacity, run and rest time, and what must not be fed in.",
      "lesson": "m19-l5"
    },
    {
      "id": "m19-c19",
      "front": "Which maintenance should be done with the plug out?",
      "back": "Cleaning the sensor and slot, clearing scraps, and inspecting parts.",
      "lesson": "m19-l6"
    },
    {
      "id": "m19-c20",
      "front": "Why record each shredder service?",
      "back": "To show what was checked and fitted and when the next oiling or service is due.",
      "lesson": "m19-l6"
    },
    {
      "id": "m19-c21",
      "front": "What should replace a shredder motor capacitor?",
      "back": "One with the same capacitance, voltage rating and safety type.",
      "lesson": "m19-l7"
    },
    {
      "id": "m19-c22",
      "front": "Why photograph wiring before disconnecting it?",
      "back": "So that switch and reversing wires go back correctly.",
      "lesson": "m19-l7"
    },
    {
      "id": "m19-c23",
      "front": "Shredder runs non-stop in automatic: check first?",
      "back": "Dust or paper at the feed sensor, or a stuck sensor flap.",
      "lesson": "m19-l8"
    },
    {
      "id": "m19-c24",
      "front": "Intermittent shredder fault: likely areas?",
      "back": "Loose connector, marginally operated safety switch, or overheating.",
      "lesson": "m19-l8"
    }
  ]
});
