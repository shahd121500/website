
import "./Reviews.css";
export default function Review({ stars, img, description, name, job }) {
  return (
    <div className="rating">
      <span className="stars">{stars}</span>
      <p className="description">{description}</p>
     <div className="person">
        {img}
        <div>
          <h3 className="name">{name}</h3>
          <p className="job">{job}</p>
        </div>
     </div>
    </div>
  );
}
