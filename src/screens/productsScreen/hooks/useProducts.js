import { useState, useMemo, useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import debounce from 'lodash/debounce';
import {
    useLazyGetProductsListQuery,
    useGetCategoriesListQuery,
    useLazyGetSelectedProductQuery,
    useLazyGetSearchProductsQuery,
} from '../../../redux/services/products';
import { managerApiCall } from '../../../network/apiCall';

export const useProducts = () => {
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('title');
    const [order, setOrder] = useState('asc');
    const [limit] = useState(10);
    const [offset, setOffset] = useState(0);

    const [fetchProducts] = useLazyGetProductsListQuery();
    const { data: categoryData } = useGetCategoriesListQuery();
    const [fetchSelectedProduct] = useLazyGetSelectedProductQuery();
    const [fetchSearchProducts] = useLazyGetSearchProductsQuery();

    const dispatch = useDispatch();
    const { productsList, loading, total, searchedList, selectedProductList } = useSelector(
        state => state?.productsReducer
    );

    const categoryList = categoryData || [];

    const categories = useMemo(() => [
        { label: 'all', value: 'all' },
        ...(categoryList?.map(item => ({ label: item?.name, value: item?.slug })) || []),
    ], [categoryList]);

    const sortOptions = [
        { label: 'Title (A-Z)', value: 'title-asc' },
        { label: 'Title (Z-A)', value: 'title-desc' },
        { label: 'Price (Low-High)', value: 'price-asc' },
        { label: 'Price (High-Low)', value: 'price-desc' },
        { label: 'Rating (High-Low)', value: 'rating-desc' },
    ];

    const groupByCategory = useCallback(products => {
        if (!products) return [];
        const grouped = products.reduce((acc, product) => {
            const category = product.category;
            if (!acc[category]) acc[category] = [];
            acc[category].push(product);
            return acc;
        }, {});

        return Object.keys(grouped).map(category => ({
            title: category,
            data: grouped[category],
        }));
    }, []);

    const groupByProducts = useCallback(data => {
        if (!data || !Array.isArray(data.products) || data.products.length === 0) return [];
        const grouped = data.products.reduce((acc, product) => {
            const category = product.category;
            if (!acc[category]) acc[category] = [];
            acc[category].push(product);
            return acc;
        }, {});

        return Object.keys(grouped).map(category => ({
            title: category,
            data: grouped[category],
        }));
    }, []);

    const sections = useMemo(() => groupByCategory(productsList), [groupByCategory, productsList]);
    const searchedSection = useMemo(() => groupByProducts(searchedList), [groupByProducts, searchedList]);

    const fetchMoreData = useCallback(() => {
        if (!loading && offset < total) {
            const newOffset = offset + limit;
            setOffset(newOffset);

            const onSuccess = (data) => {
                console.log(data, "sdfgjhskjgfddg");
                
                dispatch({
                    type: 'API_GET_PRODUCTS_SUCCESS',
                    data: data,
                });
            };

            managerApiCall(fetchProducts, { limit, skip: newOffset, sortBy, order }, onSuccess);
        }
    }, [loading, offset, limit, dispatch, total, fetchProducts, sortBy, order]);

    const refreshData = useCallback(() => {
        const onSuccess = (data) => {
            console.log('refreshData Success Data:', data);
            dispatch({
                type: 'API_GET_PRODUCTS_SUCCESS',
                data: data,
                isRefresh: true,
            });
            setOffset(0);
        };
        console.log('refreshData calling managerApiCall');
        managerApiCall(fetchProducts, { limit, skip: 0, sortBy, order }, onSuccess);
    }, [dispatch, limit, fetchProducts, sortBy, order]);

    useEffect(() => {
        if (productsList.length === 0) {
            refreshData();
        }
    }, [refreshData, productsList.length]);

    const debouncedDispatch = useMemo(() => debounce((txt, sBy, ord) => {
        const onSuccess = (data) => {
            dispatch({
                type: 'API_GET_CATEGORY_SEARCH_SUCCESS',
                data: data,
            });
        };
        managerApiCall(fetchSearchProducts, { q: txt, sortBy: sBy, order: ord }, onSuccess);
    }, 300), [dispatch, fetchSearchProducts]);

    const handleSearchChange = useCallback((txt) => {
        setSearch(txt);
        setSelectedCategory('all');
        if (txt) {
            debouncedDispatch(txt, sortBy, order);
        }
    }, [debouncedDispatch, sortBy, order]);

    const handleCategoryChange = useCallback((val) => {
        setSelectedCategory(val?.value);

        const onSuccess = (data) => {
            dispatch({
                type: 'API_GET_SELECTED_PRODUCT_SUCCESS',
                data: data,
            });
        };

        if (val?.value !== 'all') {
            managerApiCall(fetchSelectedProduct, { category: val?.value, sortBy, order }, onSuccess);
        } else {
            refreshData();
        }
    }, [fetchSelectedProduct, dispatch, sortBy, order, refreshData]);

    const handleSortChange = useCallback((val) => {
        const [newSortBy, newOrder] = val.value.split('-');
        setSortBy(newSortBy);
        setOrder(newOrder);

        // Refetch data with new sort
        if (selectedCategory !== 'all') {
            const onSuccess = (data) => {
                dispatch({
                    type: 'API_GET_SELECTED_PRODUCT_SUCCESS',
                    data: data,
                });
            };
            managerApiCall(fetchSelectedProduct, { category: selectedCategory, sortBy: newSortBy, order: newOrder }, onSuccess);
        } else if (search) {
            debouncedDispatch(search, newSortBy, newOrder);
        } else {
            const onSuccess = (data) => {
                dispatch({
                    type: 'API_GET_PRODUCTS_SUCCESS',
                    data: data,
                    isRefresh: true,
                });
                setOffset(0);
            };
            managerApiCall(fetchProducts, { limit, skip: 0, sortBy: newSortBy, order: newOrder }, onSuccess);
        }
    }, [selectedCategory, search, fetchSelectedProduct, dispatch, fetchProducts, limit, debouncedDispatch]);

    const cartList = useSelector(state => state?.productsReducer?.cartList || []);
    const favouritesList = useSelector(state => state?.productsReducer?.favouritesList || []);

    return {
        search,
        selectedCategory,
        categories,
        sortOptions,
        sortBy,
        order,
        sections,
        searchedSection,
        loading,
        selectedProductList,
        cartCount: cartList?.length || 0,
        favCount: favouritesList?.length || 0,
        handleSearchChange,
        handleCategoryChange,
        handleSortChange,
        fetchMoreData,
        refreshData,
    };
};
