import  "./Courses.css";
export default function Course({img, title, description , id ,price ,salePrice}) {
  return (
    <div className="course">
        <div className="course-icon"></div>
        <h3 className="course-title">{title}</h3>
        <p className="course-description">{description}</p>

        <div className="course-pricing">
            <span className="course-price">{price}</span>
            <span className="course-sale-price">{salePrice}</span>
            <button className="course-button">learn more</button>

        </div>
    </div>
  );
}
