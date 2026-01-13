import { useEffect, useState } from "react"
import { CustomSpinner } from "./Spinner";
import { Link } from "react-router";

function GetRecipes(){
    const[recipes,setRecipes]=useState("")
    useEffect(()=>{
        fetch('https://dummyjson.com/recipes')
        .then(res => res.json())
        // .then((response)=>console.log(response));
        .then(res=>setRecipes(res.recipes))
        // .then(res=>console.log(res))

    },[])
    return(
        <>
        {recipes.length>0?<>
            {recipes.map(each=><Link to={`/${each.id}`}><img src={each.image} style={{width:"250px"}}/></Link>)}
            </>:<CustomSpinner/>}
            </>

            
    )
}
export default GetRecipes