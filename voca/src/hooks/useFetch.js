import { useEffect, useState } from "react";

export default function useFetch(url) {
  const [data, setData] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Request failed: ${res.status}`);
        }
        return res.json();
      })
      .then((result) => {
        setData(Array.isArray(result) ? result : []);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error("Unable to load data:", error);
          setData([]);
        }
      });

    return () => controller.abort();
  }, [url]);

  return data;
}
