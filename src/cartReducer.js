const intialState = {
  items: [],
  // products: [
  //   { id: 1, name: "Product A", price: 10 },
  //   { id: 2, name: "Product B", price: 20 },
  //   { id: 3, name: "Product C", price: 15 },
  // ],
  total: 0,
};
import { ADD_TO_CART, REMOVE_FROM_CART, CALCULATE_TOTAL } from "./store.js";

const cartReducer = (state = intialState, action) => {
  switch (action.type) {
    case ADD_TO_CART:
      const exist = state.items.find((item) => item.id === action.payload.id);

      if (exist) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id !== action.payload.id
              ? item
              : { ...item, quantity: item.quantity + 1 },
          ),
        };
      }
      // const product = state.products.find((p) => p.id === action.payload);
      // if (!product) return state;
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    case REMOVE_FROM_CART:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    case CALCULATE_TOTAL:
      const total = state.items.reduce((accu, curr) => {
        accu += curr.quantity * curr.price;
        return accu;
      }, 0);
      // console.log(total, "total");
      return { ...state, total };
    default:
      return state;
  }
};

export default cartReducer;
