import { Link } from "react-router-dom";

const Welcome = () => {
  return (
    <div className="min-h-screen flex justify-center p-6">
      <div className="w-[85%] bg-gray-200 min-h-screen px-4">
        <p className="text-3xl text-center">Hello..!!</p>
        <p className="text-2xl m-4 p-4"><Link to={"/login"} className="text-blue-500">Login</Link> / <Link to={"/register"} className="text-purple-500">Register</Link> to continue</p>
      </div>
    </div>
  );
};

export default Welcome;
