const seedIncident = {
  id: "INC-2026-0529",
  name: "Ransomware Containment",
  severity: "High",
  phase: "Eradication",
  startedAt: "2026-05-29 06:42",
  incidentCommander: "B. Brockington",
  summary: "Multiple workstations reported encrypted files after a suspicious attachment was opened. Response team is validating scope, isolating affected endpoints, and protecting shared file systems.",
  affectedAssets: [
    {
      id: "HOST-1042",
      name: "finance-laptop-17",
      type: "Workstation",
      owner: "Finance",
      status: "Isolated",
      impact: "Confirmed encrypted user files"
    },
    {
      id: "HOST-1088",
      name: "claims-desktop-22",
      type: "Workstation",
      owner: "Claims Operations",
      status: "Under Review",
      impact: "Suspicious process execution"
    },
    {
      id: "SRV-2210",
      name: "shared-files-03",
      type: "File Server",
      owner: "Infrastructure",
      status: "Protected",
      impact: "Write access temporarily restricted"
    }
  ],
  timeline: [
    {
      id: "EVT-01",
      time: "06:42",
      phase: "Identification",
      title: "Initial report received",
      detail: "Finance user reported encrypted files and ransom note on local desktop.",
      source: "Service Desk"
    },
    {
      id: "EVT-02",
      time: "06:51",
      phase: "Identification",
      title: "Endpoint alert correlated",
      detail: "EDR alert matched suspicious attachment execution on finance-laptop-17.",
      source: "Endpoint Detection"
    },
    {
      id: "EVT-03",
      time: "07:04",
      phase: "Containment",
      title: "Primary endpoint isolated",
      detail: "finance-laptop-17 was removed from the network and active sessions were revoked.",
      source: "Response Team"
    },
    {
      id: "EVT-04",
      time: "07:18",
      phase: "Containment",
      title: "Shared file system protected",
      detail: "Write access on shared-files-03 was temporarily restricted while scope was validated.",
      source: "Infrastructure"
    },
    {
      id: "EVT-05",
      time: "07:36",
      phase: "Eradication",
      title: "Malicious attachment hash blocked",
      detail: "Attachment hash was added to endpoint protection block list.",
      source: "Security Operations"
    },
    {
      id: "EVT-06",
      time: "08:12",
      phase: "Recovery",
      title: "Backup restore point verified",
      detail: "Clean restore point identified for impacted user files.",
      source: "Backup Admin"
    }
  ],
  actions: [
    {
      id: "ACT-100",
      phase: "Identification",
      title: "Validate affected user report",
      owner: "Service Desk",
      status: "Complete",
      priority: "High"
    },
    {
      id: "ACT-110",
      phase: "Containment",
      title: "Isolate confirmed infected workstation",
      owner: "Endpoint Team",
      status: "Complete",
      priority: "Critical"
    },
    {
      id: "ACT-120",
      phase: "Containment",
      title: "Restrict write access to shared file system",
      owner: "Infrastructure",
      status: "Complete",
      priority: "Critical"
    },
    {
      id: "ACT-130",
      phase: "Eradication",
      title: "Block malicious attachment hash",
      owner: "Security Operations",
      status: "In Progress",
      priority: "High"
    },
    {
      id: "ACT-140",
      phase: "Recovery",
      title: "Restore affected files from clean backup",
      owner: "Backup Admin",
      status: "Open",
      priority: "High"
    },
    {
      id: "ACT-150",
      phase: "Lessons Learned",
      title: "Document root cause and user awareness follow-up",
      owner: "Incident Commander",
      status: "Open",
      priority: "Medium"
    }
  ],
  evidence: [
    {
      id: "EVD-01",
      type: "Endpoint Alert",
      label: "Encoded PowerShell execution",
      detail: "Process tree shows invoice_viewer.exe launching powershell.exe with encoded command.",
      collectedBy: "Security Operations"
    },
    {
      id: "EVD-02",
      type: "File Hash",
      label: "Attachment SHA256",
      detail: "Hash added to block list after correlation with affected endpoint.",
      collectedBy: "Endpoint Team"
    },
    {
      id: "EVD-03",
      type: "User Report",
      label: "Ransom note screenshot",
      detail: "User-provided screenshot confirms ransomware note on finance-laptop-17.",
      collectedBy: "Service Desk"
    },
    {
      id: "EVD-04",
      type: "Backup Record",
      label: "Clean restore point",
      detail: "Backup snapshot from 2026-05-28 23:00 verified as clean.",
      collectedBy: "Backup Admin"
    }
  ],
  communications: [
    {
      id: "COM-01",
      audience: "IT Leadership",
      time: "07:10",
      status: "Sent",
      message: "Confirmed endpoint isolated. Scope review underway. Shared file system protections applied."
    },
    {
      id: "COM-02",
      audience: "Affected Department",
      time: "07:30",
      status: "Draft",
      message: "Finance team advised not to open unexpected invoice attachments while investigation continues."
    },
    {
      id: "COM-03",
      audience: "Security Team",
      time: "08:00",
      status: "Sent",
      message: "Attachment hash and process indicators shared for monitoring and blocking."
    }
  ]
};

if (typeof module !== "undefined") {
  module.exports = { seedIncident };
}
