import {Suspense} from "react";
import PetList from "@/components/ui/cards/PetList";
import CategoryList from "@/components/CategoryList.jsx";
import NavigationBar from "@/components/layout/NavigationBar";



export default function Home({searchParams}) {

  
  return (
    <>
      
        <section className="flex gap-3 mb-8 overflow-x-auto">
          <CategoryList />
        </section>
        
      <Suspense>  
        <section className="grid grid-cols-2 gap-8 ">
          <ProductListContainer searchParams={searchParams}
          
          />
        </section>
</Suspense>

<NavigationBar />
    </>
  );}


async function ProductListContainer({ searchParams }) {
  const { category } = await searchParams;
  return <PetList category={category} />;
}