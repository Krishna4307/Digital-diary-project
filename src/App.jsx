import DiaryContextPage from "./diaryContextFolder/diaryContextComponent.jsx";
import { BrowserRouter,Route, Routes } from "react-router-dom"
import LoginPage from "./pages/loginPage.jsx"
import DiaryPage from "./pages/diaryPage.jsx"
import Navbar from "./pages/navbar.jsx" 
import About from "./pages/about.jsx";
import "./app.css"
function App(){
  return(
    <DiaryContextPage>
      <BrowserRouter basename="/Digital-diary-project">
        <div className="app-shell">
          <Navbar/>
          <Routes>
            <Route path="/" element={<DiaryPage/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/loginPage" element={<LoginPage/>}/>
          </Routes>
        </div>
      </BrowserRouter>
    </DiaryContextPage>
  )
}
export default App;