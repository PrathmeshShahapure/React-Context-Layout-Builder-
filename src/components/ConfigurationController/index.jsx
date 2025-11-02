import {useContext} from 'react'
import ConfigurationContext from '../../context/ConfigurationContext'

const ConfigurationController = () => {
  const {
    showContent,
    onToggleShowContent,
    showLeftNavbar,
    onToggleShowLeftNavbar,
    showRightNavbar,
    onToggleShowRightNavbar,
  } = useContext(ConfigurationContext)
  return (
    <div className="min-h-[20vh] bg-[#475569] text-white p-4 px-15 ">
      <h1 className="text-4xl font-bold   text-clifford">Layout</h1>
      <div className="flex flex-col gap-1 my-2">
        <label className="gap-2">
          <input
            checked={showContent}
            onChange={onToggleShowContent}
            className="mr-1"
            type="checkbox"
          />
          Content
        </label>
        <label className="gap-2">
          <input
            checked={showLeftNavbar}
            onClick={onToggleShowLeftNavbar}
            className="mr-1"
            type="checkbox"
          />
          Left Navbar
        </label>
        <label className="gap-2">
          <input
            checked={showRightNavbar}
            onClick={onToggleShowRightNavbar}
            className="mr-1"
            type="checkbox"
          />
          Right Navbar
        </label>
      </div>
    </div>
  )
}

export default ConfigurationController
