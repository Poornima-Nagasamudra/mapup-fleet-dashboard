import { createStore, combineReducers } from 'redux'
import tripsReducer from './reducers/tripsReducer'
import simulationReducer from './reducers/simulationReducer'

const rootReducer = combineReducers({
  trips: tripsReducer,
  simulation: simulationReducer,
})

const store = createStore(
  rootReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
)

export default store
