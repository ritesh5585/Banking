import { useEffect, useState } from "react";
import { axiosInstance } from "../service/api";

export const useApp = () => {
  const [data, setData] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async (params?: object) => {
    try {
      const res = await axiosInstance.get("/products", { params });
      setData(res.data);
    } catch (error) {
      console.error(error);
      setError("fetch to fail data ");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return { data, error, fetchProducts };
};
