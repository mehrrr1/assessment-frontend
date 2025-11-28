import React from "react";
import { useForm } from "react-hook-form";

export default function AddProduct() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    console.log("Product submitted:", data); // show in console
    alert("Product added!"); // popup message
    reset(); // clear form
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-200">
      <form
        className="bg-white p-6 rounded-lg shadow-md w-96 space-y-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h2 className="text-xl font-semibold text-center">Add Product</h2>

        <input
          placeholder="Product Name"
          className="w-full border p-2 rounded"
          {...register("name")}
        />

        <input
          placeholder="Image URL"
          className="w-full border p-2 rounded"
          {...register("image")}
        />

        <input
          type="number"
          placeholder="Price"
          className="w-full border p-2 rounded"
          {...register("price")}
        />

        <input
          placeholder="Category"
          className="w-full border p-2 rounded"
          {...register("category")}
        />

        <button className="w-full bg-indigo-600 hover:bg-blue-400 text-white py-2 rounded">
          Add Product
        </button>
      </form>
    </div>
  );
}
