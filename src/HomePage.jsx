import { useState, useRef } from "react";
import "./HomePage.css";

export default function HomePage() {
    const [count, setCount] = useState(0);
    const [flyingItems, setFlyingItems] = useState([]);
    const cartRef = useRef(null);

    function addToCart(e) {
        
        const currentTarget = e.currentTarget;
        if (!currentTarget) return;

        const itemText = currentTarget.innerText;
        const itemRect = currentTarget.getBoundingClientRect();
        const cartRect = cartRef.current.getBoundingClientRect();

        const translateX = cartRect.left - itemRect.left;
        const translateY = cartRect.top - itemRect.top;
        const id = Date.now();

        setFlyingItems((prev) => [
            ...prev,
            {
                id,
                text: itemText,
                style: {
                    top: `${itemRect.top + window.scrollY}px`,
                    left: `${itemRect.left + window.scrollX}px`,
                    width: `${itemRect.width}px`,
                    height: `${itemRect.height}px`,
                    "--target-x": `${translateX}px`,
                    "--target-y": `${translateY}px`,
                },
            },
        ]);

        setCount(count + 1);

        setTimeout(() => {
            setFlyingItems((prev) => prev.filter((item) => item.id !== id));
        }, 800);
    }

    return (
        <>
            <div className="item-list">
                {Array(10)
                    .fill(null)
                    .map((item, index) => (
                        <div className="item" key={index} onClick={addToCart}>
                            {index + 1}
                        </div>
                    ))}
            </div>

            <div className="bottom-bar">
                <div className="cart" ref={cartRef}>
                    Cart Icon <span className="cart-count">{count}</span>
                </div>
            </div>

            {flyingItems.map((item) => (
                <div key={item.id} className="flying-item" style={item.style}>
                    {item.text}
                </div>
            ))}
        </>
    );
}