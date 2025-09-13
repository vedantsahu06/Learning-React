import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import React from 'react'
import authService from './appwrite/auth'
import './App.css'
import { login, logout } from './store/authSlice'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

function App() {
 
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()


  useEffect(()=>{
    authService.getCurrentUser()
      .then((userData)=>{
        if(userData){
          dispatch(login({userData}))
        }else{
          dispatch(logout())
        }
      })      
      .finally(()=> setLoading(false))
    
  }, [])

  return !loading ? (
    <>
    <div className='min-h-screen w-full-block bg-red-100 flex items-center justify-center '>\
      <div className='w-full-block bg-grey-700 text-black'>
        <Header />
        <Footer />
        </div>
    </div>
    </>
  ): null
}

export default App
