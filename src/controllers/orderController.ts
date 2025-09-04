import { Request, Response } from "express";
import Order from "../model/orderModels";
import Cart from "../model/CartModels";
import Product from "../model/productModel"; // Assuming you have this

export const placeOrder = async (req: Request, res: Response) => {
  try {

    // Get all cart items
    const cartItems = await Cart.find();
    if (cartItems.length === 0) {
      return res.status(400).json({ 
        success: false, 
        data: null, 
        message: "Cart is empty" 
      });
    }

    // Calculate total price and validate products exist
    let totalPrice = 0;
    const orderItems = [];

    for (const cartItem of cartItems) {
      for (const product of cartItem.products) {
        const productExists = await Product.findById(product.productId);
        if (!productExists) {
          return res.status(400).json({
            success: false,
            data: null,
            message: `Product with ID ${product.productId} not found`
          });
        }
        
        const itemTotal = productExists.price * product.quantity;
        totalPrice += itemTotal;
        
        orderItems.push({
          productId: product.productId,
          quantity: product.quantity
        });
      }
    }

    // Create the order
    const order = new Order({
      items: orderItems,
      totalPrice: totalPrice
    });

    await order.save();

    // Clear the cart after successful order
    await Cart.deleteMany({});

    res.status(201).json({
      success: true,
      data: order,
      message: "Order placed successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      data: null,
      message: "Failed to place order"
    });
  }
};

export const getAllOrders = async (req: Request, res: Response) => {
  try {
    const orders = await Order.find().populate('items.productId');
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({
      success: false,
      data: null,
      message: "Failed to fetch orders"
    });
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.productId');
    if (!order) {
      return res.status(404).json({
        success: false,
        data: null,
        message: "Order not found"
      });
    }
    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({
      success: false,
      data: null,
      message: "Error fetching order"
    });
  }
};

export const cancelOrder = async (req: Request, res: Response) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        data: null,
        message: "Order not found"
      });
    }
    res.json({
      success: true,
      data: order,
      message: "Order cancelled successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      data: null,
      message: "Failed to cancel order"
    });
  }
};