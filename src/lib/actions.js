 "use server"
import {Product} from "./models";
import { revalidatePath } from "next/cache";
import {User} from "./models";
import { connectToDB } from "./utils";
import { redirect } from "next/navigation";
import bcrypt from "bcrypt";
 import { signIn } from "../../auth";

export const addUser = async (formData)=>{
    const {username, email, password, phone, address, isAdmin, isActive} =Object.fromEntries(formData);   
    try{
      connectToDB ();

      const salt = await bcrypt.genSalt(10)
      const hashedPassword = await bcrypt.hash(password, salt)
      const newUser  = new User({
        username, 
        email,
        password: hashedPassword, 
        phone, 
        address, 
        isAdmin, 
        isActive
      });
      await newUser.save();
    }catch(err){
        console.log(err)
        throw new Error("Failed to create User!");
    }
    revalidatePath("/dashboard/users")
    redirect("/dashboard/users")
};


//Product
export const addProduct = async (formData)=>{
    const {title , desc , price, stock, color, size} =Object.fromEntries(formData);  
    try{
      connectToDB ();
      const newProduct = new Product({
        title,
        desc, 
        price, 
        stock, 
        color, 
        size 
      });
     
      await newProduct.save();
    }catch(err){
        console.log(err)
        throw new Error("Failed to create User!");
    }
    revalidatePath("/dashboard/products");
    redirect("/dashboard/products");
};

//delete_User
export const deleteUser = async (formData) => {
  const { id } = Object.fromEntries(formData);

  try {
    await connectToDB();
    await User.findByIdAndDelete(id);
  } catch (err) {
    console.log(err);
    throw new Error("Failed to delete users!");
  }

  revalidatePath("/dashboard/users");
};

//delete_products
export const deleteProduct = async (formData) => {
  const { id } = Object.fromEntries(formData);

  try {
    await connectToDB();
    await Product.findByIdAndDelete(id);
  } catch (err) {
    console.log(err);
    throw new Error("Failed to delete product!");
  }

  revalidatePath("/dashboard/products");
};

// update user
export const updateUser = async (formData) => {
    const { id, username, email, password, phone, address, isAdmin, isActive,} = Object.fromEntries(formData);
  try {
     connectToDB();
    const updateFields = {
      username,
      email,
      password,
      phone,
      address,
      isAdmin: isAdmin === "true",
      isActive: isActive === "true",
    };
    Object.keys(updateFields).forEach(
      (key) =>
        (updateFields[key] === "" || updateFields[key] === undefined) &&
        delete updateFields[key]
    );

    await User.findByIdAndUpdate(id, updateFields);

    revalidatePath("/dashboard/users");
    redirect("/dashboard/users");
  } catch (err) {
    console.error("Failed to update user:", err);
    throw new Error("Failed to update User!");
  }
};


//update Product
export const updateProduct = async (formData) => {
    const { id ,title , desc , price, stock, color, size} = Object.fromEntries(formData);
  try {
     connectToDB();
    const updateFields = {
     id,
     title,
     desc,
     price,
     stock,
     color,
     size
    };
    Object.keys(updateFields).forEach(
      (key) =>
        (updateFields[key] === "" || updateFields[key] === undefined) &&
        delete updateFields[key]
    );

    await Product.findByIdAndUpdate(id, updateFields);

    revalidatePath("/dashboard/product");
    redirect("/dashboard/products");
  } catch (err) {
    throw new Error("Failed to update Product!");
  }
};

//authenticate

// /lib/actions.js
 export const authenticate = async (formData) => {
   const { username, password } = Object.fromEntries(formData);

   const res =  signIn("credentials", {
     redirect: false, 
     username,
     password,
     callbackUrl: "/dashboard",
   });

   if (!res || res.error) {
  
     throw new Error("Invalid username or password");
   }
   redirect("/dashboard");
};
