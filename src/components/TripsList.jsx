import React from 'react'
import { useSelector } from 'react-redux'
import { Grid } from '@mui/material'
import TripCard from './TripCard'
export default function TripsList() {
  const tripList = useSelector(s => s.trips.list)
  return (
    <Grid container spacing={2} sx={{ mt: 1 }}>
      {tripList.map(id => (
        <Grid item xs={12} sm={6} key={id}>
          <TripCard tripId={id} />
        </Grid>
      ))}
    </Grid>
  )
}
