import {create} from "zustand";
import {persist} from "zustand/middleware";

const useStore = create(persist((set, get) => ({
    favorites: [],
    toggleFavorite: (product) => {
        const current = get().favorites;
        const exists = current.includes(product);
        set({favorites: exists ? current.filter((fav) => fav !== product) // remove if exists
            : [...current, product]}); // add if not exists
    }
}),
{
    name: "favorites-storage"
}
));

export default useStore;