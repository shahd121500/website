export default function Textheader({ title, description }) {
  return (
    <div className="section-header">
        <span className="text-primary">Our Courses</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
