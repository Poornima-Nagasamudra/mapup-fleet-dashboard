const initialTripsState = {
  byId: {},
  list: [],
  fleetMetrics: { totalTrips: 0, completed: 0, cancelled: 0, percent50: 0, percent80: 0 },
};

function tripsReducer(state = initialTripsState, action) {
  switch (action.type) {
    case 'INIT_TRIPS': {
      const { tripsMeta } = action.payload;
      const byId = {};
      const list = tripsMeta.map((t) => {
        byId[t.trip_id] = {
          meta: t,
          eventsProcessed: 0,
          lastEvent: null,
          progressPercent: 0,
          status: 'pending',
          alerts: [],
        };
        return t.trip_id;
      });
      return { ...state, byId, list, fleetMetrics: { ...state.fleetMetrics, totalTrips: tripsMeta.length } };
    }
    case 'APPLY_EVENT': {
      const ev = action.payload;
      const byId = { ...state.byId };
      const trip = byId[ev.trip_id];
      if (!trip) return state;
      const t = { ...trip };
      t.eventsProcessed = (t.eventsProcessed || 0) + 1;
      t.lastEvent = ev;
      if (ev.event_type === 'trip_started') t.status = 'in_progress';
      if (ev.event_type === 'trip_completed') { t.status = 'completed'; t.progressPercent = 100; }
      if (ev.event_type === 'trip_cancelled') t.status = 'cancelled';
      if (ev.total_distance_km && ev.duration_minutes) {
        t.progressPercent = 100;
      } else if (ev.distance_travelled_km && t.meta.planned_distance_km) {
        t.progressPercent = Math.min(100, Math.round((ev.distance_travelled_km / t.meta.planned_distance_km) * 100));
      } else if (ev.distance_completed_km && t.meta.planned_distance_km) {
        t.progressPercent = Math.min(100, Math.round((ev.distance_completed_km / t.meta.planned_distance_km) * 100));
      }
      const alerts = (t.alerts || []).slice();
      if (ev.event_type === 'speed_violation') alerts.push({ type: 'speed', severity: ev.severity || 'moderate', ts: ev.timestamp });
      if (['device_error', 'signal_lost', 'battery_low'].includes(ev.event_type)) alerts.push({ type: ev.event_type, severity: ev.severity || 'warning', ts: ev.timestamp });
      t.alerts = alerts;
      byId[ev.trip_id] = t;
      const all = Object.values(byId);
      const fleetMetrics = {
        totalTrips: all.length,
        completed: all.filter((x) => x.status === 'completed').length,
        cancelled: all.filter((x) => x.status === 'cancelled').length,
        percent50: Math.round((all.filter((x) => x.progressPercent >= 50).length / (all.length || 1)) * 100),
        percent80: Math.round((all.filter((x) => x.progressPercent >= 80).length / (all.length || 1)) * 100),
      };
      return { ...state, byId, fleetMetrics };
    }
    case 'RESET_TRIPS': {
      const byId = { ...state.byId };
      for (const id of state.list) {
        const t = byId[id];
        if (t) {
          byId[id] = { ...t, eventsProcessed: 0, lastEvent: null, progressPercent: 0, status: 'pending', alerts: [] };
        }
      }
      return { ...state, byId, fleetMetrics: { totalTrips: state.list.length, completed: 0, cancelled: 0, percent50: 0, percent80: 0 } };
    }
    default:
      return state;
  }
}

export default tripsReducer;
