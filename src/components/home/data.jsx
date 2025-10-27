import { CiMap } from "react-icons/ci";
import { FaCreditCard } from "react-icons/fa6";
import { FaImages } from "react-icons/fa";
import { FaDatabase, FaRobot, FaPaintRoller } from "react-icons/fa";
import img from "../Reviews/download.webp";
import person from"../Reviews/OIP (1).jpg";
import oip from"../Reviews/OIP.jpg";
  export const data = [
  {
    id: 1,
    img: <CiMap />,
    title: "Card One",
    description: "This is the description for the first card is some more information."
  },
  {
    id: 2,
    img: <FaImages />,
    title: "Card Two",
    description: "Here is some more information on the second card."
  },
  {
    id: 3,
    img: <FaCreditCard />,
    title: "Card Three",
    description: "Details about the third card are written here is some more information."
  }
]; 

export const coursesData = [
  {
    id: 1,
    img: <FaDatabase />,
    title: "SQL & Databases",
    price: "$49.99",
    salePrice: "$19.99",
    description: "Master the fundamentals of SQL and learn how to manage and query relational databases effectively."
  },
  {
    id: 2,
    img: <FaRobot />,
    title: "AI Fundamentals",
    price: "$59.99",
    salePrice: "$29.99",
    description: "Dive into the basics of Artificial Intelligence, covering machine learning, neural networks, and real-world applications."
  },
  {
    id: 3,
    img: <FaPaintRoller />,
    title: "UI/UX Design",
    price: "$39.99",
    salePrice: "$14.99",
    description: "Design beautiful and user-friendly interfaces using Figma and key UX principles for modern web and mobile apps."
  }
];
export const ratingData = [
  {
    id: 1,
    stars: "★ ★ ★ ★ ★",
    img: <img src={img} alt="Gamal Mahmoud" />,
    description:
      " the explanations were clear, and the hands-on projects helped me build real-world skills. Highly recommend it to anyone looking to learn!",
    name: "Gamal Mahmoud",
    job: "Software Engineer",
  },
  {
    id: 2,
    stars: "★ ★ ★ ★ ☆",
    img: <img src={person} alt="Sara Ali" />,
    description:
      "Great course with a lot of valuable content. The projects were practical and useful. I just wish there were more advanced topics covered.",
    name: "Sara Ali",
    job: "Frontend Developer",
  },
  {
    id: 3,
    stars: "★ ★ ★ ★ ★",
    img: <img src={oip} alt="Mohamed Tarek" />,
    description:
      "Amazing experience! I loved how everything was explained in detail. The community support was also fantastic.",
    name: "Mohamed Tarek",
    job: "Full Stack Developer",
  },
];
