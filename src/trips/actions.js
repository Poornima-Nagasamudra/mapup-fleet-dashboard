export const initTrips = (tripsMeta) => ({ type: 'INIT_TRIPS', payload: { tripsMeta } });
export const applyEvent = (ev) => ({ type: 'APPLY_EVENT', payload: ev });
export const resetTrips = () => ({ type: 'RESET_TRIPS' });
