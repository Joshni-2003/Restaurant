import CustomCarousel from "./components/Carousel"
import GetRecipes from "./components/fetchProducts"
import CustomNavbar from "./components/Navbar"
import { CustomSpinner } from "./components/Spinner"

function Home(){
  return(
<>
<CustomNavbar/>
<CustomCarousel/>
<CustomSpinner/>
<GetRecipes/>
</>
  )
}
export default Home