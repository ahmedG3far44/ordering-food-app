import { Link } from "react-router";
import Cart from "./components/cart";

const App = () => {
  return (
    <div className="bg-amber-50 min-h-screen w-full overflow-x-hidden ">
      <div className="container mx-auto">
        <h1 className="text-red-400 font-bold text-5xl">Hello</h1>
        <nav className="flex items-center gap-4">
          <Link to={"/"}>Home</Link>
          <Link to={"/login"}>Login</Link>
          <Link to={"/register"}>Register</Link>
          <Link to={"/food"}>Food</Link>
          <Link to={"/categories"}>Categories</Link>
        </nav>
      </div>
      <div>
        <Cart />
      </div>
    </div>
  );
};

export default App;
