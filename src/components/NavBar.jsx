import { Link } from "react-router-dom";
export default function NavBar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "1rem",
        backgroundColor: "#f0f0f0",
      }}
    >
      <ul
        style={{
          listStyleType: "none",
          display: "flex",
          margin: 0,
          padding: 0,
        }}
      >
        <li>
          <Link to="/" style={{ margin: "0 1rem" }}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/desserts" style={{ margin: "0 1rem" }}>
            Postres
          </Link>
        </li>
        <li>
          <Link to="/seafood" style={{ margin: "0 1rem" }}>
            Marisco
          </Link>
        </li>
        <li>
          <Link to="/lamb" style={{ margin: "0 1rem" }}>
            Cordero
          </Link>
        </li>
      </ul>
      <Link to="/aboutus" style={{ margin: "0 1rem" }}>
        About Us
      </Link>
    </nav>
  );
}

