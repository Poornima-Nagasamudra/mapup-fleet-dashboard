export const loadEvents = (events) => ({ type: 'LOAD_EVENTS', payload: { events } });
export const setPlaying = (v) => ({ type: 'SET_PLAYING', payload: v });
export const setSpeed = (v) => ({ type: 'SET_SPEED', payload: v });
export const advanceCursor = (c) => ({ type: 'ADVANCE_CURSOR', payload: c });
export const resetSimulation = () => ({ type: 'RESET_SIMULATION' });
