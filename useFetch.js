// useFetch.js
import { useState, useEffect } from "react";

const useFetch = (url) => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const getJoke = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(url);
      const result = await res.json();
      setData(result);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getJoke();
  }, [url]);

  return { data, loading, error, getJoke };
};

export default useFetch;
