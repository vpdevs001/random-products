const API_URL = "https://api.freeapi.app/api/v1/public/randomproducts";

export const fetchProducts = async (page = 1) => {
  try {
    const res = await fetch(`${API_URL}?page=${page}`);
    const json = await res.json();

    return {
      products: json?.data?.data || [],
      totalPages: json?.data?.totalPages || 1,
      currentPage: json?.data?.page || 1,
    };
  } catch (err) {
    console.error(err);
    return { products: [], totalPages: 1, currentPage: 1 };
  }
};
