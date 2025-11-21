"use server";

export const submitProduct = async (prevState, formData) => {
    const error = {
    };
    const productName = formData.get("productname");
    const productPrice = formData.get("productprice")
// Hvis productName er tomt (altså ikke udfyldt) eller hvis længden af productName er mindre end 5 tegn, så er betingelsen sand.
    if (!productName) { // Simpel validering: produktnavn skal være mindst 3 tegn langt
        // error.productName betyder, at der er en fejl relateret til feltet "productName" i din form.
        error.productName = "Feltet skal udfyldes"; // Valideringsfejl - vi skriver den error kode som vi har gjort klar inde på siden
    } else if (productName.length < 5) {    // Man skriver else if for at sikre, at det kun er én af fejlene der bliver vist ad gangen
        error.productName = "Produktnavnet skal være mindst 5 tegn langt";
    }

if (!productPrice){
    error.productPrice = "Produktprisen skal udfyldes";
}else if (isNaN(Number(productPrice))){
    error.productPrice = "Indtast en gyldig pris";
}

    // Den når kun hertil, hvis der er fejl i valideringen
    if(Object.keys(error).length > 0) {
return { error, productName, productPrice };
    }

    // Den kan kun nå herned, hvis der ikke er nogen fejl
return{success:true};
    
}