import { Link, useLocation } from "react-router-dom";
import "../components/styles.css";

function Home() {
  const location = useLocation();

  return (
    <>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        <h1>This is Home Page</h1>

        {/* Show message received from Master */}
        <h2 style={{ color: "green" }}>
          Message from Master: {location.state?.course}
        </h2>
      </div>
    </>
  );
}

export default Home;