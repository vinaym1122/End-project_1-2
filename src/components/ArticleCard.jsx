function ArticleCard({ article }) {
  if (!article) return null;

  return (
    <div className="card" style={{ marginBottom: "20px" }}>
      {article.urlToImage && (
        <img
          src={article.urlToImage}
          alt={article.title}
          style={{ width: "100%", maxHeight: "200px", objectFit: "cover" }}
        />
      )}

      <h3>{article.title}</h3>

      <p>{article.description}</p>

      <a href={article.url} target="_blank" rel="noopener noreferrer">
        Read More
      </a>
    </div>
  );
}

export default ArticleCard;