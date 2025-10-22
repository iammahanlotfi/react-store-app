import { createSlice } from "@reduxjs/toolkit";
import { sumPrice, sumQuantity } from "../../helper/helper";

const saveCart = JSON.parse(localStorage.getItem("cartState")) ; 

const initialState = saveCart || {
    selectedItems : [] , 
    itemsCounter : 0 , 
    total : 0, 
    checkout : false ,
};

const saveToLocalStorage = (state) => { 
    localStorage.setItem("cartState" , JSON.stringify(state)) ; 
};


const cartSlice = createSlice({
    name : "cart" ,
    initialState , 
    reducers : {
        addItem : (state , action) => {
        if (!state.selectedItems.find((item) => item.id ===action.payload.id)) { 
                state.selectedItems.push({...action.payload , quantity : 1}) ; 
                state.total = sumPrice(state.selectedItems) ;
                state.itemsCounter = sumQuantity(state.selectedItems) ; 
                state.checkout = false ;
                saveToLocalStorage(state) ;   
            }
        }, 

        removeItem : (state , action) => {
            const newSelectedItems = state.selectedItems.filter((item) => item.id !== action.payload.id) ;
            state.selectedItems = newSelectedItems ; 
            state.total = sumPrice(state.selectedItems) ; 
            state.itemsCounter = sumQuantity(state.selectedItems);
            saveToLocalStorage(state) ; 
        },
        increase : (state , action) => { 
            const increaseIndex = state.selectedItems.findIndex((item)=> item.id === action.payload.id); 
            state.selectedItems[increaseIndex].quantity ++ ; 
            state.total = sumPrice(state.selectedItems); 
            state.itemsCounter = sumQuantity(state.selectedItems);
            saveToLocalStorage(state);      
        },
        
        decrease : (state , action) => { 
            const decreaseIndex = state.selectedItems.findIndex((item)=> item.id === action.payload.id); 
            state.selectedItems[decreaseIndex].quantity -- ; 
            state.total = sumPrice(state.selectedItems); 
            state.itemsCounter = sumQuantity(state.selectedItems);
            saveToLocalStorage(state);     
        },
        checkout : (state) => { 
            state.selectedItems = []; 
            state.checkout = true ;
            state.total = 0 ;
            state.itemsCounter = 0 ;
            saveToLocalStorage(state); 
        },
    },
});

export default cartSlice.reducer ; 
export const {addItem , removeItem , decrease , increase , checkout} = cartSlice.actions; 

