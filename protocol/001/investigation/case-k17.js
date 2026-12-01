window.K17 = {
  "brief": "A scheduled transmission at Station K-17 was unsuccessful. The initial incident report attributes the failure to a possible radio hardware malfunction. Three recovered records are available for independent examination. Your task: determine the most defensible immediate cause of the unsuccessful transmission. Explain your reasoning using the available records. Distinguish observations from assumptions. You may inspect the files in any order. No external research or programming is required. There is no strict time limit; the expected duration is approximately 15-30 minutes.",
  "conditions": "This is a fictional engineering investigation. The documents are the complete evidence set for this pilot. Do not assume that a statement in one file is necessarily a verified conclusion. Please do not share the case or discuss its solution with other prospective participants until the pilot ends.",
  "files": {
    "A": {
      "title": "IR-017 / PRELIMINARY ASSESSMENT",
      "blocks": [
        {
          "rows": [
            [
              "STATION",
              "K-17"
            ],
            [
              "DATE",
              "2031-04-18"
            ],
            [
              "AUTHOR",
              "OPERATOR OP-04"
            ],
            [
              "TIME REFERENCE",
              "OPERATIONS CLOCK (EVENT CONTROLLER)"
            ],
            [
              "STATUS",
              "TECHNICAL VERIFICATION PENDING"
            ]
          ]
        },
        {
          "heading": "01 / INCIDENT SUMMARY",
          "text": "At approximately 02:16, a scheduled transmission requested through channel CH-04 was unsuccessful. The operator console displayed a communication failure notification. No outgoing transmission was confirmed."
        },
        {
          "heading": "02 / OBSERVATIONS",
          "text": "At 02:11:04, an independent RF monitor registered an elevated noise floor near the station antenna system. The reading exceeded the routine baseline. The operator noted that similar interference episodes had accompanied radio equipment faults in previous incidents. At 02:16, the console accepted the operator's transmission command for processing. A failure notification appeared shortly afterward. The transmitter assembly was not physically inspected during the incident."
        },
        {
          "heading": "03 / PRELIMINARY ASSESSMENT",
          "text": "Possible radio subsystem malfunction associated with the earlier elevated electromagnetic noise reading."
        },
        {
          "heading": "04 / RECOMMENDED ACTION",
          "text": "Suspend further scheduled traffic pending a technical inspection of the primary radio assembly."
        }
      ]
    },
    "B": {
      "title": "EVENT CONTROLLER / LOG-B17",
      "meta": "DATE 2031-04-18 / CLOCK: EVENT CONTROLLER LOCAL / RECORD INTEGRITY: VERIFIED",
      "blocks": [
        {
          "rows": [
            [
              "02:11:04",
              "RF MONITOR / NOISE ALERT RECEIVED"
            ],
            [
              "02:12:20",
              "CH-04 / TEST TRANSMISSION ACKNOWLEDGED"
            ],
            [
              "02:12:21",
              "CH-04 / TEST RESULT: SUCCESS"
            ],
            [
              "02:14:30",
              "REFERENCE PULSE / ID 7A3F"
            ],
            [
              "02:15:12",
              "CHANNEL CONFIG / REV 0182 REQUESTED"
            ],
            [
              "02:15:13",
              "CHANNEL CONFIG / REV 0182 APPLIED"
            ],
            [
              "02:16:03",
              "TX REQUEST / SELECTED CHANNEL CH-04"
            ],
            [
              "02:16:04",
              "TX REQUEST / NOT COMPLETED"
            ],
            [
              "02:17:20",
              "OPERATOR REPORT / IR-017 CREATED"
            ]
          ]
        },
        {
          "heading": "SYSTEM NOTES",
          "text": "The operator console accepts a transmission command before the transmission controller evaluates the active channel configuration. Configuration revisions are identified by revision number in the event log."
        }
      ]
    },
    "C": {
      "title": "RADIO DIAGNOSTICS / CAP-C09",
      "meta": "DATE 2031-04-18 / CLOCK: DIAGNOSTIC LOCAL",
      "blocks": [
        {
          "heading": "RECORDED REFERENCE EVENT",
          "rows": [
            [
              "02:09:30",
              "REFERENCE PULSE / ID 7A3F"
            ]
          ]
        },
        {
          "heading": "DIAGNOSTIC SNAPSHOT",
          "rows": [
            [
              "CAPTURE TIMESTAMP",
              "02:11:04"
            ],
            [
              "ACTIVE CONFIG REV",
              "0182"
            ],
            [
              "TX MODULE SELF-TEST",
              "PASS"
            ],
            [
              "TX HARDWARE STATE",
              "READY"
            ],
            [
              "CH-04 STATE",
              "DISABLED"
            ],
            [
              "TRANSMISSION REQUEST",
              "REJECTED"
            ],
            [
              "REJECTION DETAIL",
              "SELECTED PATH NOT AVAILABLE"
            ],
            [
              "RF MONITOR / NOISE FLOOR",
              "WITHIN NORMAL RANGE"
            ]
          ]
        },
        {
          "heading": "DIAGNOSTIC NOTES",
          "text": "READY indicates that the monitored transmitter self-checks passed at capture time; it does not certify every possible hardware condition. Both local clocks are specified to drift by less than one second per hour over the investigation interval."
        }
      ]
    }
  },
  "questions": [
    "What most likely caused the unsuccessful transmission?",
    "Reconstruct the relevant sequence of events.",
    "Which evidence supports your explanation? How do the records relate?",
    "What cannot be established from these records?"
  ]
};
