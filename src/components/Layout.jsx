import Header from './Header'
import Footer from './Footer'
import Body from './Body/index.jsx'

const Layout = () => (
  <div className=" min-h-[75vh] flex flex-col justify-between px-15 max-md:px-0 my-2  ">
    <Header />
    <Body />
    <Footer />
  </div>
)
export default Layout
