import Order from "../Model/Order";

// Create a new order
export const createOrder = async (req, res) => {
  try {
    const {
      orderId,
      state,
      amount,
      expireAt,
      metaInfo,
      paymentDetails
    } = req.body;

    // Prevent duplicate orderId
    const existingOrder = await Order.findOne({ orderId });
    if (existingOrder) {
      return res.status(400).json({ success: false, message: "Order already exists" });
    }

    const newOrder = new Order({
      orderId,
      state,
      amount,
      expireAt,
      metaInfo,
      paymentDetails
    });

    await newOrder.save();

    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: newOrder
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
