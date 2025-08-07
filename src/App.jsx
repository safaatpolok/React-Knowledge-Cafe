
import './App.css'
import Header from './Components/HEader/Header'
import Blogs from './Components/Blogs/Blogs'
import Bookmarkes from './Components/Bookmarkes/Bookmarkes'

function App() {

  return (
    <>
      <Header></Header>
      <div className='md:flex'>
        <Blogs></Blogs>
        <Bookmarkes></Bookmarkes>
      </div>
    </>
  )
}

export default App
