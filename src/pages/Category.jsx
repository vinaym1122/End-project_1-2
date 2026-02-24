import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ArticleCard from "../components/ArticleCard";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";
import { fetchNews } from "../services/NewsApi.js";

function Category() {
  const { name } = useParams();

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadNews = async () => {
      setLoading(true);
      try {
        const data = await fetchNews(name);
        setArticles(data.slice(0, 10));
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    loadNews();
  }, [name]);

  const filteredArticles = articles.filter((article) =>
    article.title?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader />;

  return (
    <div style={{ padding: "20px" }}>
      <h2 className="page-title">
        {name?.charAt(0).toUpperCase() + name?.slice(1)} News
      </h2>

      <SearchBar onSearch={setSearch} />

      {filteredArticles.length === 0 ? (
        <p>No articles found</p>
      ) : (
        filteredArticles.map((article) => (
          <ArticleCard key={article.url} article={article} />
        ))
      )}
    </div>
  );
}

export default Category;