import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";   // ✅ ADD THIS
import ArticleCard from "../components/ArticleCard";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";
import { fetchNews } from "../services/NewsApi.js";

function Category() {
  const { name } = useParams();   // ✅ ADD THIS

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadNews = async () => {
      const data = await fetchNews(name); // ✅ pass category if API supports it
      setArticles(data.slice(0, 10));
      setLoading(false);
    };

    loadNews();
  }, [name]);  // ✅ add name dependency

  if (loading) return <Loader />;

  const filteredArticles = articles.filter((article) =>
    article.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2 className="page-title">
        {name?.charAt(0).toUpperCase() + name?.slice(1)} News
      </h2>

      <SearchBar value={search} setValue={setSearch} />

      {filteredArticles.length === 0 ? (
        <p>No articles found</p>
      ) : (
        filteredArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))
      )}
    </div>
  );
}

export default Category;