// import { useState } from "react";

import {
  useState,
  type ChangeEvent,
  type Dispatch,
  type SetStateAction,
} from "react";

export interface ItemType {
  name: string;
  description: string;
  image: string;
  price: number;
  categoryId: string;
  restaurantId: string;
  availableAddOns?: AddonType[];
  isAvailable: boolean;
}

export interface AddonType {
  addOnId: {
    $oid: string;
  };
  addOnName: string;
  price: number;
  _id: {
    $oid: string;
  };
}
const sampleMenuItems: ItemType[] = [
  {
    name: "Smoky BBQ Bacon Burger",
    description:
      "Double beef patty stacked with crispy bacon, smoky BBQ sauce, cheddar cheese, and crispy onions on a brioche bun.",
    image: "https://images.unsplash.com/photo-1604908177225-d0e8a4c71cf5",
    price: 13.5,
    categoryId: "64f12a0d9c4f3b6a4a9d7c01",
    restaurantId: "64f12a4d9c4f3b6a4a9d7c05",
    availableAddOns: [
      {
        addOnId: {
          $oid: "68bd8477e1174b61a9434705fd",
        },
        addOnName: "Double Patty",
        price: 4.0,
        _id: {
          $oid: "68bd8939e74b61a943470637",
        },
      },
      {
        addOnId: {
          $oid: "68bd84a7e74b161a943470603",
        },
        addOnName: "Crispy Onions",
        price: 1.5,
        _id: {
          $oid: "68bd8939e714b61a943470638",
        },
      },
    ],
    isAvailable: true,
  },
  {
    name: "Mediterranean Falafel Bowl",
    description:
      "Falafel served with hummus, tabbouleh, pickled veggies, and tahini dressing on a bed of greens and couscous.",
    image: "https://images.unsplash.com/photo-1590080875951-70d5f90f38ef",
    price: 10.75,
    categoryId: "64f12a0d9c4f3b6a4a9d7c021",
    restaurantId: "64f12a4d9c4f3b6a4a9d7c061",
    availableAddOns: [
      {
        addOnId: {
          $oid: "68bd8477e74b61a9434705fd",
        },
        addOnName: "Extra Hummus",
        price: 1.75,
        _id: {
          $oid: "68bd8939e74b61a9434706371",
        },
      },
      {
        addOnId: {
          $oid: "68bd84a7e74b61a9434706031",
        },
        addOnName: "Pita Bread",
        price: 2.0,
        _id: {
          $oid: "68bd8939e74b61a943470638",
        },
      },
    ],
    isAvailable: true,
  },
  {
    name: "Korean Spicy Chicken Wrap",
    description:
      "Korean-style grilled chicken with gochujang sauce, pickled carrots, cucumber, and cabbage in a tortilla wrap.",
    image: "https://images.unsplash.com/photo-1625231316443-7fbedb0ee4ff",
    price: 9.25,
    categoryId: "64f12a0d9c4f3b6a4a9d7c03",
    restaurantId: "64f12a4d9c4f3b6a4a9d7c05",
    availableAddOns: [],
    isAvailable: false,
  },
  {
    name: "Truffle Mushroom Pizza",
    description:
      "Wood-fired pizza topped with wild mushrooms, mozzarella, truffle oil, and fresh arugula.",
    image: "https://images.unsplash.com/photo-1594007654729-407eedc4be4f",
    price: 15.0,
    categoryId: "64f12a0d9c4f3b6a4a9d7c04",
    restaurantId: "64f12a4d9c4f3b6a4a9d7c07",
    availableAddOns: [
      {
        addOnId: {
          $oid: "68bd8477e74b61a9434705fd1",
        },
        addOnName: "Black Truffle Shavings",
        price: 5.0,
        _id: {
          $oid: "68bd8939e74b61a943470637",
        },
      },
      {
        addOnId: {
          $oid: "68bd84a7e74b61a9434706031",
        },
        addOnName: "Extra Mozzarella",
        price: 2.5,
        _id: {
          $oid: "68bd8939e74b61a9434706381",
        },
      },
    ],
    isAvailable: true,
  },
  {
    name: "Belgian Chocolate Lava Cake",
    description:
      "Decadent dark chocolate cake with a molten chocolate center, served warm with a scoop of vanilla bean ice cream.",
    image: "https://images.unsplash.com/photo-1558021212-51b6ecfa0db9",
    price: 7.25,
    categoryId: "64f12a0d9c4f3b6a4a9d7c05",
    restaurantId: "64f12a4d9c4f3b6a4a9d7c08",
    availableAddOns: [],
    isAvailable: true,
  },
  {
    name: "Brown Sugar Boba Milk Tea",
    description:
      "Creamy milk tea swirled with rich brown sugar syrup and chewy tapioca pearls. Served iced.",
    image: "https://images.unsplash.com/photo-1610465294545-b00e60b84e5d",
    price: 5.25,
    categoryId: "64f12a0d9c4f3b6a4a9d7c06",
    restaurantId: "64f12a4d9c4f3b6a4a9d7c09",
    availableAddOns: [],
    isAvailable: true,
  },
];

const Cart = () => {
  const [quantity, setQuantity] = useState<number>(1);
  const total = sampleMenuItems.reduce((curr, acc) => {
    return curr + acc.price;
  }, 0);
  const [totalPrice, setTotalPrice] = useState<number>(total);
  const addons = sampleMenuItems[0].availableAddOns ?? [];

  const handleRemoveItemById = () => {
    console.log("remove item by id");
  };
  return (
    <div className="absolute right-0 top-0 w-lg p-4 shadow-md rounded-md bg-zinc-200 z-50 min-h-screen">
      <div className="w-full flex flex-col items-start justify-start gap-2">
        {sampleMenuItems.map((item, index) => {
          return (
            <div
              className="w-full flex flex-col items-start justify-start gap-2 p-2 bg-zinc-50 relative"
              key={index}
            >
              <button
                onClick={handleRemoveItemById}
                className="text-red-500 p-2 rounded-2xl absolute bottom-2 right-4 cursor-pointer hover:text-red-700 duration-300"
              >
                remove
              </button>
              <div className="flex items-center justify-center gap-4">
                <div className="w-16 h-16  ">
                  <img
                    className="w-full h-full object-cover object-center rounded-md"
                    src={item.image}
                    alt={item.description}
                  />
                </div>
                <div>
                  <h1>{item.name}</h1>
                  <p>{item.description}$</p>
                  <span>{item.price}$</span>
                </div>
              </div>
              <div className="w-full border-t border-t-zinc-400 rounded-b-md bg-zinc-100 px-2 py-8 ">
                {addons.length > 0 ? (
                  <>
                    {addons.map((addon) => (
                      <AddOns
                        key={addon._id.$oid}
                        id={addon._id.$oid}
                        addOnName={addon.addOnName}
                        price={addon.price}
                        setTotalPrice={setTotalPrice}
                      />
                    ))}
                  </>
                ) : (
                  <h1>Items not available</h1>
                )}

                <div className="flex items-center gap-4">
                  <button
                    onClick={() =>
                      setQuantity((prev) => (prev === 10 ? 10 : prev + 1))
                    }
                  >
                    +
                  </button>
                  <span>{quantity}</span>
                  <button
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  >
                    -
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        <div>
          <span className="text-2xl font-bold">
            {(totalPrice * quantity).toFixed(2)} $
          </span>
        </div>
      </div>
    </div>
  );
};

export default Cart;

function AddOns({
  addOnName,
  price,
  setTotalPrice,
  id,
}: {
  id: string;
  addOnName: string;
  price: number;
  setTotalPrice: Dispatch<SetStateAction<number>>;
}) {
  const handleAddOnsPrice = (e: ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked as boolean;
    if (checked) {
      setTotalPrice((prev) => prev + price);
    } else {
      setTotalPrice((prev) => Math.max(0, prev - price));
    }
  };
  return (
    <div className="flex items-center gap-2 p-2">
      <input
        onChange={handleAddOnsPrice}
        type="checkbox"
        name="addons"
        id={id}
      />
      <label htmlFor={id}>{addOnName}</label>
      <span>{price.toFixed(2)}$</span>
    </div>
  );
}
