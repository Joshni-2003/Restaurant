import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import CustomNavbar from './components/Navbar.jsx';
import CustomCarousel from './components/Carousel.jsx';
import { CustomSpinner } from './components/Spinner.jsx';
import GetRecipes from './components/fetchProducts.jsx';
import Home from './App.jsx';
import NotFound from './components/NotFound.jsx';
import { BrowserRouter, Routes, Route } from "react-router";
import Recipe from './components/Recipe.jsx';


createRoot(document.getElementById('root')).render(
<>


<BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/:id' element={<Recipe/>}/>
      <Route path="*" element={<NotFound />} />
    </Routes>
</BrowserRouter>

</>
    
  
)
