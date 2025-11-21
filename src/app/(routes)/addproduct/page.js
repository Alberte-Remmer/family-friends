"use client"
import { useActionState } from "react"; //Hvis der er use foran, så skal det være use client og højst sandsynligt i sit eget komponent
import { submitProduct } from "@/app/action/action.js";

const addProduct = () => {
    const [state, postProduct]= useActionState(submitProduct, {error:{}}); //initial state - default værdien (error-objektet - som er tomt)
    console.log(state);
    return ( 
        <div className="flex justify-center items-align h-lvh">

   
  
     
            
    <form action={postProduct} >
        {/* Viser fejlmeddelelse */}
        {state.error?.productName && (<p className="text-red-500">{state.error.productName}</p>)}
{state.success && (<p className="text-green-500 mb-4">Produktet er tilføjet succesfuldt!</p>
)}
        {/* Defaultværdi = Den sletter ikke det man har skrevet, den beholder det - så det ikke bliver så irriterende for brugeren og man skal starte forfra hver gang. */ }
        <input type="text" name="productname" placeholder="Product Name" defaultValue={state.productName} className="border p-4"/> 
            {state.error?.productPrice && (<p className="text-red-500">{state.error.productPrice}</p>)}
        <input name="productprice" placeholder="Product Price" defaultValue={state.productPrice} className="border p-4"/>
        <button type="submit" className="border p-4">Tilføj produkt</button>

       
    </form>
    </div>
    );
}
 
export default addProduct;