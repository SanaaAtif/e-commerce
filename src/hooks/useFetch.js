import { useEffect, useState } from "react";

// Fetches JSON from `url`. `loading` is derived (no synchronous setState in the effect),
// and results of an outdated request are ignored when the url changes.
export default function useFetch(url) {
  const [state, setState] = useState({ url: null, data: null, error: null });

  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) => !cancelled && setState({ url, data, error: null }))
      .catch((err) => !cancelled && setState({ url, data: null, error: err.message }));
    return () => {
      cancelled = true;
    };
  }, [url]);

  const loading = Boolean(url) && state.url !== url;
  return {
    data: loading ? null : state.data,
    error: loading ? null : state.error,
    loading,
  };
}
