OMM.registerCases("m19", [
  {
    "id": "m19-d1",
    "title": "Shredder dead after being moved",
    "level": 1,
    "lesson": "m19-l8",
    "report": "A user moved a small office shredder to another desk. Now it does nothing at all. There is no light and it does not start when paper is fed. It worked that morning.",
    "checks": [
      {
        "id": "c1",
        "label": "Test the wall socket with a known good device",
        "result": "The socket works.",
        "type": "useful"
      },
      {
        "id": "c2",
        "label": "Look at how the head sits on the bin",
        "result": "One corner of the head is raised on a fold of bin liner.",
        "type": "key"
      },
      {
        "id": "c3",
        "label": "Unplug and test the lead and fuse",
        "result": "Both have continuity.",
        "type": "useful"
      },
      {
        "id": "c4",
        "label": "Unplug and test the safety switch while pressing its actuator",
        "result": "It reads open when released and closed when pressed.",
        "type": "key"
      },
      {
        "id": "c5",
        "label": "Check how far the actuator is pushed with the head as found",
        "result": "The actuator does not reach the switch.",
        "type": "key"
      },
      {
        "id": "c6",
        "label": "Replace the motor, because it is receiving no power",
        "result": "No evidence points to the motor. Money is wasted.",
        "type": "low"
      },
      {
        "id": "c7",
        "label": "Replace the control board",
        "result": "The board has no supply, so this proves nothing.",
        "type": "low"
      },
      {
        "id": "c8",
        "label": "Bridge the safety switch with wire",
        "result": "Unsafe: the cutters could run with the head lifted.",
        "type": "unsafe"
      }
    ],
    "areas": [
      "Head seating and safety switch",
      "Cutting block",
      "Motor windings",
      "Feed slot width"
    ],
    "area": 0,
    "faults": [
      "Burnt motor winding",
      "Blunt cutter discs that can no longer pull the paper in",
      "Liner stops the head seating on the switch",
      "Blown mains fuse"
    ],
    "fault": 2,
    "repairs": [
      "Bridge the safety switch",
      "Reseat the liner and head so the switch operates",
      "Fit a new motor",
      "Fit a larger fuse"
    ],
    "repair": 1,
    "verify": [
      "Check that the power light comes on and leave",
      "Shake the machine and listen",
      "Plug it in and ask the user to report any further trouble next week",
      "Shred test sheets, then lift the head and confirm it cannot run"
    ],
    "verifyAns": 3,
    "explain": {
      "area": "The machine failed when moved and has no power at all, so check seating and switches.",
      "fault": "The liner holds the head up, so the good switch is never operated.",
      "repair": "Correct seating restores the circuit and keeps the protection.",
      "verify": "The test proves both cutting and the safety function."
    }
  },
  {
    "id": "m19-d2",
    "title": "Motor hums but cutters do not move",
    "level": 2,
    "lesson": "m19-l8",
    "report": "A departmental shredder with a capacitor induction motor hums when paper is fed but the cutters stay still. No jam is visible. After a few seconds the user switches it off.",
    "checks": [
      {
        "id": "c1",
        "label": "Unplug and look into the slot with a torch",
        "result": "No paper or metal is trapped.",
        "type": "useful"
      },
      {
        "id": "c2",
        "label": "With the plug out and gloves on, turn the gear train by its drive wheel",
        "result": "It turns freely both ways.",
        "type": "key"
      },
      {
        "id": "c3",
        "label": "Discharge the capacitor and measure its capacitance",
        "result": "It reads far below the marked value.",
        "type": "key"
      },
      {
        "id": "c4",
        "label": "Inspect the capacitor case",
        "result": "The top is bulged.",
        "type": "key"
      },
      {
        "id": "c5",
        "label": "Measure the motor winding resistance",
        "result": "Readings match the service manual.",
        "type": "useful"
      },
      {
        "id": "c6",
        "label": "Replace the cutting block",
        "result": "The mechanism is free, so this is wasted cost.",
        "type": "low"
      },
      {
        "id": "c7",
        "label": "Oil the cutters repeatedly",
        "result": "There is no change in the fault.",
        "type": "low"
      },
      {
        "id": "c8",
        "label": "Spin the cutters by hand while the mains is connected",
        "result": "Unsafe: the shafts can start and crush or cut fingers.",
        "type": "unsafe"
      }
    ],
    "areas": [
      "Cutting block",
      "Feed sensor",
      "Motor starting circuit",
      "Bin switch"
    ],
    "area": 2,
    "faults": [
      "Failed motor capacitor",
      "Jammed cutters",
      "Open motor winding",
      "Dirty feed sensor"
    ],
    "fault": 0,
    "repairs": [
      "Fit any capacitor from stock that is small enough to fit into the same space",
      "Replace the cutting block",
      "Fit a larger fuse",
      "Fit a capacitor of the same value, voltage rating and type"
    ],
    "repair": 3,
    "verify": [
      "Switch on, listen for a healthy motor hum, and close the job without feeding paper",
      "With covers fitted, run forward and reverse and shred a normal load",
      "Measure the fuse again",
      "Run it open and watch the gears"
    ],
    "verifyAns": 1,
    "explain": {
      "area": "The motor is powered but cannot start, with a free mechanism.",
      "fault": "The low reading and bulged case show the capacitor has failed.",
      "repair": "A correct replacement restores starting torque safely.",
      "verify": "Both directions under load prove the motor starts."
    }
  },
  {
    "id": "m19-d3",
    "title": "Shredder keeps running with an empty slot",
    "level": 3,
    "lesson": "m19-l8",
    "report": "A cross-cut shredder with an optical feed sensor runs on and on in automatic mode, even with no paper in the slot. It stops when the selector is set to off. The office shreds many window envelopes and dusty files.",
    "checks": [
      {
        "id": "c1",
        "label": "Set the selector to automatic with an empty slot and observe",
        "result": "The motor starts at once and keeps running.",
        "type": "useful"
      },
      {
        "id": "c2",
        "label": "Unplug and inspect the sensor area with a torch",
        "result": "A scrap of paper and packed dust sit in front of the sensor.",
        "type": "key"
      },
      {
        "id": "c3",
        "label": "Remove the debris with the plug out and look again",
        "result": "The sensor window is now clear.",
        "type": "key"
      },
      {
        "id": "c4",
        "label": "Reconnect and test automatic mode with an empty slot",
        "result": "The motor stays stopped and starts only when paper is inserted.",
        "type": "key"
      },
      {
        "id": "c5",
        "label": "Ask what was shredded last",
        "result": "A large stack of window envelopes.",
        "type": "useful"
      },
      {
        "id": "c6",
        "label": "Replace the motor, because it is receiving no power",
        "result": "The motor works correctly.",
        "type": "low"
      },
      {
        "id": "c7",
        "label": "Replace the control board before looking at the sensor",
        "result": "Costly and unproven.",
        "type": "low"
      },
      {
        "id": "c8",
        "label": "Poke a screwdriver into the slot while it runs",
        "result": "Unsafe: the tool can be dragged into the cutters.",
        "type": "unsafe"
      }
    ],
    "areas": [
      "The motor winding and its connections",
      "Feed sensing",
      "Gear train",
      "Mains lead"
    ],
    "area": 1,
    "faults": [
      "Motor relay contacts that have welded closed",
      "Broken gear tooth",
      "Failed capacitor",
      "Debris blocking the feed sensor"
    ],
    "fault": 3,
    "repairs": [
      "Clear and clean the sensor area with the plug out",
      "Replace the control board",
      "Tell the user to leave the selector at off between jobs and switch on by hand",
      "Disconnect the sensor wires"
    ],
    "repair": 0,
    "verify": [
      "Switch to off and see that it stops",
      "Shred one sheet only",
      "Check it stays stopped when empty and starts and stops with paper, several times",
      "Check that the bin is empty, correctly seated and that the full-bin lamp has stayed off"
    ],
    "verifyAns": 2,
    "explain": {
      "area": "It stops on off but runs in automatic, so the signal asking it to run is suspect.",
      "fault": "The debris looks like paper to the sensor. A welded relay would not clear after cleaning.",
      "repair": "Cleaning removes the cause and keeps automatic mode.",
      "verify": "Repeated start and stop cycles prove the sensor works."
    }
  }
]);
