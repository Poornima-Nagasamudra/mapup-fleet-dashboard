import React from 'react'
import { useSelector } from 'react-redux'
import { Card, CardContent, Typography, Box, LinearProgress, List, ListItem, ListItemText } from '@mui/material'

function formatTime(ts) { try { return new Date(ts).toLocaleString() } catch(e){ return ts } }

export default function TripCard({ tripId }) {
  const trip = useSelector(s => s.trips.byId[tripId])
  if (!trip) return null
  const meta = trip.meta
  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <Typography variant="subtitle1">{meta.trip_id}</Typography>
            <Typography variant="caption">Vehicle: {meta.vehicle_id}</Typography>
          </div>
          <div>
            <Typography variant="caption">Status: {trip.status}</Typography>
          </div>
        </Box>
        <Box sx={{ mt: 1 }}>
          <LinearProgress variant="determinate" value={trip.progressPercent} />
          <Typography variant="caption">Progress: {trip.progressPercent}%</Typography>
        </Box>
        <Box sx={{ mt: 1 }}>
          <Typography variant="body2">Last event: {trip.lastEvent ? trip.lastEvent.event_type + ' @ ' + formatTime(trip.lastEvent.timestamp) : '—'}</Typography>
          <Typography variant="body2">Events processed: {trip.eventsProcessed}</Typography>
        </Box>
        <Box sx={{ mt: 1 }}>
          <Typography variant="body2">Alerts:</Typography>
          <List dense>
            {trip.alerts.slice(-3).map((a, idx) => (
              <ListItem key={idx}><ListItemText primary={`${a.type} (${a.severity}) — ${formatTime(a.ts)}`} /></ListItem>
            ))}
          </List>
        </Box>
      </CardContent>
    </Card>
  )
}
