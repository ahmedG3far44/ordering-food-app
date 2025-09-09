import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen w-1/2 mx-auto p-8 flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold text-red-500">404 Not Found page</h1>
      <p className="text-sm text-center w-3/4 text-wrap ">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum impedit
        iure dolore quaerat, animi voluptas sequi amet aut, eius, sunt alias
        quasi soluta porro explicabo qui. Nulla culpa quibusdam quam.
      </p>
      <Link className="border py-2 px-4 rounded-md" to={"/"}>
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
