import { Suspense } from "react";
import CategoryElement from "./CategoryElement.jsx";

const CategoryList = () => {
  return (
    <section className="flex gap-3 mb-8">
      <Suspense fallback={<div>Loading kategorier...</div>}>
        <FetchCategories />
      </Suspense>
    </section>
  );
};

const FetchCategories = async () => {
  "use server";
  const response = await fetch("https://dummyjson.com/products/category-list");
  const categories = await response.json();
  
  return categories.map((category, index) => (
    <CategoryElement category={category} key={index} />
  ));
};

export default CategoryList;