import React from 'react'
import Home from './pages/Home'
import { RouterProvider } from 'react-router-dom'
import router from './routing/Router'

const App = () => {
  return (
    <RouterProvider router={router}/>
    // <div className='w-full mx-auto  '>
    //   <Home/>  
    // </div>
  )
}

export default App
