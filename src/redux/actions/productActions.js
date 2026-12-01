import api from "../../api/axiosInstance";
import {
  GET_ALL_PRODUCTS,
  GET_PRODUCT_DETAILS,
  CLEAR_PRODUCT_ERROR,
  CLEAR_CURRENT_PRODUCT,
} from "../types/productTypes";

// ==========================================
// 1. GET ALL PRODUCTS (GET /products)
// ==========================================
export const getAllProducts = () => async (dispatch) => {
  dispatch({ type: `${GET_ALL_PRODUCTS}_PENDING` });

  try {
    const response = await api.get("/user/products");
    const data = response?.data ?? response;
    console.log(data);
    

    dispatch({
      type: `${GET_ALL_PRODUCTS}_FULFILLED`,
      payload: data.products || [],
    });

    return { success: true, products: data.products };
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch products.";

    dispatch({
      type: `${GET_ALL_PRODUCTS}_REJECTED`,
      payload: message,
    });

    return { success: false, error: message };
  }
};

// ==========================================
// 2. GET SINGLE PRODUCT (GET /products/:id)
// ==========================================
export const getProductDetails = (id) => async (dispatch) => {
  dispatch({ type: `${GET_PRODUCT_DETAILS}_PENDING` });

  try {
    const response = await api.get(`/products/${id}`);
    const data = response?.data ?? response;

    dispatch({
      type: `${GET_PRODUCT_DETAILS}_FULFILLED`,
      payload: data.product || null,
    });

    return { success: true, product: data.product };
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to load product details.";

    dispatch({
      type: `${GET_PRODUCT_DETAILS}_REJECTED`,
      payload: message,
    });

    return { success: false, error: message };
  }
};

// ==========================================
// 3. CLEANUP ACTIONS
// ==========================================
export const clearProductError = () => ({
  type: CLEAR_PRODUCT_ERROR,
});

// Clears the selected product when unmounting details page
export const clearCurrentProduct = () => ({
  type: CLEAR_CURRENT_PRODUCT,
});