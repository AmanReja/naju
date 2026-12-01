import {
  GET_ALL_PRODUCTS,
  GET_PRODUCT_DETAILS,
  CLEAR_PRODUCT_ERROR,
  CLEAR_CURRENT_PRODUCT,
} from "../types/productTypes";

const initialState = {
  products: [],
  product: null,
  loading: false,
  error: null,
};

export default function productReducer(state = initialState, action) {
  switch (action.type) {
    // --- PENDING ---
    case `${GET_ALL_PRODUCTS}_PENDING`:
    case `${GET_PRODUCT_DETAILS}_PENDING`:
      return {
        ...state,
        loading: true,
        error: null,
      };

    // --- FULFILLED ---
    case `${GET_ALL_PRODUCTS}_FULFILLED`:
      return {
        ...state,
        loading: false,
        products: action.payload,
        error: null,
      };

    case `${GET_PRODUCT_DETAILS}_FULFILLED`:
      return {
        ...state,
        loading: false,
        product: action.payload,
        error: null,
      };

    // --- REJECTED ---
    case `${GET_ALL_PRODUCTS}_REJECTED`:
    case `${GET_PRODUCT_DETAILS}_REJECTED`:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    // --- CLEANUP ---
    case CLEAR_PRODUCT_ERROR:
      return {
        ...state,
        error: null,
      };

    case CLEAR_CURRENT_PRODUCT:
      return {
        ...state,
        product: null,
      };

    default:
      return state;
  }
}