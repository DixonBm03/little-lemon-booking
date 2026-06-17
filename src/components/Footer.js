import React from "react";

function Footer() {
    return (
        <footer className="site-footer" id="about">
            <div className="container footer-grid">
                <section>
                    <h2>Little Lemon</h2>
                    <p>
                        A family-owned Mediterranean restaurant focused on fresh food and
                        excellent service.
                    </p>
                </section>

                <section aria-labelledby="contact-title">
                    <h2 id="contact-title">Contact</h2>
                    <address>
                        123 Lemon Street
                        <br />
                        Chicago, IL
                        <br />
                        contact@littlelemon.com
                    </address>
                </section>

                <section aria-labelledby="hours-title">
                    <h2 id="hours-title">Opening Hours</h2>
                    <p>Monday - Sunday</p>
                    <p>12:00 PM - 10:00 PM</p>
                </section>
            </div>
        </footer>
    );
}

export default Footer;