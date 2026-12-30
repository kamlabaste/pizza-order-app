
function ListePrix() {
    const priceList = [
        { id: 1, item: "Small Pizza", price: "$9.00" },
        { id: 2, item: "Medium Pizza", price: "$12.00" },
        { id: 3, item: "Large Pizza", price: "$16.00" },
        { id: 4, item: "Meat Garnish", price: "$4.00" },
        { id: 5, item: "Vegetables Garnish", price: "$3.00" }
    ];
    return (
        <section className="menu">
            <div className="menu-card">
                <h2>Menu</h2>

                {priceList.map((x) => (
                    <p key={x.id}>
                        <span className="item-and-dots">{x.item}</span>
                        <span className="dots" aria-hidden="true"></span>
                        <span className="price">{x.price}</span>
                    </p>
                )
                )}
            </div>
        </section>
    );
}

export default ListePrix;