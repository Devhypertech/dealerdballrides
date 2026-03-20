import { useMemo, useState } from 'react'
import { Box, Grid } from '@mui/material'
import { myVehicles } from '../data/myVehicles'
import { MyVehicleCard } from '../components/vehicles/MyVehicleCard'
import { VehicleFilterTabs } from '../components/vehicles/VehicleFilterTabs'
import { VehiclesHeader } from '../components/vehicles/VehiclesHeader'

export function MyVehiclesPage() {
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(() => {
    if (filter === 'all') return myVehicles
    return myVehicles.filter((v) => v.filterKey === filter)
  }, [filter])

  return (
    <Box>
      <VehiclesHeader onAddVehicle={() => {}} />
      <VehicleFilterTabs activeKey={filter} onChange={setFilter} />

      <Grid container spacing={2.5}>
        {filtered.map((vehicle) => (
          <Grid key={vehicle.id} size={{ xs: 12, md: 6, lg: 4 }}>
            <MyVehicleCard vehicle={vehicle} />
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
