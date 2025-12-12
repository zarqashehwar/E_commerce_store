export const fetcher = async (url: string) => {
  const res = await fetch(url, {
    headers: {
      "ngrok-skip-browser-warning": "69420", // bypass Ngrok warning
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Fetch error ${res.status}: ${text}`);
  }

  return res.json();
};

