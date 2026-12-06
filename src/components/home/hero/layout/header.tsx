"use client";

import Log from "./log";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { LiquidGlass } from "@/components/ui/liquid-glass";

const navigationItems = [
  { name: "About", link: "#" },
  { name: "Features", link: "#" },
  { name: "Reviews", link: "#" },
  { name: "Plans", link: "#" },
];

export default function Navbar() {
  // const { scrollY } = useScroll();

  // Navbar padding increases from 0px to 10px
  // const paddingTop = useTransform(scrollY, [0, 100], ["0px", "20px"]);
  // const paddingX = useTransform(scrollY, [0, 100], ["0px", "100px"]);
  // const paddingY = useTransform(scrollY, [0, 100], ["0px", "100px"]);
  // const blur = useTransform(scrollY, [0, 100], ["blur(20px)", ""]);
  // const borderRadius = useTransform(scrollY, [0, 100], ["0px", "999px"]);
  return (
    <motion.header
      // style={{
      //   paddingTop: paddingTop,
      //   paddingLeft: paddingX,
      //   paddingRight: paddingY,
      //   backdropFilter: blur,
      //   borderRadius,
      // }}
      className="fixed top-0 left-0 z-50 w-full pt-6  px-24 pr-24"
    >
      <LiquidGlass
        radius={999}
        scale={48}
        aberration={14}
        bevelDepth={37}
        frost={0.4}
        tint={0.12}
        className="w-full"
      >
        <nav
          className="grid grid-cols-12 items-center gap-4  p-2 font-medium shadow-neutral-200 shadow-[inset_0px_-1px_5px]"
        >
          {/* Logo */}
          <div className="col-span-3 w-28  flex items-center justify-center rounded-full border-x pl-2   shadow-sky-200 shadow-[inset_0px_-3px_12px] ">
            <Log />
          </div>

          {/* Navigation Links */}
          <ul className="col-span-6 flex items-center justify-center gap-8 px-4 py-2 text-sm font-semibold text-neutral-600">
            {navigationItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.link}
                  className="whitespace-nowrap transition-colors hover:text-indigo-600"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="col-span-3 flex items-center justify-end gap-4 text-sm font-semibold">
            <button className="whitespace-nowrap rounded-full px-5 py-2 text-neutral-600 transition-colors bg-neutral-50 shadow-sm  hover:bg-indigo-100 hover:text-indigo-700">
              Log in
            </button>

            <Link
              href="/sign-up"
              className="whitespace-nowrap rounded-full bg-indigo-600/80 px-4 py-2 text-white shadow-inner shadow-white/30 transition-colors hover:bg-indigo-600"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </LiquidGlass>
    </motion.header>
  );
}
