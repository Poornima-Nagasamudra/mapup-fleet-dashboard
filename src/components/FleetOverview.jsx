import React from 'react'
import { useSelector } from 'react-redux'
import { Card, CardContent, Typography, Box, Chip } from '@mui/material'
export default function FleetOverview() {
  const fm = useSelector(s => s.trips.fleetMetrics)
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">Fleet Overview</Typography>
        <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
          <Chip label={`Total trips: ${fm.totalTrips}`} />
          <Chip label={`Completed: ${fm.completed}`} color="success" />
          <Chip label={`Cancelled: ${fm.cancelled}`} color="error" />
          <Chip label={`≥50%: ${fm.percent50}%`} />
          <Chip label={`≥80%: ${fm.percent80}%`} />
        </Box>
      </CardContent>
    </Card>
  )
}
