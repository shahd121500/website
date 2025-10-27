import Textheader from "../courses/Textheader";
import { ratingData } from "../home/data";
import Review from "./Review";
import "./Reviews.css";
export default function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <div className="container-reviews">
        <Textheader
          title={"Student Reviews"}
          description={"See what our students have to say about us Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explore our wide range of courses description."}
        />
      </div>
      <div className="ratings">
        { ratingData.map((rating) => {
            
          const { stars, img, description, name, job , id } = rating;
          return <Review key={id} stars={stars} img={img} description={description} name={name} job={job}  />;
        })}
      </div>
    </section>
  );
}
