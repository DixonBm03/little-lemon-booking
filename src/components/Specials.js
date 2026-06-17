import React from "react";

const specials = [
    {
        title: "Greek Salad",
        price: "$12.99",
        description:
            "Fresh lettuce, peppers, olives, feta cheese and our homemade dressing.",
    },
    {
        title: "Bruschetta",
        price: "$5.99",
        description:
            "Grilled bread with garlic, tomatoes, olive oil and fresh herbs.",
    },
    {
        title: "Lemon Dessert",
        price: "$6.50",
        description:
            "A sweet lemon dessert inspired by traditional family recipes.",
    },
];

function Specials() {
    return (
        <section className="specials container" id="menu" aria-labelledby="menu-title">
            <div className="section-heading">
                <h2 id="menu-title">This Week Specials</h2>
                <button className="secondary-button" type="button">
                    Online Menu
                </button>
            </div>

            <div className="cards-grid">
                {specials.map((item) => (
                    <article className="special-card" key={item.title}>
                        <div className="card-image" aria-hidden="true">
                            🍋
                        </div>
                        <div className="card-content">
                            <div className="card-title-row">
                                <h3>{item.title}</h3>
                                <p className="price">{item.price}</p>
                            </div>
                            <p>{item.description}</p>
                            <button type="button" className="text-button">
                                Order delivery
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Specials;