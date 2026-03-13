import { createStore } from "redux";
import cartReducer from "./cartReducer.js";
import { addToCart, removeFromCart, calculateTotal } from "./store.js";
import "./style.css";
const store = createStore(cartReducer);
const products = [
  { id: 1, name: "Product A", price: 10 },
  { id: 2, name: "Product B", price: 20 },
  { id: 3, name: "Product C", price: 15 },
];

//dom
const productsDom = document.querySelector("#products");
const cartDom = document.querySelector("#cart");
const total = document.querySelector("#total");

//render cart
const updateCart = (items) => {
  const totalcost = store.getState().total;
  //console.log(totalcost);
  total.innerText = totalcost;
  if (items.length === 0) {
    cartDom.innerHTML = `<li>NO product in cart </li>`;
    return;
  }
  const cartHtml = items
    .map(
      (p) =>
        `<li>${p.name} - Rs.${p.price} - Quantity: ${p.quantity} <button data-id=${p.id} class="remove-btn">Remove Item </button></li>`, //we cant send object
    )
    .join(" ");
  cartDom.innerHTML = cartHtml;
  // store.dispatch(calculateTotal());
};

const renderProducts = () => {
  // console.log("Render products running");
  // const { products } = store.getState();
  const productsHtml = products
    .map((p) => {
      return `
    <li>${p.name} -Rs.${p.price} <button class="add-btn" data-id=${p.id}>Add to cart</button></li>
    `;
    })
    .join(" ");
  productsDom.innerHTML = productsHtml;
};
renderProducts();
updateCart(store.getState().items);
store.subscribe(() => {
  //console.log("subscribe is running ");
  const { items } = store.getState();
  // console.log(items);
  updateCart(items);
});

const addBookHandler = (p) => {
  // console.log("add book handler runing");
  store.dispatch(addToCart(p));
};

const remoevBookhandler = (p) => {
  store.dispatch(removeFromCart(p));
};
const calculateTotalHandler = () => {
  store.dispatch(calculateTotal());
};
productsDom.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-btn")) {
    const id = Number(e.target.dataset.id);
    const product = products.find((p) => p.id === id);
    addBookHandler(product);
    calculateTotalHandler();
  }
});

cartDom.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-btn")) {
    const id = Number(e.target.dataset.id);
    remoevBookhandler(id);
    calculateTotalHandler();
  }
});
