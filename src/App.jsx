import React from 'react'
import './App.css'

import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { Button } from '@mui/material'
import dayjs from 'dayjs'

const App = () => {
  const [value, setValue] = React.useState(dayjs())

  const handleClick = () => {
    alert(`Your appoinment has been booked on ${value}`)
  }

  return (
    <div className='App'>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          value={value}
          onChange={(newValue) => setValue(newValue)}
        />
      </LocalizationProvider>

      <Button onClick={handleClick} variant='contained'>
        BOOK AN APPOINTMENT
      </Button>
    </div>
  )
}

export default App
