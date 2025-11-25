import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  sizes: string[];
  colors: string[];
  isNew?: boolean;
  isSale?: boolean;
}

export const Collections = () => {
  return (
    <>
      <h1>Collections</h1>
    </>
  )
};
