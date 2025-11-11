const initialSimState = { events: [], cursor: 0, playing: false, speed: 1, startTime: null, simTime: null };

function simulationReducer(state = initialSimState, action) {
  switch (action.type) {
    case 'LOAD_EVENTS': {
      const events = (action.payload.events || []).slice().sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
      return { ...state, events, cursor: 0, startTime: null, simTime: events.length ? events[0].timestamp : null };
    }
    case 'SET_PLAYING': {
      return { ...state, playing: action.payload, startTime: action.payload && !state.startTime ? Date.now() : state.startTime };
    }
    case 'SET_SPEED': return { ...state, speed: action.payload };
    case 'ADVANCE_CURSOR': {
      const cursor = action.payload;
      return { ...state, cursor, simTime: state.events[cursor] ? state.events[cursor].timestamp : state.simTime };
    }
    case 'RESET_SIMULATION': return { ...state, cursor: 0, playing: false, startTime: null, simTime: state.events.length ? state.events[0].timestamp : null };
    default: return state;
  }
}

export default simulationReducer;
