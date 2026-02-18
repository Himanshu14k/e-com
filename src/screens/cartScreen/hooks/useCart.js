import { useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { showMessage } from 'react-native-flash-message';

export const useCart = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation();

    const cartList = useSelector(state => state?.productsReducer?.cartList || []);
    const favouritesList = useSelector(state => state?.productsReducer?.favouritesList || []);

    const updateQuantity = useCallback((id, change) => {
        const item = cartList.find(p => p.id === id);
        if (!item) return;

        const newQty = item.quantity + change;

        // Stock check on increment
        if (change > 0 && newQty > item.stock) {
            showMessage({
                message: "Limit Reached",
                description: "Cannot add more than available stock.",
                type: "warning",
            });
            return;
        }

        // Min quantity check on decrement
        const minQty = item.minimumOrderQuantity || 1;
        if (change < 0 && newQty < minQty) {
            showMessage({
                message: "Requirement info",
                description: `Minimum order for this item is ${minQty}.`,
                type: "info",
            });
            // Should we allow removal? User asked for remove button separately. 
            // So we just block going below minQty via selector.
            return;
        }

        dispatch({
            type: 'UPDATE_CART_QUANTITY',
            payload: { id, change }
        });
    }, [cartList, dispatch]);

    const removeFromCart = useCallback((id) => {
        dispatch({
            type: 'REMOVE_FROM_CART',
            payload: { id }
        });
    }, [dispatch]);

    const moveToFavourites = useCallback((id) => {
        dispatch({
            type: 'MOVE_TO_FAVOURITES',
            payload: { id }
        });
        showMessage({
            message: "Moved to Favourites",
            type: "success",
        });
    }, [dispatch]);

    const priceSummary = useMemo(() => {
        const subtotal = cartList.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        const totalDiscount = cartList.reduce((acc, item) => {
            const discount = (item.price * (item.discountPercentage / 100)) * item.quantity;
            return acc + discount;
        }, 0);
        const total = subtotal - totalDiscount;

        return {
            subtotal: subtotal.toFixed(2),
            discount: totalDiscount.toFixed(2),
            total: total.toFixed(2),
        };
    }, [cartList]);

    const goBack = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    return {
        cartList,
        favouritesList,
        updateQuantity,
        removeFromCart,
        moveToFavourites,
        priceSummary,
        goBack,
    };
};
