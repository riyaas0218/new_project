const NewsItem = ({ title, description, src, url }) => {
  return (
    <div className="card bg-dark text-light mb-3 d-inline-block my-3 mx-3" style={{ maxWidth: "345px" }}>
      <img src={src} style={{height:"200px", width:"360px"}}className="card-img-top" alt="News" />

      <div className="card-body">
        <h5 className="card-title">{title.slice(0,50)}</h5>

        <p className="card-text">
          {description?description.slice(0,90):"Its is imformation about custome descriptipn dont worry about it"}
        </p>

        <a
          href={url}
          className="btn btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read More
        </a>
      </div>
    </div>
  );
};

export default NewsItem;