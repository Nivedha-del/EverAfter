
import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import HomePage from './pages/HomePage'
import ClientDashboardPage from './pages/ClientDashboardPage'
import Modal from './components/Modal'
import './App.css'

function App() {
  const [modal, setModal] = useState('')
  const [notice, setNotice] = useState('')

  const closeModal = () => {
    setModal('')
    setNotice('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    setNotice(
      'Thank you! This demo form is ready for backend integration.'
    )
  }

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              setModal={setModal}
              setNotice={setNotice}
            />
          }
        />

        <Route
          path="/client-dashboard"
          element={<ClientDashboardPage />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Modal
        modal={modal}
        closeModal={closeModal}
        handleSubmit={handleSubmit}
        notice={notice}
      />
    </>
  )
}

export default App
