import { Facebook, Instagram, Linkedin, Mail, Twitter, Youtube } from "lucide-react";
    import { ProductImage } from "@/types";


export const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Best selling", value: "best-selling" },
  { label: "Alphabetically, A-Z", value: "alpha-asc" },
  { label: "Alphabetically, Z-A", value: "alpha-desc" },
  { label: "Price, low to high", value: "price-asc" },
  { label: "Price, high to low", value: "price-desc" },
  { label: "Date, old to new", value: "date-asc" },
  { label: "Date, new to old", value: "date-desc" },
];

export   const socialIcons = [
        { Icon: Mail, href: "#" },
        { Icon: Facebook, href: "#" },
        { Icon: Instagram, href: "#" },
        { Icon: Linkedin, href: "#" },
        { Icon: Twitter, href: "#" },
        { Icon: Youtube, href: "#" },
    ];


export const dummyProducts = [
  {
    id: 1,
    title: "Aloe Vera Indoor Plant",
    slug: "aloe-vera-indoor-plant",
    description:
      "Aloe Vera is an easy-to-care indoor plant known for its healing properties and air purification.",
    care_instructions: [
      "Water once a week",
      "Keep in indirect sunlight",
      "Avoid overwatering",
    ],
    category: "Indoor Plants",
    price: 1200,
    old_price: 1500,
    discount_percent: 20,
    images: [
      {
        id: 1,
        url: "/images/plants/imag1.jpeg",
        alt: "Aloe Vera in a white pot",
      },
      {
        id: 2,
        url: "/images/plants/image2.png",
        alt: "Close-up of Aloe Vera leaves",
      },
      {
        id: 3,
        url: "/images/plants/image3.png",
        alt: "Aloe Vera plant on a table",
      },
      {
        id: 4,
        url: "/images/plants/image4.jpeg",
        alt: "Aloe Vera plant on a foot",
      },
       {
        id: 5,
        url: "/images/plants/image5.jpeg",
        alt: "Aloe Vera in a yellow",
      },
      {
        id: 6,
        url: "/images/plants/image6.jpeg",
        alt: "Aloe Vera in a blue",
      },
      {
        id: 5,
        url: "/images/plants/image7.jpeg",
        alt: "Aloe Vera in a yellow",
      },
      {
        id: 5,
        url: "/images/plants/image8.png",
        alt: "Aloe Vera in a yellow",
      },
      {
        id: 5,
        url: "/images/plants/image9.png",
        alt: "Aloe Vera in a yellow",
      },
    ] as ProductImage[],
    variants: {
      height: ["Medium", "Large"],
      pot: ["Dark Green", "Light Green"],
    },
    stock: 15,
    tags: ["Indoor", "Air Purifying", "Low Maintenance"],
    isFeatured: true,
    isActive: true,
  },
  {
    id: 2,
    title: "Snake Plant",
    slug: "snake-plant",
    description:
      "Snake Plant (Sansevieria) is one of the best air-purifying plants ideal for bedrooms and offices.",
    care_instructions: [
      "Water every 2-3 weeks",
      "Can survive in low light",
      "Wipe leaves occasionally",
    ],
    category: "Indoor Plants",
    price: 2200,
    old_price: 2600,
    discount_percent: 15,
    images: [
      {
        id: 1,
        url: "/images/plants/image1.jpeg",
        alt: "Aloe Vera in a white pot",
      },
      {
        id: 2,
        url: "/images/plants/image2.png",
        alt: "Close-up of Aloe Vera leaves",
      },
      {
        id: 3,
        url: "/images/plants/image3.png",
        alt: "Aloe Vera plant on a table",
      },
      {
        id: 4,
        url: "/images/plants/image4.jpeg",
        alt: "Aloe Vera plant on a foot",
      },
       {
        id: 5,
        url: "/images/plants/image5.jpeg",
        alt: "Aloe Vera in a yellow",
      },
      {
        id: 6,
        url: "/images/plants/image6.jpeg",
        alt: "Aloe Vera in a blue",
      },
      {
        id: 5,
        url: "/images/plants/image7.jpeg",
        alt: "Aloe Vera in a yellow",
      },
      {
        id: 5,
        url: "/images/plants/image8.png",
        alt: "Aloe Vera in a yellow",
      },
      {
        id: 5,
        url: "/images/plants/image9.png",
        alt: "Aloe Vera in a yellow",
      },
    ] as ProductImage[],
    variants: {
      height: ["Medium", "Large"],
      pot: ["Dark Green", "Light Green"],
    },
    stock: 8,
    tags: ["Office", "Air Purifying", "Beginner Friendly"],
    isFeatured: false,
    isActive: true,
  },
];
