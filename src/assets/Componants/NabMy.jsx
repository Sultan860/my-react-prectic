import React from "react";
const navigation = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];

const NabMy = () => {
  return (
    <nav>
      <ul className="flex">
        {navigation.map((route) => (
          <li className="mr-8">
            <a href={route.path}>{route.name} </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NabMy;
