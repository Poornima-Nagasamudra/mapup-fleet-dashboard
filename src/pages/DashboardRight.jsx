import React from 'react'
import { useSelector } from 'react-redux'
import { Card, CardContent, Typography, Box } from '@mui/material'

export default function RightPanel() {
  const sim = useSelector(s => s.simulation)
  return (
    <div>
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6">Simulation</Typography>
          <Typography variant="body2">Cursor: {sim.cursor} / {sim.events.length}</Typography>
          <Typography variant="body2">Sim time: {sim.simTime ? new Date(sim.simTime).toLocaleString() : '—'}</Typography>
          <Typography variant="body2">Playing: {sim.playing ? 'yes' : 'no'} at {sim.speed}x</Typography>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <Typography variant="h6">Map (placeholder)</Typography>
          <Box sx={{ height: 300, bgcolor: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
            <Typography variant="caption">Map placeholder — add Mapbox or Leaflet</Typography>
          </Box>
        </CardContent>
      </Card>
    </div>
  )
}
