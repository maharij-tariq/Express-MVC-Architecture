
import productModel from "../model/product.js";
import userModel from "../model/model.js";
import Order from "../model/AminDashborad.js";

export const getDashboardStats = async (req, res) => {
  try {
    const products = await productModel.countDocuments();

    const users = await userModel.countDocuments();

    const orders = await Order.countDocuments();

    const totalSales = await Order.aggregate([
      {
        $match: {
          status: { $ne: "cancelled" },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$totalAmount" },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      stats: {
        products,
        users,
        orders,
        totalSales: totalSales[0]?.total || 0,
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
