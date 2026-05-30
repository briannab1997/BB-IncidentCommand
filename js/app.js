const storageKey = "bb-incident-command-scenario";

const elements = {
  actionList: document.querySelector("#actionList"),
  actionsMetric: document.querySelector("#actionsMetric"),
  assetList: document.querySelector("#assetList"),
  commsList: document.querySelector("#commsList"),
  completeNext: document.querySelector("#completeNext"),
  currentPhase: document.querySelector("#currentPhase"),
  evidenceList: document.querySelector("#evidenceList"),
  evidenceMetric: document.querySelector("#evidenceMetric"),
  phaseSummary: document.querySelector("#phaseSummary"),
  reportSummary: document.querySelector("#reportSummary"),
  resetDemo: document.querySelector("#resetDemo"),
  scenarioName: document.querySelector("#scenarioName"),
  severityMetric: document.querySelector("#severityMetric"),
  systemsMetric: document.querySelector("#systemsMetric"),
  timelineCount: document.querySelector("#timelineCount"),
  timelineList: document.querySelector("#timelineList")
};

let incident = loadIncident();

function loadIncident() {
  const storedIncident = localStorage.getItem(storageKey);
  if (!storedIncident) return incidentService.cloneIncident(seedIncident);

  try {
    return JSON.parse(storedIncident);
  } catch {
    return incidentService.cloneIncident(seedIncident);
  }
}

function saveIncident() {
  localStorage.setItem(storageKey, JSON.stringify(incident));
}

function render() {
  renderHeader();
  renderMetrics();
  renderPhaseTrack();
  renderTimeline();
  renderAssets();
  renderActions();
  renderEvidence();
  renderComms();
  renderReport();
}

function renderHeader() {
  elements.scenarioName.textContent = incident.name;
  elements.currentPhase.textContent = incident.phase;
  elements.currentPhase.dataset.phase = incident.phase.toLowerCase().replace(/\s+/g, "-");
  elements.phaseSummary.textContent = incidentService.getPhaseSummary(incident);
}

function renderMetrics() {
  const metrics = incidentService.calculateMetrics(incident);
  elements.severityMetric.textContent = metrics.severity;
  elements.systemsMetric.textContent = metrics.systemsAffected;
  elements.actionsMetric.textContent = metrics.openActions;
  elements.evidenceMetric.textContent = metrics.evidenceItems;
}

function renderPhaseTrack() {
  document.querySelectorAll("[data-phase]").forEach((button) => {
    button.classList.toggle("active", button.dataset.phase === incident.phase);
  });
}

function renderTimeline() {
  const groups = incidentService.groupTimelineByPhase(incident.timeline);
  elements.timelineCount.textContent = `${incident.timeline.length} events`;
  elements.timelineList.innerHTML = groups.map((group) => `
    <section class="timeline-group">
      <h3>${group.phase}</h3>
      ${group.events.map((event) => `
        <article class="timeline-event">
          <span>${event.time}</span>
          <div>
            <strong>${event.title}</strong>
            <p>${event.detail}</p>
            <small>${event.source}</small>
          </div>
        </article>
      `).join("")}
    </section>
  `).join("");
}

function renderAssets() {
  elements.assetList.innerHTML = incident.affectedAssets.map((asset) => `
    <article class="asset-card">
      <span>${asset.id}</span>
      <strong>${asset.name}</strong>
      <p>${asset.type} · ${asset.owner}</p>
      <div class="asset-status">${asset.status}</div>
      <small>${asset.impact}</small>
    </article>
  `).join("");
}

function renderActions() {
  elements.actionList.innerHTML = incidentService.sortActions(incident.actions).map((action) => `
    <article class="action-card ${action.status.toLowerCase().replace(/\s+/g, "-")}">
      <div>
        <span class="action-id">${action.id}</span>
        <h3>${action.title}</h3>
        <p>${action.phase} · ${action.owner}</p>
      </div>
      <div class="action-meta">
        <span class="priority ${action.priority.toLowerCase()}">${action.priority}</span>
        <span class="status">${action.status}</span>
      </div>
    </article>
  `).join("");
}

function renderEvidence() {
  elements.evidenceList.innerHTML = incident.evidence.map((item) => `
    <article>
      <span>${item.type}</span>
      <strong>${item.label}</strong>
      <p>${item.detail}</p>
      <small>Collected by ${item.collectedBy}</small>
    </article>
  `).join("");
}

function renderComms() {
  elements.commsList.innerHTML = incident.communications.map((message) => `
    <article>
      <div>
        <span>${message.time}</span>
        <strong>${message.audience}</strong>
      </div>
      <p>${message.message}</p>
      <small>${message.status}</small>
    </article>
  `).join("");
}

function renderReport() {
  const metrics = incidentService.calculateMetrics(incident);
  elements.reportSummary.innerHTML = `
    <article>
      <span>Incident ID</span>
      <strong>${incident.id}</strong>
    </article>
    <article>
      <span>Commander</span>
      <strong>${incident.incidentCommander}</strong>
    </article>
    <article>
      <span>Completion</span>
      <strong>${metrics.completionRate}%</strong>
    </article>
    <article class="wide">
      <span>Executive Summary</span>
      <p>${incident.summary}</p>
    </article>
  `;
}

function resetDemo() {
  incident = incidentService.cloneIncident(seedIncident);
  saveIncident();
  render();
}

document.addEventListener("click", (event) => {
  const phaseButton = event.target.closest("[data-phase]");
  const scrollButton = event.target.closest("[data-scroll-target]");

  if (phaseButton) {
    incident = incidentService.updatePhase(incident, phaseButton.dataset.phase);
    saveIncident();
    render();
  }

  if (scrollButton) {
    document.querySelectorAll(".nav-item").forEach((button) => button.classList.remove("active"));
    scrollButton.classList.add("active");
    document.querySelector(`#${scrollButton.dataset.scrollTarget}`).scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

elements.completeNext.addEventListener("click", () => {
  incident = incidentService.completeNextAction(incident);
  saveIncident();
  render();
});

elements.resetDemo.addEventListener("click", resetDemo);

render();
