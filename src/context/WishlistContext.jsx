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
        const exists = wishlist.find(
            (item) => item.id === product.id
        );

        if (!exists) {
            setWishlist([...wishlist, product]);
        }
    };

    const removeWishlist = (id) => {
        setWishlist(
            wishlist.filter((item) => item.id !== id)
        );
    };

    return (
        <WishlistContext.Provider
            value={{
                wishlist,
                addWishlist,
                removeWishlist,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () =>
    useContext(WishlistContext);