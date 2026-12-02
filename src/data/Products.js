import sneaker1 from "../assets/sneaker.jpg";
import sneaker2 from "../assets/sneaker 2.jpg";
import sneaker3 from "../assets/sneaker 3.jpg";
import sneaker4 from "../assets/sneaker 4.jpg";
import sneaker5 from "../assets/sneaker 5.jpg";
import sneaker6 from "../assets/sneaker 6.jpg";

// gender: "men" | "women" | "unisex" (unisex shows under both filters)
// tint: matches a .product__media--<tint> class in site.css
export const products = [
    { id: 1, name: "T-01 Runner", gender: "unisex", type: "Everyday runner", price: 120, tint: "sand", image: sneaker1 },
    { id: 2, name: "T-02 Trail", gender: "men", type: "Trail shoe", price: 145, tint: "sage", image: sneaker2 },
    { id: 3, name: "T-03 Court", gender: "men", type: "Court sneaker", price: 110, tint: "stone", image: sneaker3 },
    { id: 4, name: "W-01 Cloud", gender: "women", type: "Cushioned runner", price: 130, tint: "blush", image: sneaker4 },
    { id: 5, name: "W-02 Studio", gender: "women", type: "Training shoe", price: 115, tint: "sky", image: sneaker5 },
    { id: 6, name: "W-03 City", gender: "women", type: "Lightweight slip-on", price: 95, tint: "clay", image: sneaker6 },
    { id: 7, name: "T-04 Mid", gender: "unisex", type: "Mid-top sneaker", price: 135, tint: "stone", image: sneaker3 },
    { id: 8, name: "T-05 Dune", gender: "men", type: "Desert runner", price: 125, tint: "clay", image: sneaker1 },
  ];