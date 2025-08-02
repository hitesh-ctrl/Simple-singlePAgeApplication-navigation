
import {BrowserRouter, Routes, Route, Link} from "react-router-dom"
import './App.css'
import { Children, useState } from "react"

function App() {
    const [currTab, setCurrTab] = useState(1)


  return (
    <>
    <BrowserRouter>
    <TrendingCoursesNav currTab={currTab} setCurrTab={setCurrTab} />
      <Routes>
        <Route>
            <Route path="/Trending-neet-courses" element={<CourseCard><NeetTrendingCourses/></CourseCard>}/>
            <Route path="/Trending-jee-courses" element={<CourseCard><JeeTrendingCourses/></CourseCard>}/>
            <Route path="/6to10-courses" element={<CourseCard><SixToTenCourses/></CourseCard>}/>
        </Route>

      </Routes>
    </BrowserRouter>
    </>
  )
}

const TrendingCoursesNav = ({ currTab, setCurrTab }) =>{
  return(
    <div style={{width:"100", backgroundColor:"grey"}}>
      <h2>Trending Courses</h2>
      <br />
      <div>
        <Link to={"/Trending-neet-courses"}><button style={{color:currTab===1?"Red":"black"}} onClick={()=>{setCurrTab(1)}}>NEET</button></Link>
        <Link to={"/Trending-jee-courses"}><button style={{color:currTab===2?"Red":"black"}} onClick={()=>{setCurrTab(2)}}>JEE</button></Link>
        <Link to={"/6to10-courses"}><button style={{color:currTab===3?"Red":"black"}} onClick={()=>{setCurrTab(3)}}>6-10 classes</button></Link>
        
      </div>
    </div>
  )
}

const NeetTrendingCourses = () =>{
  return(
    <h3>neet courses</h3>
  )
}
const JeeTrendingCourses = () =>{
  return(
    <h3>jee courses</h3>
  )
}
const SixToTenCourses = () =>{
  return(
    <h3>6-10 courses</h3>
  )
}

const CourseCard = ({children})=>{
  const cardStyle = {
  width: '320px',
  backgroundColor: '#ffffff',
  borderRadius: '12px',
  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
  overflow: 'hidden',
  padding: '16px',
  fontFamily: 'Segoe UI, sans-serif',
  color: '#333',
  margin: '20px auto',
  transition: 'transform 0.3s ease',
  display: 'flex',
  flexDirection: 'row', 
  gap: '20px',           
  justifyContent: 'center', 
  alignItems: 'flex-start',
  
};
  return(
    <div >
      <div style={cardStyle}>
      {children}
      </div>
      <div style={cardStyle}>
      {children}
      </div>
    </div>
  )
}

export default App
