import './assets/styles/App.css'
import './assets/styles/index.css'
import { BrowserRouter } from 'react-router-dom'
import { Route, Routes } from 'react-router-dom'
import Welcome from './pages/Welcome'
import LoveAtFirstSight from './pages/LoveAtFirstSight'
import PrettoFindsAFriend from './pages/PrettoFindsAFriend'

function App() {
    return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/love" element={<LoveAtFirstSight />} />
            <Route path="/pretto" element={<PrettoFindsAFriend />} />
        </Routes>
    </BrowserRouter>
    )
}

export default App
