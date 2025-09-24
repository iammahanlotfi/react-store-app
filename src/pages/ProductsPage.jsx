import { ImSearch } from "react-icons/im";
import Card from "../components/Card";
import Loader from "../components/Loader";
import { useProducts } from "../context/ProductsContext";
import styles from "./ProductsPage.module.css";
import { useState } from "react";

function ProductsPage() {

    const products = useProducts();

    const [serach , setSearch] = useState("");

    const searchHandler = ()=> { 
        console.log("search") ;
        
    }
  return (
    <>
    <div>
        <input type="text" placeholder="Search..." value={serach} onChange={e => setSearch(e.target.value.toLowerCase().trim())} />
        <button onClick={searchHandler} > 
            <ImSearch/>
        </button>    
    </div>

    <div className={styles.container} >
        <div  className={styles.product}>
            {!products.length && <Loader/>}
            {products.map((product)=> (
                <Card key={product.id} data = {product} />
            )) }
        </div>
        <div>Sidebar</div>
    </div>
    </>
  )
}

export default ProductsPage