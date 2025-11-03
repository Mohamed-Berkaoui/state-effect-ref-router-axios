import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

function Home_ProductsList({search,products}) {


const filterdProds=products.data.filter(prod=>prod.title.toLowerCase().includes(search.toLowerCase()))

  if (products.loading) {
    return <h1>loading</h1>;
  }

  if (products.error) {
    return <h1>error</h1>;
  }

  return <div className="d-flex flex-wrap  gap-4 justify-content-center"> 
    {filterdProds.map(prod=><ProductCard key={prod.id} product={prod}/>)}
  </div>;
}

export default Home_ProductsList;
