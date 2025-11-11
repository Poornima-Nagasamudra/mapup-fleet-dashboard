import React from 'react'
import FleetOverview from '../components/FleetOverview'
import PlaybackControls from '../components/PlaybackControls'
import TripsList from '../components/TripsList'
export default function LeftPanel() {
  return (
    <div>
      <FleetOverview />
      <PlaybackControls />
      <TripsList />
    </div>
  )
}
