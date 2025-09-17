// src/services/apiService.ts
import Jacket from "../../assets/images/jacket.svg";
import JacketTwo from "../../assets/images/jacketSecond.svg";
import Shoe from "../../assets/images/productOne.svg";
import Ps from "../../assets/images/ps.svg";
import Shirt from '../../assets/images/shirt.svg';
import SuitOne from "../../assets/images/suitOne.svg";
import SuitTwo from "../../assets/images/suitTwo.svg";
import Woman from "../../assets/images/woman.svg";

// Types define karna achha practice hai
export type Product = {
  id: number;
  heading: string;
  subHeading: string;
  price: string;
  cancelPrice: string;
  discount: string;
  rating: number;
  Img: any;
};

// Dummy data (filhal)
const dummyProducts: Product[] = [
  {
    id: 1,
    heading: "HRX by Hrithik Roshan",
    subHeading: "Stylish, durable, and comfy shoes.",
    price: "₹2499",
    cancelPrice: "₹4999",
    discount: "50%Off",
    rating: 4,
    Img: Shoe,
  },
  {
    id: 2,
    heading: "Women Printed Kurta",
    subHeading:
      "Soft, breathable fabric with durable stitching for all-day comfort",
    price: "₹1500",
    cancelPrice: "₹2499",
    discount: "40%Off",
    rating: 3,
    Img: Woman,
  },
  {
    id: 3,
    heading: "Mens Starry",
    subHeading:
      "Mens Starry Sky Printed Shirt 100% Cotton Fabric",
    price: "₹399",
    cancelPrice: "₹1199",
    discount: "70%Off",
    rating: 4,
    Img: Shirt,
  },
  {
    id: 4,
    heading: "Black Jacket",
    subHeading:
      "This warm and comfortable jacket is great for learni...",
    price: "₹399",
    cancelPrice: "₹1199",
    discount: "70%Off",
    rating: 4,
    Img: Jacket,
  },
  {
    id: 5,
    heading: "Flare Dress",
    subHeading:
      "Antheaa Black & Rust Orange Floral Print Tiered Midi F...",
    price: "₹1,990",
    cancelPrice: "₹1199",
    discount: "70%Off",
    rating: 4,
    Img: SuitOne,
  },
  {
    id: 6,
    heading: "Sony PS4",
    subHeading:
      "Sony PS4 Console, 1TB Slim with 3 Games: Gran Turis...",
    price: "₹1,990",
    cancelPrice: "₹1199",
    discount: "70%Off",
    rating: 4,
    Img: Ps,
  },
  {
    id: 7,
    heading: "Black Winter...",
    subHeading:
      "Autumn And Winter Casual cotton-padded jacket...",
    price: "₹499",
    cancelPrice: "₹1199",
    discount: "70%Off",
    rating: 4,
    Img: JacketTwo,
  },
   {
    id: 8,
    heading: "Pink Embroide...",
    subHeading:
      "EARTHEN Rose Pink Embroidered Tiered Max...",
    price: "₹1,900",
    cancelPrice: "₹1199",
    discount: "70%Off",
    rating: 4,
    Img: SuitTwo,
  },
];

// 👇 API service function
export const fetchProductsFromApi = async (): Promise<Product[]> => {
  // agar real API hota to fetch/axios use karte
  // const response = await fetch("https://example.com/products");
  // return response.json();

  return new Promise((resolve) => {
    setTimeout(() => resolve(dummyProducts), 1500);
  });
};
