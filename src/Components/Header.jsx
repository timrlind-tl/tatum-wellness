import React, { useState, useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import logo from '../assets/images/tatum-logo.webp';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone, faAngleDown, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import gsap from "gsap";

function Header() {
    const [openDropdown, setOpenDropdown] = useState(null);
    const [openNestedDropdown, setOpenNestedDropdown] = useState(null);
    const dropdownRefs = useRef({});
    const nestedDropdownRefs = useRef({});

    const toggleDropdown = (name) => {
        setOpenDropdown((prev) => (prev === name ? null : name));
        setOpenNestedDropdown(null);
    };

    const toggleNestedDropdown = (name) => {
        setOpenNestedDropdown((prev) => (prev === name ? null : name));
    };

    useEffect(() => {
        Object.keys(dropdownRefs.current).forEach((key) => {
            const menu = dropdownRefs.current[key];
            if (!menu) return;
            const items = menu.querySelectorAll(".dropdown-item");

            if (openDropdown === key) {
                gsap.killTweensOf([menu, items]);
                gsap.set(menu, {
                    display: "block",
                    opacity: 0,
                    y: 18,
                    scale: 0.96,
                    rotateX: -8,
                    filter: "blur(10px)"
                });
                gsap.set(items, { opacity: 0, y: 14 });
                gsap.to(menu, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotateX: 0,
                    filter: "blur(0px)",
                    duration: 0.45,
                    ease: "power3.out"
                });
                gsap.to(items, {
                    opacity: 1,
                    y: 0,
                    duration: 0.35,
                    ease: "power2.out",
                    stagger: 0.045,
                    delay: 0.08
                });
            } else {
                gsap.killTweensOf([menu, items]);
                gsap.to(menu, {
                    opacity: 0,
                    y: 10,
                    scale: 0.98,
                    rotateX: -5,
                    filter: "blur(6px)",
                    duration: 0.24,
                    ease: "power2.in",
                    onComplete: () => gsap.set(menu, { display: "none" })
                });
            }
        });
    }, [openDropdown]);

    useEffect(() => {
        Object.keys(nestedDropdownRefs.current).forEach((key) => {
            const nestedMenu = nestedDropdownRefs.current[key];
            if (!nestedMenu) return;
            const nestedItems = nestedMenu.querySelectorAll(".dropdown-item");

            if (openNestedDropdown === key) {
                gsap.killTweensOf([nestedMenu, nestedItems]);
                gsap.set(nestedMenu, {
                    display: "block",
                    opacity: 0,
                    x: 18,
                    scale: 0.96,
                    rotateY: -10,
                    filter: "blur(8px)",
                    visibility: "visible"
                });
                gsap.set(nestedItems, { opacity: 0, x: 12 });
                gsap.to(nestedMenu, {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    rotateY: 0,
                    filter: "blur(0px)",
                    duration: 0.38,
                    ease: "power3.out"
                });
                gsap.to(nestedItems, {
                    opacity: 1,
                    x: 0,
                    duration: 0.28,
                    ease: "power2.out",
                    stagger: 0.04,
                    delay: 0.06
                });
            } else {
                gsap.killTweensOf([nestedMenu, nestedItems]);
                gsap.to(nestedMenu, {
                    opacity: 0,
                    x: 8,
                    scale: 0.98,
                    rotateY: -6,
                    filter: "blur(6px)",
                    duration: 0.2,
                    onComplete: () => gsap.set(nestedMenu, { display: "none", visibility: "hidden" })
                });
            }
        });
    }, [openNestedDropdown]);

    useEffect(() => {
        if (!openDropdown) {
            setOpenNestedDropdown(null);
        }
    }, [openDropdown]);

    const navItems = [
        { name: "Home", path: "/" },
        {
            name: "About", path: "/about-us",
            dropdown: [
                { name: "Meet The Doctor", path: "/meet-the-doctor" },
                { name: "Meet The Team", path: "/meet-the-team" },
                { name: "Testimonials", path: "/testimonials" },
                { name: "Gallery", path: "/gallery" },
                { name: "Tools of the Trade", path: "/tools-of-the-trade" },
                { name: "Blogs", path: "/blogs" },
            ],
        },
        {
            name: "Services",
            dropdown: [
                {
                    name: "Spine Related",
                    nestedDropdown: [
                        { name: "Back Pain", path: "/back-pain" },
                        { name: "Neck Pain", path: "/neck-pain" },
                        { name: "Headache & Migraine", path: "/headache-migraine" },
                        { name: "Sciatica", path: "/sciatica" },
                        { name: "Scoliosis", path: "/scoliosis" },
                        { name: "Vertigo", path: "/vertigo" },
                    ]
                },
                {
                    name: "Injuries",
                    nestedDropdown: [
                        { name: "Disc Injury", path: "/disc-injury" },
                        { name: "Whiplash", path: "/whiplash" },
                        { name: "Work Injury", path: "/work-injury" },
                    ]
                },
                {
                    name: "Extremities",
                    nestedDropdown: [
                        { name: "Leg & Arm Pain", path: "/arm-and-leg-pain" },
                        { name: "Carpal Tunnel", path: "/carpal-tunnel" },
                        { name: "Shoulder Pain", path: "/shoulder-pain" },
                    ]
                },
                {
                    name: "Chiropractic Care",
                    nestedDropdown:[
                        {name: "Chiropractic Care for Kids", path: "/chiropractic-care-for-kids"},
                        {name: "Pregnancy Chiropractic Care", path: "/pregnancy-chiropractic-care"},
                        {name: "Wellness Care", path: "/wellness-care"}
                    ]
                },
                {
                    name: "TMJ and Chiropractic treatment",
                    path: "/tmj-and-chiropractic-treatment"
                },
                {
                    name: "Piezowave 2",
                    path: "/piezowave-2"
                },
            ],
        },
        { name: "Contact Us", path: "/contact-us" },
    ];

    return (

        <>
            <section className="header-strip">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                            <div className="header-strip-wrapper">
                                <p>Accepting Medicare</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <header className="header-sec">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-5 col-md-5 col-sm-12 col-xs-12">
                            <div className="header-logo-wrapper">
                                <NavLink to="/">
                                    <img src={logo} alt="Logo" className="img-fluid" />
                                </NavLink>
                            </div>
                        </div>
                        <div className="col-lg-7 col-md-7 col-sm-12 col-xs-12">
                            <div className="header-links-wrapper">
                                <div className="header-contact-wrapper">
                                    <div className="email-box">
                                        <div className="email-icon">
                                            <FontAwesomeIcon icon={faEnvelope} />
                                        </div>
                                        <div className="email-content">
                                            <h6>Email</h6>
                                            <p>timrlind@gmail.com</p>
                                        </div>
                                    </div>
                                    <div className="phone-box">
                                        <div className="phone-icon">
                                            <FontAwesomeIcon icon={faPhone} />
                                        </div>
                                        <div className="phone-content">
                                            <h6>Call Us</h6>
                                            <p>480-513-8900</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="header-navlinks">
                                    <nav className="navbar navbar-expand-lg">
                                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                                            <span className="navbar-toggler-icon"></span>
                                        </button>
                                        <div className="collapse navbar-collapse" id="navbarNav">
                                            <ul className="navbar-nav">
                                                {navItems.map((item) => (
                                                    <li
                                                        className={`nav-item ${item.dropdown ? "dropdown" : ""} ${openDropdown === item.name ? "dropdown-open" : ""}`}
                                                        key={item.name}
                                                        onMouseEnter={() => setOpenDropdown(item.name)}
                                                        onMouseLeave={() => {
                                                            setOpenDropdown(null);
                                                            setOpenNestedDropdown(null);
                                                        }}
                                                    >
                                                        {/* MAIN LINK */}
                                                        {item.dropdown ? (
                                                            <div className="nav-link dropdown-toggle-wrapper">
                                                                <NavLink
                                                                    to={item.path}
                                                                    className="main-link"
                                                                >
                                                                    {item.name}
                                                                </NavLink>

                                                                <span
                                                                    className="dropdown-trigger"
                                                                    onClick={(e) => {
                                                                        e.preventDefault();
                                                                        e.stopPropagation();
                                                                        toggleDropdown(item.name);
                                                                    }}
                                                                >
                                                                    <FontAwesomeIcon icon={faAngleDown} className="dropdown-icon" />
                                                                </span>
                                                            </div>
                                                        ) : (
                                                            <NavLink
                                                                to={item.path}
                                                                className={({ isActive }) =>
                                                                    `nav-link ${isActive ? "active" : ""}`
                                                                }
                                                            >
                                                                {item.name}
                                                            </NavLink>
                                                        )}

                                                        {/* DROPDOWN MENU */}
                                                        {item.dropdown && (
                                                            <ul
                                                                className={`dropdown-menu ${openDropdown === item.name ? "show" : ""}`}
                                                                ref={(el) => (dropdownRefs.current[item.name] = el)}
                                                            >
                                                                {item.dropdown.map((sub) => (
                                                                    <li
                                                                        key={sub.name}
                                                                        className={`dropdown-submenu ${openNestedDropdown === sub.name ? "submenu-open" : ""}`}
                                                                        onMouseEnter={() => {
                                                                            if (sub.nestedDropdown) setOpenNestedDropdown(sub.name);
                                                                        }}
                                                                        onMouseLeave={() => setOpenNestedDropdown(null)}
                                                                    >
                                                                        {sub.nestedDropdown ? (
                                                                            <>
                                                                                <button
                                                                                    type="button"
                                                                                    className="dropdown-item nested-toggle nested-trigger"
                                                                                    onClick={() => toggleNestedDropdown(sub.name)}
                                                                                    aria-expanded={openNestedDropdown === sub.name}
                                                                                >
                                                                                    {sub.name}
                                                                                    <FontAwesomeIcon icon={faAngleRight} className="nested-icon" />
                                                                                </button>
                                                                                <ul
                                                                                    className={`nested-dropdown-menu ${openNestedDropdown === sub.name ? "show" : ""
                                                                                        }`}
                                                                                    ref={(el) => (nestedDropdownRefs.current[sub.name] = el)}
                                                                                >
                                                                                    {sub.nestedDropdown.map((nested) => (
                                                                                        <li key={nested.name}>
                                                                                            <NavLink to={nested.path} className="dropdown-item">
                                                                                                {nested.name}
                                                                                            </NavLink>
                                                                                        </li>
                                                                                    ))}
                                                                                </ul>
                                                                            </>
                                                                        ) : (
                                                                            <NavLink to={sub.path || "javascript:;"} className="dropdown-item">
                                                                                {sub.name}
                                                                            </NavLink>
                                                                        )}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        )}
                                                    </li>
                                                ))}

                                                {/* BUTTON */}
                                                <li className="nav-item ms-3">
                                                    <NavLink to="https://www.zhealthehr.com/appointmentPortal/5f1c8699-601f-444f-a3ed-13ef10a8a670" className="appointment-btn">
                                                        Book Appointment
                                                    </NavLink>
                                                </li>
                                            </ul>
                                        </div>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}

export default Header;
