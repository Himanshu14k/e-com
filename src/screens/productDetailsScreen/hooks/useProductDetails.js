import { useState, useCallback, useMemo } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { showMessage } from 'react-native-flash-message';

export const useProductDetails = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { product } = route.params || {};
    const dispatch = useDispatch();

    const cartList = useSelector(state => state?.productsReducer?.cartList || []);
    const favouritesList = useSelector(state => state?.productsReducer?.favouritesList || []);

    const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

    const toggleDescription = useCallback(() => {
        setIsDescriptionExpanded(prev => !prev);
    }, []);

    const addToCart = useCallback(() => {
        if (!product) return;

        // Check stock availability
        if (product.availabilityStatus === 'Out of Stock' || product.stock === 0) {
            showMessage({
                message: "Out of Stock",
                description: "This item is currently unavailable.",
                type: "danger",
            });
            return;
        }

        // Check minimum order quantity
        const minQty = product.minimumOrderQuantity || 1;

        dispatch({
            type: 'ADD_TO_CART',
            payload: { ...product, quantity: minQty }
        });

        showMessage({
            message: "Added to Cart",
            description: `${product.title} has been added to your cart.`,
            type: "success",
        });
    }, [product, dispatch]);

    const toggleFavourite = useCallback(() => {
        if (!product) return;

        dispatch({
            type: 'TOGGLE_FAVOURITE',
            payload: product
        });

        showMessage({
            message: "Updated Favourites",
            type: "info",
        });
    }, [product, dispatch]);

    const itemInCart = useMemo(() => cartList.find(p => p.id === product?.id), [cartList, product]);
    const isFavourite = useMemo(() => favouritesList.some(p => p.id === product?.id), [favouritesList, product]);

    const updateQuantity = useCallback((change) => {
        if (!itemInCart) return;

        const newQty = itemInCart.quantity + change;

        // Stock check on increment
        if (change > 0 && newQty > itemInCart.stock) {
            showMessage({
                message: "Limit Reached",
                description: "Cannot add more than available stock.",
                type: "warning",
            });
            return;
        }

        // Min quantity check on decrement
        const minQty = itemInCart.minimumOrderQuantity || 1;
        if (change < 0 && newQty < minQty) {
            // Remove from cart if decrementing below minQty
            dispatch({
                type: 'REMOVE_FROM_CART',
                payload: { id: itemInCart.id }
            });
            showMessage({
                message: "Removed from Cart",
                type: "info",
            });
            return;
        }

        dispatch({
            type: 'UPDATE_CART_QUANTITY',
            payload: { id: itemInCart.id, change }
        });
    }, [itemInCart, dispatch]);

    const goBack = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    const goToCart = useCallback(() => {
        navigation.navigate('Cart');
    }, [navigation]);

    const goToFavourites = useCallback(() => {
        navigation.navigate('Favourites');
    }, [navigation]);

    return {
        product,
        isDescriptionExpanded,
        cartCount: cartList.length,
        itemInCart,
        isFavourite,
        favCount: favouritesList.length,
        toggleDescription,
        addToCart,
        updateQuantity,
        toggleFavourite,
        goBack,
        goToCart,
        goToFavourites,
    };
};
