import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"

function ProductDetails() {
    const {prodId}=useParams()
    const [product,setProduct]=useState({})
    useEffect(function(){
        axios.get("https://fakestoreapi.com/products/"+prodId)
        .then(res=>setProduct(res.data))
        .catch(e=>console.log(e))
    },[prodId])
    const navigate=useNavigate()

  return (
    <div><h1>{product.title}</h1>
         <button onClick={()=>navigate(-1)}>back</button>
    </div>
  )
}

export default ProductDetails