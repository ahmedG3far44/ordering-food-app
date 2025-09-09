import { useEffect, useState } from "react";
import request from "../utils/request";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router";

export interface AddonsType {
  _id: string;
  name: string;
  price: number;
}
export interface CategoryType {
  _id: string;
  name: string;
}

export interface CategoryType {
  _id: string;
  restaurantId: string;
  name: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: Date;
}

const CategoryPage = () => {
  const { token } = useAuth();
  const [categories, setCategories] = useState<CategoryType[]>();
  const getMenuItems = async () => {
    try {
      const data = await request({ path: "/categories", method: "GET", token });
      console.log(data);
      const categories = (data as { result: CategoryType[] }).result;
      setCategories(categories);
    } catch (error) {
      console.log((error as Error).message);
      setCategories([]);
    }
  };

  useEffect(() => {
    getMenuItems();
  }, []);
  return (
    <div className="container mx-auto">
      <h1>Food Menu</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {categories?.map((category) => {
          return (
            <div
              className="p-2 border border-zinc-100 hover:shadow-md rounded-md bg-white"
              key={category._id}
            >
              <h1>{category.name}</h1>
              <h1>{category.description}</h1>
              <h1>{category.isActive}</h1>
              <h1>{category.createdAt}</h1>
              <Link to={`${category._id}`}>Items</Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryPage;
