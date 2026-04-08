import { LogIn, Search, UserPlus } from "lucide-react";
import Link from "next/link";

const MainHeader = () => {
  return (
    <header className="w-full pt-4 flex items-center justify-between px-2">
      <div className="flex items-center gap-2">
        <h2 className="text-[20px] bg-blue-600 text-white px-3 py-1 rounded-lg font-bold">
          C
        </h2>
        <h1 className="text-blue-900 font-extrabold text-[24px]">Cars</h1>
      </div>
      <div className="flex items-center border border-gray-300 px-2 rounded-4xl max-w-2xl w-full bg-gray-50">
        <Search color="#9E9E9E" size={18} />
        <input
          type="text"
          placeholder="Search vehicles by make or model"
          className="ml-2 pr-4 py-2 w-full  focus:outline-none placeholder:text-[#9E9E9E] text-sm"
        />
      </div>
      <div className="flex items-center gap-4">
        <Link
          href="/signup"
          className="flex gap-2 items-center border border-gray-300 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-100 cursor-pointer transition-colors duration-200"
        >
          <UserPlus size={18} />
          <h3>Register</h3>
        </Link>
        <Link
          href="/login"
          className="flex gap-2 items-center bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-blue-700 cursor-pointer transition-colors duration-200"
        >
          <LogIn size={18} />
          <h3>Sign In</h3>
        </Link>
      </div>
    </header>
  );
};

export default MainHeader;
