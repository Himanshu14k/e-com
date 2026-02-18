import { emptySplitApi } from './index';
import { Method } from '../../network/apiMethod';
import { header1 } from './index';

export const productsApi = emptySplitApi.injectEndpoints({
    overrideExisting: true,
    endpoints: builder => ({
        getProductsList: builder.query({
            query: ({ limit, skip, sortBy, order }) => ({
                url: `/products`,
                method: 'GET',
                headers: header1,
                params: { limit, skip, sortBy, order },
            }),
        }),
        getCategoriesList: Method.GET(builder, '/products/categories', header1),
        getSelectedProduct: builder.query({
            query: ({ category, sortBy, order }) => ({
                url: `/products/category/${category}`,
                method: 'GET',
                headers: header1,
                params: { sortBy, order },
            }),
        }),
        getSearchProducts: builder.query({
            query: ({ q, sortBy, order }) => ({
                url: `/products/search`,
                method: 'GET',
                params: { q, sortBy, order },
                headers: header1,
            }),
        }),
    }),
});

export const {
    useLazyGetProductsListQuery,
    useGetCategoriesListQuery,
    useLazyGetSelectedProductQuery,
    useLazyGetSearchProductsQuery,
} = productsApi;
