import React, { useState } from "react";
import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Phone,
  Mail,
  Home,
  Building2,
  Recycle,
  Layers,
  Factory,
  Leaf,
  CircleHelp,
  Target,
  Cable,
  Layers3,
  Package,
  ShieldCheck
} from "lucide-react";

import { products, company } from "../data";

const productIcons = {
  "crumb-rubber": Layers,
  "steel-wire": Cable,
  "textile-fibre": Layers3,
};

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const { pathname } = useLocation();

  const closeMenu = () => {
    setOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (name) => {
    setActiveDropdown((current) =>
      current === name ? null : name
    );
  };

  const dropdownClass = (name) =>
    activeDropdown === name
      ? "dropdown-panel show"
      : "dropdown-panel";

  const aboutActive = [
    "/about",
    "/vision-mission",
    "/quality-statement",
    "/faq",
  ].includes(pathname);

  const recyclingActive = [
    "/why-recycling",
    "/environment",
  ].includes(pathname);

  const productsActive =
    pathname === "/rubber" ||
    pathname === "/products" ||
    pathname.startsWith("/products/");

  return (
    <>
      {/* TOP BAR */}
      <div className="topline">
        <div className="container topline-inner">

          <span className="topline-tagline">
            Material recovery. A more resourceful future.
          </span>

          <div className="topline-contact">

            {company.phone && (
              <a href={"tel:" + company.phone}>
                <Phone size={13} />
                <span>
                  {company.phoneDisplay || company.phone}
                </span>
              </a>
            )}

            <a href={"mailto:" + company.email}>
              <Mail size={13} />
              <span>{company.email}</span>
            </a>

          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className="site-header">
        <div className="container nav-wrap">

          <Link
            to="/"
            className="brand"
            onClick={closeMenu}
          >
            <img
              src="/images/lesca-logo.png"
              alt="LESCA International"
            />
          </Link>

          <button
            className="mobile-toggle"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>

          <nav className={open ? "main-nav is-open" : "main-nav"}>

            {/* HOME */}
            <NavLink
              to="/"
              end
              className="nav-link"
              onClick={closeMenu}
            >
              <Home size={16} />
              Home
            </NavLink>

            {/* ABOUT US */}
            <div className="nav-dropdown">

              <button
                className={`nav-link dropdown-trigger ${
                  aboutActive ? "active" : ""
                }`}
                onClick={() => toggleDropdown("about")}
                aria-expanded={activeDropdown === "about"}
                aria-controls="about-submenu"
              >
                <Building2 size={16} />
                About Us
                <ChevronDown size={15} />
              </button>

              <div
                id="about-submenu"
                className={dropdownClass("about")}
              >
                <div className="dropdown-links">

                  <NavLink
                    to="/about"
                    onClick={closeMenu}
                  >
                    <Building2 size={20} />

                    <span>
                      <b>About Us</b>
                    </span>

                    <ArrowUpRight size={15} />
                  </NavLink>

                  <NavLink
                    to="/vision-mission"
                    onClick={closeMenu}
                  >
                    <Target size={20} />

                    <span>
                      <b>Vision & Mission</b>
                    </span>

                    <ArrowUpRight size={15} />
                  </NavLink>
                  <NavLink
  to="/quality-statement"
  onClick={closeMenu}
>
  <ShieldCheck size={20} />

  <span>
    <b>Quality Statement</b>
  </span>

  <ArrowUpRight size={15} />
</NavLink>
                  <NavLink
                    to="/faq"
                    onClick={closeMenu}
                  >
                    <CircleHelp size={20} />

                    <span>
                      <b>FAQ</b>
                    </span>

                    <ArrowUpRight size={15} />
                  </NavLink>

                </div>
              </div>
            </div>

            {/* WHY RECYCLING */}
            <div className="nav-dropdown">

              <button
                className={`nav-link dropdown-trigger ${
                  recyclingActive ? "active" : ""
                }`}
                onClick={() => toggleDropdown("recycling")}
                aria-expanded={activeDropdown === "recycling"}
                aria-controls="recycling-submenu"
              >
                <Recycle size={16} />
                Why Recycling?
                <ChevronDown size={15} />
              </button>

              <div
                id="recycling-submenu"
                className={dropdownClass("recycling")}
              >
                <div className="dropdown-links">

                  <NavLink
                    to="/why-recycling"
                    onClick={closeMenu}
                  >
                    <Recycle size={20} />

                    <span>
                      <b>Why Recycling?</b>
                    </span>

                    <ArrowUpRight size={15} />
                  </NavLink>

                  <NavLink
                    to="/environment"
                    onClick={closeMenu}
                  >
                    <Leaf size={20} />

                    <span>
                      <b>Environmental Impact</b>
                    </span>

                    <ArrowUpRight size={15} />
                  </NavLink>

                </div>
              </div>
            </div>

            {/* PRODUCTS */}
            <div className="nav-dropdown">

              <button
                className={`nav-link dropdown-trigger ${
                  productsActive ? "active" : ""
                }`}
                onClick={() => toggleDropdown("materials")}
                aria-expanded={activeDropdown === "materials"}
                aria-controls="materials-submenu"
              >
                <Layers size={16} />
                Products
                <ChevronDown size={15} />
              </button>

              <div
                id="materials-submenu"
                className={dropdownClass("materials")}
              >
                <div className="dropdown-links">

                  {products.map((p) => {
                    const ProductIcon =
                      productIcons[p.slug] || Package;

                    return (
                      <NavLink
                        key={p.slug}
                        to={"/products/" + p.slug}
                        onClick={closeMenu}
                      >
                        <ProductIcon size={20} />

                        <span>
                          <b>{p.title}</b>
                        </span>

                        <ArrowUpRight size={15} />
                      </NavLink>
                    );
                  })}

                  <NavLink
                    to="/products"
                    end
                    onClick={closeMenu}
                  >
                    <Package size={20} />

                    <span>
                      <b>View All Products</b>
                    </span>

                    <ArrowUpRight size={15} />
                  </NavLink>

                </div>
              </div>
            </div>

            {/* APPLICATION */}
            <NavLink
              to="/industry-uses"
              className="nav-link"
              onClick={closeMenu}
            >
              <Factory size={16} />
              Application
            </NavLink>

            {/* CONTACT */}
            <NavLink
              to="/contact"
              className="nav-link"
              onClick={closeMenu}
            >
              <Mail size={16} />
              Contact Us
            </NavLink>

            {/* GET A QUOTE */}
            <Link
              to="/contact"
              className="nav-cta"
              onClick={closeMenu}
            >
              Get a Quote <ArrowUpRight size={16} />
            </Link>

          </nav>
        </div>
      </header>
    </>
  );
}