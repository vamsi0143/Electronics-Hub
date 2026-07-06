import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
    const [wishlist, setWishlist] = useState(() => {
        return JSON.parse(localStorage.getItem("wishlist")) || [];
    });

    useEffect(() => {
        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );
    }, [wishlist]);

    const addWishlist = (product) => {
        setWishlist((prevWishlist) => {
            const exists = prevWishlist.find(
                (item) => item.id === product.id
            );

            if (exists) return prevWishlist;

            return [...prevWishlist, product];
        });
    };

    const removeWishlist = (id) => {
        setWishlist((prevWishlist) =>
            prevWishlist.filter((item) => item.id !== id)
        );
    };

    const clearWishlist = () => {
        setWishlist([]);
    };

    return (
        <WishlistContext.Provider
            value={{
                wishlist,
                addWishlist,
                removeWishlist,
                clearWishlist,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => useContext(WishlistContext);