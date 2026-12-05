import Log from "./log";
import Link from "next/link";
export default function Navbar() {
  const navigationItems = [
    { name: "About", link: "#" },
    { name: "Features", link: "#" },
    { name: "reviews", link: "#" },
    { name: "Plans", link: "#" },
  ];

  return (
    <div className="w-full h-full pl-24 pr-24 pt-4 sticky z-50 top-0 ">

      <div className="grid grid-cols-12 p-2 gap-16   font-medium rounded-full  backdrop-blur-xs  shadow-neutral-50 shadow-[inset_1px_-4px_12px] border-b-[0.2px] border-t-[0.1px] border-neutral-50  ">

        <div className="col-start-1 col-end-3 w-full border-l border-r rounded-full shadow-2xl flex justify-start pl-2  items-center inset-shadow-accent-foreground ">
          <Log />
        </div>
        <ul
          className=" 
  flex col-start-4 col-end-10
  justify-center items-center gap-18
  px-4 py-2
  text-sm font-medium text-gray-600
"
        >
          {navigationItems.map((item, index) => (
            <li key={index}>
              <a
                className="transition-colors hover:text-indigo-600 font-sans font-semibold"
                href={item.link}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex col-start-11 col-end-12 justify-center gap-8 items-center font-sans font-semibold text-sm w-full ">
          <button className="w-28  ml-4 rounded-full text-nowrap    p-2 px-6 hover:bg-indigo-100 hover:text-indigo-700 backdrop-blur-xs  ring ring-neutral-400 shadow-inner shadow-neutral-50 shadow-b-0 text-neutral-500 ">
            Log in
          </button>
          <button className="text-nowrap text-white bg-indigo-600/80 hover:bg-indigo-600  rounded-full backdrop-blur-xl  ring ring-indigo-200 shadow-inner shadow-neutral-200 shadow-b-0 transition-all duration-200">
            <Link
              href="/sign-up"
              className=" mr-2 inline-flex items-center justify-center px-3 py-2 text-nowrap "
            >
              Get Started
            </Link>
          </button>
        </div>
      </div>
    </div>
  );
}
