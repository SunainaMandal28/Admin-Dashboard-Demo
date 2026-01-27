import { Product } from "./models";
import { User } from "./models";
import { connectToDB } from "./utils";

export const fetchUsers = async (q = "", page = 1) => {
  try {
    await connectToDB();

    const ITEM_PER_PAGE = 2;

    const query = q
      ? { username: { $regex: new RegExp(q, "i") } }
      : {};
    const count = await User.countDocuments(query);
    const users = await User.find(query)
      .skip((page - 1) * ITEM_PER_PAGE)
      .limit(ITEM_PER_PAGE);
    return { users, count };
  } catch (err) {
    console.error(err);
    throw new Error("Failed to fetch users!");
  }
};


//Form [id] user
export const fetchUser = async (id) => {
  try {
    connectToDB();
    const user = await User.findById(id);
    return user;
  } catch (err) {
    console.error(err);
    throw new Error("Failed to fetch users!");
  }
};


export const fetchProducts = async (q = "", page = 1) => {
  try {
    await connectToDB();

    const ITEM_PER_PAGE = 2;

    const query = q
      ? { title: { $regex: q, $options: "i" } }
      : {};

    const count = await Product.countDocuments(query);

    const products = await Product.find(query)
      .skip((page - 1) * ITEM_PER_PAGE)
      .limit(ITEM_PER_PAGE);

    return { products, count };
  } catch (err) {
    console.error(err);
    throw new Error("Failed to fetch products!");
  }
};




//Form [id] product
export const fetchProduct = async (id) => {
  try {
    await connectToDB();
    const product = await  product.findById(id)
    return product;
  } catch (err) {
    console.error(err);
    throw new Error("Failed to fetch product!");
  }
};
