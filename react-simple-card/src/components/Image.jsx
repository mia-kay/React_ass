function Image({ url, alt = 'Card visual' }) {
  return (
    <div className="card-image-wrapper">
      <img className="card-image" src={url} alt={alt} />
    </div>
  );
}

export default Image;
