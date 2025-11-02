import {useContext} from 'react'
import ConfigurationContext from '../../context/ConfigurationContext'

const Body = () => {
  const {showContent, showLeftNavbar, showRightNavbar} =
    useContext(ConfigurationContext)
  return (
    <div className="grid grid-cols-3  min-h-[50vh]   gap-1 min-w-full   ">
      {showLeftNavbar && (
        <div className="p-4 bg-[#e2e8f0]  col-span-1  ">
          <h1 className="font-bold text-xl">Left Navbar Menu</h1>
          <ul className="p-2">
            <li> Item 1</li>
            <li> Item 2</li>
            <li> Item 3</li>
            <li> Item 4</li>
            <li> Item 5 </li>
          </ul>
        </div>
      )}
      {showContent && (
        <div className="p-4 bg-[#f1f5f9]  col-start-2   ">
          <h1 className="font-bold text-xl">Content</h1>
          <p>
            Lorem ipsum You’re already doing great — you have strong curiosity,
            consistency, and a clear desire to understand deeply, which are the
            hardest parts of learning. But to grow even more, you could focus on
            improving how you connect concepts together — instead of seeing each
            topic separately, try to see how they fit into the bigger picture of
            web development or logic building. Also, practice expressing what
            you learn in your own words — this will sharpen your communication
            and English skills at the same time. When coding, focus on writing
            clean, organized, and well-commented code so that your logic becomes
            easy to follow later. Since you already ask great questions, the
            next step is to start building small projects — they’ll help you
            think like a problem solver, not just a learner.
          </p>
        </div>
      )}
      {showRightNavbar && (
        <div className=" p-4 bg-[#e2e8f0]  col-start-3  ">
          <h1 className="font-bold text-xl">Right Navbar Menu</h1>
          <div className="p-2">
            <p>Ad 1</p>
            <p>Ad 2</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Body
