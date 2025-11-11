export function groupTripsMetaFromEvents(events) {
  const metaById = {};
  for (const ev of events) {
    if (!metaById[ev.trip_id]) metaById[ev.trip_id] = { trip_id: ev.trip_id, vehicle_id: ev.vehicle_id || 'unknown', planned_distance_km: ev.planned_distance_km || 100 };
    if (ev.event_type === 'trip_started') {
      metaById[ev.trip_id] = { ...metaById[ev.trip_id], planned_distance_km: ev.planned_distance_km || metaById[ev.trip_id].planned_distance_km, estimated_duration_hours: ev.estimated_duration_hours, started_at: ev.timestamp };
    }
  }
  return Object.values(metaById);
}

export function generateSampleEvents() {
  const now = new Date('2025-11-03T10:00:00.000Z').getTime();
  const evs = [];
  const tripA = 'trip_A_20251103';
  const tripB = 'trip_B_20251103';
  function push(obj) { evs.push({ ...obj }); }
  push({ event_id: 'e1', event_type: 'trip_started', timestamp: new Date(now + 0 * 60000).toISOString(), vehicle_id: 'VH_A', trip_id: tripA, planned_distance_km: 200, estimated_duration_hours: 4 });
  push({ event_id: 'e2', event_type: 'location_ping', timestamp: new Date(now + 5 * 60000).toISOString(), vehicle_id: 'VH_A', trip_id: tripA, location: { lat: 37.77, lng: -122.42 }, distance_travelled_km: 12.5 });
  push({ event_id: 'e3', event_type: 'vehicle_stopped', timestamp: new Date(now + 35 * 60000).toISOString(), vehicle_id: 'VH_A', trip_id: tripA, distance_travelled_km: 40 });
  push({ event_id: 'e4', event_type: 'refueling_started', timestamp: new Date(now + 195 * 60000).toISOString(), vehicle_id: 'VH_A', trip_id: tripA });
  push({ event_id: 'e5', event_type: 'refueling_completed', timestamp: new Date(now + 208 * 60000).toISOString(), vehicle_id: 'VH_A', trip_id: tripA, fuel_level_after_refuel: 80 });
  push({ event_id: 'e6', event_type: 'trip_completed', timestamp: new Date(now + 270 * 60000).toISOString(), vehicle_id: 'VH_A', trip_id: tripA, total_distance_km: 200, duration_minutes: 270 });
  push({ event_id: 'f1', event_type: 'trip_started', timestamp: new Date(now + 10 * 60000).toISOString(), vehicle_id: 'VH_B', trip_id: tripB, planned_distance_km: 30, estimated_duration_hours: 1 });
  push({ event_id: 'f2', event_type: 'location_ping', timestamp: new Date(now + 15 * 60000).toISOString(), vehicle_id: 'VH_B', trip_id: tripB, distance_travelled_km: 5 });
  push({ event_id: 'f3', event_type: 'speed_violation', timestamp: new Date(now + 40 * 60000).toISOString(), vehicle_id: 'VH_B', trip_id: tripB, movement: { speed_kmh: 85 }, speed_limit_kmh: 60, violation_amount_kmh: 25, severity: 'high' });
  push({ event_id: 'f4', event_type: 'device_error', timestamp: new Date(now + 55 * 60000).toISOString(), vehicle_id: 'VH_B', trip_id: tripB, error_type: 'sensor_malfunction' });
  push({ event_id: 'f5', event_type: 'trip_cancelled', timestamp: new Date(now + 60 * 60000).toISOString(), vehicle_id: 'VH_B', trip_id: tripB, cancellation_reason: 'vehicle_malfunction' });
  return evs;
}
