import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Container, AppBar, Toolbar, Typography, Grid } from '@mui/material'
import LeftPanel from './pages/DashboardLeft'
import RightPanel from './pages/DashboardRight'
import { loadEvents } from './simulation/actions'
import { initTrips } from './trips/actions'
import { groupTripsMetaFromEvents, generateSampleEvents } from './utils/eventParser'

export default function App() {
  const dispatch = useDispatch()
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    async function load() {
      const paths = [
        '/assessment-fallback-data/trips_bundle.json',
        '/assessment-fallback-data/trips.json',
        '/assessment-fallback-data/trip_events_all.json',
      ]
      let events = null
      for (const p of paths) {
        try {
          const res = await fetch(p)
          if (!res.ok) continue
          const json = await res.json()
          if (Array.isArray(json)) { events = json; break }
          if (json.events && Array.isArray(json.events)) { events = json.events; break }
        } catch (e) {}
      }
      if (!events) events = generateSampleEvents()
      dispatch(loadEvents(events))
      const meta = groupTripsMetaFromEvents(events)
      dispatch(initTrips(meta))
      setLoaded(true)
    }
    load()
  }, [])

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      <AppBar position="static" sx={{ mb: 2 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>MapUp — Fleet Tracking Dashboard (Demo)</Typography>
          <Typography variant="caption">React + Redux (plain) + MUI</Typography>
        </Toolbar>
      </AppBar>

      {!loaded ? (<Typography>Loading events...</Typography>) : (
        <Grid container spacing={2}>
          <Grid item xs={12} md={5}><LeftPanel /></Grid>
          <Grid item xs={12} md={7}><RightPanel /></Grid>
        </Grid>
      )}
    </Container>
  )
}
