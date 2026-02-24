const API_KEY = "14b28182f2504eda98407c12d5b8b182";

export const fetchNews = async (category = "") => {
  let url = `https://newsapi.org/v2/top-headlines?country=us&language=en&apiKey=${API_KEY}`;

  if (category) {
    url += `&category=${category}`;
  }

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Failed to fetch news");
  }

  const data = await res.json();
  return data.articles;
};