import { useDispatch, useSelector } from "react-redux";
import BasketCard from "../components/BasketCard";
import BasketSidebar from "../components/BasketSidebar";
// import {useCart} from "../context/CartContext"
import styles from "./CheckoutPage.module.css"

function CheckoutPage() {

  const state = useSelector((store) => store.cart) ; 
  console.log(state);

  if(!state.itemsCounter) { 
    return (
      <div className={styles.container} >
        <p style={{"marginLeft" : "10px"}} >Empty</p>
      </div>
    )
  }

  return (
    <div className={styles.container} >
      {state.itemsCounter > 0 ? (<BasketSidebar state={state} />) : (<div>
        <p style={{"marginLeft" : "10px"}} >Empty</p>
      </div>)}
      <div className={styles.products} >
        {state.selectedItems.map((product) =>(
          <BasketCard key={product.id} data = {product}  />
        ))}
      </div>
    </div>
  )
}

export default CheckoutPage