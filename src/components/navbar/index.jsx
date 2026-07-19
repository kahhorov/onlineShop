import React from "react";

function Navbar() {
  return (
    <ul style={{ listStyleType: "none", display: "flex", gap: "20px", borderBottom: "1px solid #ccc", padding: "10px 0" }}>
      <li>Home</li>
      <li>About</li>
      <li>Contact</li>
      <li>Blog</li>
    </ul>
  );
}

export default Navbar;
