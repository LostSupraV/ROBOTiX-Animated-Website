import React, { useEffect, useRef, useState } from 'react'
import { useWindowScroll } from 'react-use';
import Typed from 'typed.js';
import nav_data from '../data/nav_data';
import { useNavStore } from './data';
import gsap from 'gsap';

const Navbar = () => {
    const val = useNavStore((state) => state.val);

    const data = nav_data[val];

    useEffect(() => {
        const typed = new Typed("#element", {
            strings: [data],
            typeSpeed: 50,
            cursorChar: "_"
        });

        return () => {
            typed.destroy();
        };
    }, [data]);

    const [menuOpen, setMenuOpen] = useState(false);
    const items = ["Home", "About", "Projects", "Team", "Alumuni", "Contact"];
    const navRef = useRef(null);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isNavVisible, setIsNavVisible] = useState(true);
    const { y: scrollY } = useWindowScroll();

    useEffect(() => {
        if (scrollY === 0) {
            setIsNavVisible(true);
            navRef.current.classList.remove('floating-nav');
        } else if (scrollY > lastScrollY) {
            setIsNavVisible(false);
            navRef.current.classList.add('floating-nav');
        } else if (scrollY < lastScrollY) {
            setIsNavVisible(true);
            navRef.current.classList.add('floating-nav');
        }
        setLastScrollY(scrollY);
    }, [scrollY]
    )

    useEffect(() => {
        if (isNavVisible) {
            gsap.fromTo(navRef.current, {
                opacity: 0,
                y: -100,
            }, {
                opacity: 100,
                y: 0
            })
        }
    }, [isNavVisible]
    )

    return (
        <nav
  className={`h-15 px-20 fixed w-screen z-60 ${
    !isNavVisible && "hidden"
  }`}
>
  <div
    className="flex items-center justify-between h-full floating-nav"
    ref={navRef}
  >
    {/* Logo */}
    <div className="flex gap-2 items-center font-general text-2xl text-violet-50 font-bold">
      <img src="/img/robotix.png" className="size-10" alt="" />
      <h1 id="element"></h1>
    </div>

    {/* Desktop Menu */}
    <ul className="hidden md:flex items-center gap-6 text-violet-200">
      {items.map((val, idx) => (
        <li
          key={idx}
          className="font-general cursor-pointer nav-link font-semibold transition-all duration-300 "
        >
          {val}
        </li>
      ))}
    </ul>

    {/* Animated Hamburger */}
    <button
      className="md:hidden relative w-8 h-8"
      onClick={() => setMenuOpen(!menuOpen)}
    >
      <span
        className={`absolute left-0 top-2 h-0.5 w-8 bg-white transition-all duration-300 ${
          menuOpen ? "rotate-45 top-4" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-4 h-0.5 w-8 bg-white transition-all duration-300 ${
          menuOpen ? "opacity-0" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-6 h-0.5 w-8 bg-white transition-all duration-300 ${
          menuOpen ? "-rotate-45 top-4" : ""
        }`}
      />
    </button>
  </div>

  {/* Mobile Menu */}
  <div
    className={`md:hidden absolute top-full left-0 w-full overflow-hidden transition-all duration-500 ease-out ${
      menuOpen
        ? "max-h-96 opacity-100 translate-y-0"
        : "max-h-0 opacity-0 -translate-y-4"
    }`}
  >
    <div className="bg-black border-t border-white/10 rounded-2xl w-[80%] mx-10 mt-6">
      <ul className="flex flex-col items-center py-6 text-violet-100">
        {items.map((val, idx) => (
          <li
            key={idx}
            className="font-general font-semibold py-3 cursor-pointer transition-all duration-300 nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {val}
          </li>
        ))}
      </ul>
    </div>
  </div>
</nav>
    )
}

export default Navbar
