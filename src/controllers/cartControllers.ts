import { Request, Response } from "express";
import Cart from "../model/CartModels";

export const addToCart = async (req: Request, res: Response) => {
  try {
    const cart = new Cart(req.body);
    await cart.save();
    res.status(201).json({ success: true, data: cart, message: "Item added to cart" });
  } catch (error) {
    res.status(500).json({ success: false, data: null, message: "Failed to add item to cart" });
  }
};

export const getAllCarts = async (req: Request, res: Response) => {
  try {
    const carts = await Cart.find();
    res.json({ success: true, data: carts });
  } catch (error) {
    res.status(500).json({ success: false, data: null, message: "Failed to fetch carts" });
  }
};

export const getCartById = async (req: Request, res: Response) => {
  try {
    const cart = await Cart.findById(req.params.id);
    if (!cart) return res.status(404).json({ success: false, data: null, message: "Cart not found" });
    res.json({ success: true, data: cart });
  } catch (error) {
    res.status(500).json({ success: false, data: null, message: "Error fetching cart" });
  }
};

export const updateCart = async (req: Request, res: Response) => {
  try {
    const cart = await Cart.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!cart) return res.status(404).json({ success: false, data: null, message: "Cart not found" });
    res.json({ success: true, data: cart, message: "Cart updated" });
  } catch (error) {
    res.status(500).json({ success: false, data: null, message: "Failed to update cart" });
  }
};

export const deleteCart = async (req: Request, res: Response) => {
  try {
    const cart = await Cart.findByIdAndDelete(req.params.id);
    if (!cart) return res.status(404).json({ success: false, data: null, message: "Cart not found" });
    res.json({ success: true, data: cart, message: "Cart deleted" });
  } catch (error) {
    res.status(500).json({ success: false, data: null, message: "Failed to delete cart" });
  }
};
