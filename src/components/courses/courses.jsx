import Textheader from "./Textheader";
import "./Courses.css";
import  {coursesData}  from "../home/data";
import Course from "./Course";  
export default function Courses() {
  return (
    <section id="courses" className="courses">
      <div className="container-courses">
        <Textheader
        title="Make Offline Our Courses"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explore our wide range of courses designed to help you succeed."
        />
            <div className="course-container">
              { coursesData.map ((course) => {
                const { img, title, description , id ,price ,salePrice } = course;  
                return < Course key={id} img={img} title={title} description={description} price={price} salePrice={salePrice} />;

 })}
            </div>
    </div>
    </section>
  );
}