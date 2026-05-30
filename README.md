# BB IncidentCommand

BB IncidentCommand is a mock incident response command center built for portfolio use. It models how a response team might coordinate a cyber incident from identification through containment, eradication, recovery, and lessons learned.

The demo scenario follows a ransomware-style containment exercise with affected systems, timeline events, response actions, evidence, stakeholder communications, and an incident brief.

Live demo: https://briannab1997.github.io/BB-IncidentCommand/

## Screenshots

![IncidentCommand dashboard](assets/incident-command-dashboard.png)

![IncidentCommand response actions](assets/incident-command-actions.png)

## What It Does

- Tracks an active cyber incident through response phases.
- Shows incident severity, affected systems, open actions, and evidence count.
- Displays a phase-based incident timeline.
- Lists affected systems with impact and containment status.
- Tracks response actions by phase, owner, priority, and completion status.
- Lets users complete the next open response action.
- Includes evidence and communications logs.
- Produces a concise incident brief with commander, completion rate, and summary.
- Saves demo progress in browser local storage.
- Includes tests for metrics, phase logic, action sorting, timeline grouping, and completion behavior.

## Why This Project

Incident response requires more than noticing an alert. It requires coordination, documentation, containment decisions, recovery planning, and clear communication. BB IncidentCommand is not a real incident response platform, but it demonstrates how I think through an active response workflow:

- understand what happened
- identify impacted systems
- prioritize containment
- track evidence and communications
- move through response phases
- document lessons learned

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Browser localStorage
- Node.js test runner

## Run Locally

```bash
npm start
```

Then open:

```text
http://localhost:8000
```

## Test

```bash
npm test
```

## Project Structure

```text
.
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── data.js
│   └── incidentService.js
├── tests/
│   └── incidentService.test.js
├── index.html
├── package.json
└── README.md
```

## Portfolio Summary

BB IncidentCommand is a mock incident response command center for managing cyber incident phases, timelines, affected systems, evidence, response actions, communications, and after-action reporting.
