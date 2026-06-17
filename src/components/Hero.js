import React from "react";
import { Link } from "react-router-dom";

function Hero() {
    return (
        <section className="hero" aria-labelledby="hero-title">
            <div className="container hero-content">
                <div>
                    <p className="eyebrow">Chicago</p>
                    <h1 id="hero-title">Little Lemon</h1>
                    <p className="hero-text">
                        Enjoy fresh Mediterranean food made with traditional recipes and a
                        modern touch. Reserve your table online quickly and easily.
                    </p>

                    <Link className="primary-button" to="/booking">
                        Reserve a Table
                    </Link>
                </div>

                <div className="hero-card" aria-label="Featured restaurant image">
                    <span aria-hidden="true">🍽️</span>
                    <p>Fresh food, warm service and simple reservations.</p>
                </div>
            </div>
        </section>
    );
}

export default Hero;