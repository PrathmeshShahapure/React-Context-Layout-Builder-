import {useState} from 'react'
import ConfigurationController from './components/ConfigurationController'
import Layout from './components/Layout'
import ConfigurationContext from './context/ConfigurationContext'


const App = () => {
  const [showContent, setShowContent] = useState(true)
  const [showLeftNavbar, setShowLeftNavbar] = useState(true)
  const [showRightNavbar, setShowRightNavbar] = useState(true)
  const onToggleShowContent = () => {
    setShowContent(prev => !prev)
  }
  const onToggleShowLeftNavbar = () => {
    setShowLeftNavbar(press => !press)
  }
  const onToggleShowRightNavbar = () => {
    setShowRightNavbar(prev => !prev)
  }
  return (
    <div className="min-h-screen  flex flex-col">
      <ConfigurationContext.Provider
        value={{
          showContent,
          onToggleShowContent,
          showLeftNavbar,
          onToggleShowLeftNavbar,
          showRightNavbar,
          onToggleShowRightNavbar,
        }}
      >
        <ConfigurationController />
        <Layout />
      </ConfigurationContext.Provider>
    </div>
  )
}

export default App
