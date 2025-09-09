import { useParams } from "react-router";
import useQuery from "../hooks/useQuery";
import request from "../utils/request";
import { useAuth } from "../context/AuthContext";

export interface Category {
  _id: string;
  name: string;
}

export interface AddOn {
  _id: string;
  name: string;
  price: number;
  restaurantId: string;
  category: string; // could be "sauces" | "toppings" if you want stricter typing
  isActive: boolean;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  __v: number;
}

export interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  categoryId: Category;
  restaurantId: string;
  availableAddOns: AddOn[];
  isAvailable: boolean;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  __v: number;
}

const ItemsByCategory = () => {
  const { id } = useParams();
  const { token } = useAuth();

  const { data, error, pending } = useQuery(async (): Promise<MenuItem[]> => {
    const data = await request({
      path: `/menu/${id}`,
      method: "GET",
      token,
      body: undefined,
    });
    const items = data.result as MenuItem[];
    return items;
  });

  if (pending) return <div>Loading...</div>;

  if (error) return <div className="text-red-500 p-2 rounded-2xl">{error}</div>;
  return (
    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
      {data?.length === 0 ? (
        <>
          <h1>No Items available in this category</h1>
        </>
      ) : (
        <>
          {data?.map((item) => {
            return (
              <div
                className="border p-2 rounded-md shadow-sm border-zinc-200"
                key={item._id}
              >
                <h1>{item.name}</h1>
                <h1>{item.description}</h1>
                <h1>{item.price}</h1>
                <h1>{item.isAvailable}</h1>
                <button>Add to Cart</button>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
};

export default ItemsByCategory;
