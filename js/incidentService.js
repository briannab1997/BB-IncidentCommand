(function initIncidentService(globalScope) {
  const phaseOrder = ["Identification", "Containment", "Eradication", "Recovery", "Lessons Learned"];
  const statusOrder = ["Open", "In Progress", "Complete"];
  const priorityRank = {
    Critical: 3,
    High: 2,
    Medium: 1
  };

  function cloneIncident(incident) {
    return {
      ...incident,
      affectedAssets: incident.affectedAssets.map((asset) => ({ ...asset })),
      timeline: incident.timeline.map((event) => ({ ...event })),
      actions: incident.actions.map((action) => ({ ...action })),
      evidence: incident.evidence.map((item) => ({ ...item })),
      communications: incident.communications.map((message) => ({ ...message }))
    };
  }

  function calculateMetrics(incident) {
    const openActions = incident.actions.filter((action) => action.status !== "Complete");
    const completeActions = incident.actions.filter((action) => action.status === "Complete");

    return {
      severity: incident.severity,
      systemsAffected: incident.affectedAssets.length,
      openActions: openActions.length,
      completeActions: completeActions.length,
      evidenceItems: incident.evidence.length,
      communications: incident.communications.length,
      completionRate: Math.round((completeActions.length / incident.actions.length) * 100)
    };
  }

  function sortActions(actions) {
    return [...actions].sort((a, b) => {
      if (a.status !== b.status) return statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status);
      const priorityDifference = (priorityRank[b.priority] || 0) - (priorityRank[a.priority] || 0);
      if (priorityDifference !== 0) return priorityDifference;
      return phaseOrder.indexOf(a.phase) - phaseOrder.indexOf(b.phase);
    });
  }

  function groupTimelineByPhase(timeline) {
    return phaseOrder.map((phase) => ({
      phase,
      events: timeline.filter((event) => event.phase === phase)
    })).filter((group) => group.events.length > 0);
  }

  function updatePhase(incident, phase) {
    if (!phaseOrder.includes(phase)) return incident;
    return { ...incident, phase };
  }

  function completeNextAction(incident) {
    const nextAction = sortActions(incident.actions).find((action) => action.status !== "Complete");
    if (!nextAction) return incident;

    const updatedActions = incident.actions.map((action) => {
      if (action.id !== nextAction.id) return action;
      return { ...action, status: "Complete" };
    });

    return { ...incident, actions: updatedActions };
  }

  function getPhaseSummary(incident) {
    const phaseActions = incident.actions.filter((action) => action.phase === incident.phase);
    const openPhaseActions = phaseActions.filter((action) => action.status !== "Complete");
    return `${openPhaseActions.length} open ${incident.phase.toLowerCase()} action${openPhaseActions.length === 1 ? "" : "s"}.`;
  }

  const incidentService = {
    phaseOrder,
    statusOrder,
    cloneIncident,
    calculateMetrics,
    sortActions,
    groupTimelineByPhase,
    updatePhase,
    completeNextAction,
    getPhaseSummary
  };

  globalScope.incidentService = incidentService;

  if (typeof module !== "undefined") {
    module.exports = incidentService;
  }
})(typeof window !== "undefined" ? window : globalThis);
