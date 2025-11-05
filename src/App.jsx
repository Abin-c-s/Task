import './App.css'
import { Route, Routes } from 'react-router'
import Login from './Pages/Login'
import Register from './Pages/Regisster'
import Dashboard from './Pages/DashBoard'

function App() {

  return (
    <>
     <Routes>
      <Route  path='/' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/home' element={<Dashboard/>}/>
      </Routes> 
    </>
  )
}

export default App
