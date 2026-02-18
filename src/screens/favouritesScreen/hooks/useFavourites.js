import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { showMessage } from 'react-native-flash-message';

export const useFavourites = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const favouritesList = useSelector(state => state?.productsReducer?.favouritesList || []);

    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('title-asc');
    const [isAutoScrolling, setIsAutoScrolling] = useState(false);
    const scrollInterval = useRef(null);
    const flatListRef = useRef(null);

    const sortOptions = [
        { label: 'Title (A-Z)', value: 'title-asc' },
        { label: 'Title (Z-A)', value: 'title-desc' },
        { label: 'Price (Low-High)', value: 'price-asc' },
        { label: 'Price (High-Low)', value: 'price-desc' },
        { label: 'Rating (High-Low)', value: 'rating-desc' },
    ];

    const filteredFavourites = useMemo(() => {
        let result = [...favouritesList];

        // Search
        if (search) {
            result = result.filter(item =>
                item.title.toLowerCase().includes(search.toLowerCase()) ||
                item.brand?.toLowerCase().includes(search.toLowerCase())
            );
        }

        // Sort
        const [field, order] = sortBy.split('-');
        result.sort((a, b) => {
            let valA = a[field];
            let valB = b[field];

            if (field === 'title') {
                valA = valA.toLowerCase();
                valB = valB.toLowerCase();
            }

            if (order === 'asc') {
                return valA > valB ? 1 : -1;
            } else {
                return valA < valB ? 1 : -1;
            }
        });

        return result;
    }, [favouritesList, search, sortBy]);

    const removeFromFavourites = useCallback((product) => {
        dispatch({
            type: 'TOGGLE_FAVOURITE',
            payload: product
        });
        showMessage({
            message: "Removed from Favourites",
            type: "info",
        });
    }, [dispatch]);

    const addToCart = useCallback((product) => {
        const minQty = product.minimumOrderQuantity || 1;
        dispatch({
            type: 'ADD_TO_CART',
            payload: { ...product, quantity: minQty }
        });
        showMessage({
            message: "Added to Cart",
            type: "success",
        });
    }, [dispatch]);

    // Auto-scroll logic every 10 products
    useEffect(() => {
        if (isAutoScrolling && filteredFavourites.length > 0) {
            let currentIndex = 0;
            scrollInterval.current = setInterval(() => {
                currentIndex = (currentIndex + 10) % filteredFavourites.length;
                flatListRef.current?.scrollToIndex({
                    index: currentIndex,
                    animated: true,
                });
            }, 5000); // Scroll every 5 seconds
        } else {
            if (scrollInterval.current) clearInterval(scrollInterval.current);
        }

        return () => {
            if (scrollInterval.current) clearInterval(scrollInterval.current);
        };
    }, [isAutoScrolling, filteredFavourites.length]);

    const toggleAutoScroll = () => setIsAutoScrolling(prev => !prev);

    const goBack = () => navigation.goBack();
    const goToProductDetails = (product) => navigation.navigate('ProductDetails', { product });

    return {
        favouritesList: filteredFavourites,
        search,
        setSearch,
        sortBy,
        handleSortChange: (val) => setSortBy(val.value),
        sortOptions,
        isAutoScrolling,
        toggleAutoScroll,
        flatListRef,
        removeFromFavourites,
        addToCart,
        goBack,
        goToProductDetails,
    };
};
