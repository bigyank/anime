import React from 'react';

// Footer component with a copyright notice
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>Anime Explorer &copy; {new Date().getFullYear()} | Powered by Jikan API</p>
      </div>
    </footer>
  );
}

export default Footer; 