import { createContext, useContext } from "react";

interface RestaurantContextType {
  restaurantsList: string[];
  menuItems: string[];
  orders: string[];
  cart: string[];
}

export const RestaurantContext = createContext<RestaurantContextType | null>(
  null
);

export const useRestaurant = () => useContext(RestaurantContext);
