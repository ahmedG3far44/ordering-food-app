import { useEffect, useState } from "react";
import request from "../utils/request";
import { useAuth } from "../context/AuthContext";

export interface AddonsType {
  _id: string;
  name: string;
  price: number;
}
export interface CategoryType {
  _id: string;
  name: string;
}

export interface MenuItemType {
  __v: number;
  _id: string;
  availableAddons: AddonsType[];
  categoryId: CategoryType;
  createdAt: string;
  updatedAt: string;
  description: string;
  isAvailable: boolean;
  name: string;
  price: number;
  restaurantId: string;
}

const FoodPage = () => {
  const { token } = useAuth();
  const [menuItems, setMenuItems] = useState<MenuItemType[]>();
  const getMenuItems = async () => {
    try {
      const data = await request({ path: "/menu", method: "GET", token });
      console.log(data);
      const items = (data as { result: MenuItemType[] }).result;
      setMenuItems(items);
    } catch (error) {
      console.log((error as Error).message);
      setMenuItems([]);
    }
  };

  useEffect(() => {
    getMenuItems();
  }, []);
  return (
    <div>
      <h1>Food Menu</h1>
      <div>
        {menuItems?.map((item) => {
          return (
            <div
              className="p-2 border border-zinc-100 hover:shadow-md rounded-md bg-white"
              key={item._id}
            >
              <h1>{item.name}</h1>
              <h1>{item.categoryId.name}</h1>
              <h1>{item.description}</h1>
              <h1>{item.price}</h1>
              <h1>{item.createdAt}</h1>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FoodPage;
