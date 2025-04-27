import { useState, useEffect } from "react";
import axios from "axios";
import conf from "../../config";
import fetchData from "../useFetch";
import useFetch from "../useFetch";

function useAllBranch() {
  const [fetchData] = useFetch();
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const response = await axios.get(`${conf.apiBaseUrl}/branches`);
        setBranches(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBranches();
  }, []);

  return { branches, loading, error };
}

export default useAllBranch;
