const assert = require("assert");
const { seedIncident } = require("../js/data");
const incidentService = require("../js/incidentService");

const incident = incidentService.cloneIncident(seedIncident);

assert.notStrictEqual(incident, seedIncident, "incident should be cloned before use");
assert.notStrictEqual(incident.actions, seedIncident.actions, "nested actions should be cloned");
assert.strictEqual(incident.affectedAssets.length, 3, "scenario should include three affected assets");

const metrics = incidentService.calculateMetrics(incident);
assert.strictEqual(metrics.severity, "High", "metrics should expose severity");
assert.strictEqual(metrics.systemsAffected, 3, "metrics should count affected systems");
assert.strictEqual(metrics.openActions, 3, "metrics should count incomplete actions");
assert.strictEqual(metrics.completeActions, 3, "metrics should count completed actions");
assert.strictEqual(metrics.evidenceItems, 4, "metrics should count evidence items");
assert.strictEqual(metrics.completionRate, 50, "completion rate should be rounded");

const sortedActions = incidentService.sortActions(incident.actions);
assert.strictEqual(sortedActions[0].status, "Open", "open actions should appear first");
assert.strictEqual(sortedActions[0].priority, "High", "highest priority open action should appear first");

const groupedTimeline = incidentService.groupTimelineByPhase(incident.timeline);
assert.strictEqual(groupedTimeline[0].phase, "Identification", "timeline should follow phase order");
assert.strictEqual(groupedTimeline[0].events.length, 2, "identification phase should have two events");

const containmentIncident = incidentService.updatePhase(incident, "Containment");
assert.strictEqual(containmentIncident.phase, "Containment", "phase should update when valid");
assert.strictEqual(incidentService.updatePhase(incident, "Invalid").phase, incident.phase, "invalid phase should not update");

const progressedIncident = incidentService.completeNextAction(incident);
const openAfterProgress = incidentService.calculateMetrics(progressedIncident).openActions;
assert.strictEqual(openAfterProgress, 2, "complete next action should reduce open action count");

const summary = incidentService.getPhaseSummary(containmentIncident);
assert.strictEqual(summary, "0 open containment actions.", "phase summary should count phase-specific open work");

console.log("All IncidentCommand tests passed.");
