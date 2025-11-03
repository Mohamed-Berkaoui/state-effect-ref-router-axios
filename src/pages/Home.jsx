import {  useEffect, useState } from "react"
import Home_ProductsList from "../components/Home_ProductsList"
import Home_Search from "../components/Home_Search"
import axios from "axios";

function Home() {
  const [products, setProducts] = useState({
    data: [],
    loading: false,
    error: null,
  });

  async function getProd() {
    try {
      setProducts({ ...products, loading: true });
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts({ ...products, data: res.data, loading: false });
    } catch (e) {
        console.log(e)
      setProducts({ ...products, loading: false, error: e.message });
    }
  }

  useEffect(function () {
    getProd();
  }, []);

    const [search,setSearch]=useState("")
  return (
    <>
    <Home_Search setSearch={setSearch} products={products} search={search} />
    <Home_ProductsList search={search} products={products}/>
    </>
  )
}

export default Home