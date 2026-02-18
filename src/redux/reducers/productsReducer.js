import { ApiConstants } from '../../constants/apiConstants';
import { isProductUnique } from '../../helper/globalFunctions';
const initialState = {
  categoryList: [],
  productsList: [],
  offset: 0,
  selectedProductList: [],
  searchedList: [],
  loading: false,
  total: null,
  cartList: [],
  favouritesList: [],
};

function productsReducer(state = initialState, action) {
  switch (action.type) {
    case ApiConstants.API_GET_CATEGORIES_SUCCESS:
      return {
        ...state,
        categoryList: action?.data,
        loading: false,
      };
    case ApiConstants.API_GET_CATEGORIES_LOAD:
      return {
        ...state,
        loading: true,
      };
    case ApiConstants.API_GET_PRODUCTS_SUCCESS:
      console.log('Reducer Data:', action?.data);
      console.log('Current ProductsList Length:', state.productsList.length);
      const newProducts = (action?.data?.products || []).filter(newProduct =>
        isProductUnique(state.productsList, newProduct)
      );
      console.log('New Products to Add:', newProducts.length);
      return {
        ...state,
        loading: false,
        productsList: action.isRefresh ? action.data.products : [...state.productsList, ...newProducts],
        total: action?.data?.total,
      };

    case ApiConstants.API_GET_PRODUCTS_LOAD:
      return {
        ...state,
        loading: true,
      };
    case ApiConstants.API_GET_SELECTED_PRODUCT_LOAD:
      return {
        ...state,
        loading: true,
      };
    case ApiConstants.API_GET_SELECTED_PRODUCT_SUCCESS:
      return {
        ...state,
        loading: false,
        selectedProductList: action?.data,
      };
    case ApiConstants.API_GET_CATEGORY_SEARCH_SUCCESS:
      return {
        ...state,
        loading: false,
        searchedList: action?.data,
      };
    case ApiConstants.API_GET_CATEGORY_SEARCH_LOAD:
      return {
        ...state,
        loading: false,
      };
    case 'ADD_TO_CART':
      const currentCart = state.cartList || [];
      const existingProduct = currentCart.find(p => p.id === action.payload.id);
      if (existingProduct) {
        return {
          ...state,
          cartList: currentCart.map(p =>
            p.id === action.payload.id ? { ...p, quantity: p.quantity + action.payload.quantity } : p
          ),
        };
      }
      return {
        ...state,
        cartList: [...currentCart, action.payload],
      };
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cartList: (state.cartList || []).map(p =>
          p.id === action.payload.id
            ? { ...p, quantity: Math.max(1, p.quantity + action.payload.change) }
            : p
        ),
      };
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cartList: (state.cartList || []).filter(p => p.id !== action.payload.id),
      };
    case 'MOVE_TO_FAVOURITES':
      const moveCart = state.cartList || [];
      const moveFavs = state.favouritesList || [];
      const itemToMove = moveCart.find(p => p.id === action.payload.id);
      if (!itemToMove) return state;
      const alreadyInFav = moveFavs.some(p => p.id === action.payload.id);
      return {
        ...state,
        cartList: moveCart.filter(p => p.id !== action.payload.id),
        favouritesList: alreadyInFav ? moveFavs : [...moveFavs, itemToMove],
      };
    case 'TOGGLE_FAVOURITE':
      const toggleFavs = state.favouritesList || [];
      const isFav = toggleFavs.some(p => p.id === action.payload.id);
      return {
        ...state,
        favouritesList: isFav
          ? toggleFavs.filter(p => p.id !== action.payload.id)
          : [...toggleFavs, action.payload],
      };
    default:
      return state;
  }
}

export default productsReducer;
