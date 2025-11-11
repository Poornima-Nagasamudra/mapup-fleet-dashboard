import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Paper, IconButton, FormControl, InputLabel, Select, MenuItem } from '@mui/material'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import PauseIcon from '@mui/icons-material/Pause'
import ReplayIcon from '@mui/icons-material/Replay'
import SpeedIcon from '@mui/icons-material/Speed'
import { setPlaying, resetSimulation, setSpeed } from '../simulation/actions'

export default function PlaybackControls() {
  const dispatch = useDispatch()
  const playing = useSelector(s => s.simulation.playing)
  const speed = useSelector(s => s.simulation.speed)
  return (
    <Paper sx={{ p: 1, display: 'flex', gap: 1, alignItems: 'center' }}>
      <IconButton onClick={() => dispatch(setPlaying(!playing))} size="large">
        {playing ? <PauseIcon /> : <PlayArrowIcon />}
      </IconButton>
      <IconButton onClick={() => { dispatch(resetSimulation()); /* reset trips action externally */ }} size="large">
        <ReplayIcon />
      </IconButton>
      <FormControl size="small" sx={{ minWidth: 120 }}>
        <InputLabel>Speed</InputLabel>
        <Select value={speed} label="Speed" onChange={(e) => dispatch(setSpeed(Number(e.target.value)))} startAdornment={<SpeedIcon sx={{ mr: 1 }} />}>
          <MenuItem value={1}>1x</MenuItem>
          <MenuItem value={5}>5x</MenuItem>
          <MenuItem value={10}>10x</MenuItem>
        </Select>
      </FormControl>
    </Paper>
  )
}
