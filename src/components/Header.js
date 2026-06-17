import React from "react";
import Nav from "./Nav";

function Header() {
    return (
        <header className="site-header">
            <div className="container header-content">
                <a href="/" className="logo" aria-label="Little Lemon homepage">
          <span className="logo-icon" aria-hidden="true">
            🍋
          </span>
                    <span>Little Lemon</span>
                </a>

                <Nav />
            </div>
        </header>
    );
}

export default Header;