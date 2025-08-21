import { RequestHandler } from "express";
import { getProductsCollection } from "../lib/mongodb";

// Get products by category
export const getProductsByCategory: RequestHandler = async (req, res) => {
  try {
    const { category } = req.params;
    const collection = await getProductsCollection();
    const products = await collection.find({ category: category }).toArray();

    res.json({
      success: true,
      data: products,
      count: products.length,
      category: category
    });
  } catch (error) {
    console.error('Error fetching products by category:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch products by category',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
