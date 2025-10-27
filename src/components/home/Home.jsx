import Reviews from "../Reviews/Reviews";
import Courses from "../courses/courses";
import home from "./Home.css";
import {data} from "./data";
import { Link } from "react-router-dom";  
export default function Home() {
  return (
    <section id="home" className="home">
      
      <div className="container">
      <div className="home-info">
       <span>join us</span>
       <h2>Stay updated with our latest news and offers.</h2>
       <p>Subscribe to our newsletter for the latest updates.</p>
       <a href="#" className="btn btn-subscribe">Subscribe Now</a>
      <Link to="/learn" className="btn btn-learn">
        <a>Learn More</a>
      </Link>
      </div>
      <div className="card-container">
   {data.map(item => (
     <div key={item.id} className="card">
       <div className="card-icon">{item.img}</div>
       <h3 className="card-title">{item.title}</h3>
       <p className="card-description">{item.description}</p>
     </div>
   ))}
      </div>
      </div>
      <Courses />
          <Reviews />
    </section>
    
  );
}
