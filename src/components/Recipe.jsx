import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { CustomSpinner } from "./Spinner"
import { FaStar,FaStarHalfAlt } from "react-icons/fa";
import CustomNavbar from "./Navbar"

function Recipe(){
    const[recipe,setRecipe]=useState("")
    useEffect(()=>{
        fetch(`https://dummyjson.com/recipes/${id}`)
.then(res => res.json())
// .then(console.log);
.then((response)=>{
    // console.log(response)
    setRecipe(response)
})
    },[])
    let {id}=useParams()
    return(
        <>
        {/* <h1>{id}</h1> */}
        <CustomNavbar/>
        {recipe?<>

        <img src={recipe.image} style={{width:"300px"}}/>
        <h1>{recipe.name}</h1>
        <p>Meal type:{recipe.mealType}</p>
        <p>Rating:{recipe.rating}</p>
        <p>ReviewCount:{recipe.reviewCount}</p>
        {/* <p><span style={{fontWeight:"bold"}}>Ratings:</span>{Array(Math.floor(data?.rating)).fill(0).map(each=><FaStar color="#ffc107"/>)}  {Array(Math.ceil(data?.rating)).fill(0).length>Array(Math.floor(data?.rating)).fill(0).length&&  <FaStarHalfAlt color="#ffc107"/>}</p> */}
        </>:<CustomSpinner/>}

    </>)
}
export default Recipe