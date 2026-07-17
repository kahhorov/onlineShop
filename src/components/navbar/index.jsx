import React from "react";

function Navbar() {
  return (
    <ul
      style={{
        listStyle: "none",
        display: "flex",
        gap: "10px",
        border: "1px solid gray",
        borderRadius: "5px",
      }}
    >
      <li>Home</li>
      <li>About</li>
      <li>Contact</li>
    </ul>
  );
}

export default Navbar;
