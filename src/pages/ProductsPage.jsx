import Card from "../components/Card";
import { useProducts } from "../context/ProductsContext";
import styles from "./ProductsPage.module.css";

function ProductsPage() {
    
    const products = useProducts();

  return (
    <div className={styles.container} >
        <div  className={styles.product}>
            {!products.length && (<p>Loading...</p>)}
            {products.map((product)=> (
                <Card key={product.id} data = {product} />
            )) }
        </div>
        <div>Sidebar</div>
    </div>
  )
}

export default ProductsPage