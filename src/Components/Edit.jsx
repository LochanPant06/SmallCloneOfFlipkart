import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductContext } from "../Utils/Context";
import { useState, useContext } from "react";
function Edit() {
  const [products, setproducts] = useContext(ProductContext);
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setproduct] = useState({
    title: "",
    description: "",
    image: "",
    price: "",
    category: "",
  });

  const ChangeHandler = (e) => {
    // console.log(e.target.name, e.target.value);
    setproduct({ ...product, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    setproduct(products.filter((p) => p.id == id)[0]);
  }, [id]);
  console.log(product);
  const pi = products.findIndex((p) => p.id == id);

  const copyData = [...products];
  copyData[pi] = { ...products[pi], ...product };

  console.log(product, pi);
  console.log(copyData);

  const AddProductHandler = (e) => {
    e.preventDefault();

    if (
      product.title.trim().length < 5 ||
      product.image.trim().length < 5 ||
      product.category.trim().length < 5 ||
      product.price.trim().length < 1 ||
      product.description.trim().length < 5
    ) {
      alert("Each and every input must have atleast 4 characters");
      // return;

      // return use karke data feed nahi hoga
    }

    // const newproduct = {
    //   id: nanoid(),
    //   title,
    //   image,
    //   category,
    //   price,
    //   description,
    // };

    // setproducts([...products, product]);

    // **MY LOGIC**

    // setproducts((previous) => {
    //   return [...previous, product];
    //   localStorage.setItem('peoducts',JSON.stringify(products));
    //   console.log(products);
    //   navigate('/')
    // });

    console.log(products);

    //  ye karne se product local storage mai save ho raha hai
    setproducts(copyData);
    localStorage.setItem("products", JSON.stringify(copyData));

    navigate(-1);
  };
  return (
    <div>
      <form
        onSubmit={AddProductHandler}
        className="flex flex-col items-center p-[5%] w-screen h-screen"
      >
        <h1 className="mb-5 w-1/2 text-3xl">Edit Product</h1>
        <input
          type="url"
          placeholder="image link"
          className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
          name="image"
          onChange={ChangeHandler}
          value={product && product.image}
        />
        <input
          type="text"
          placeholder="title"
          className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
          name="product"
          onChange={ChangeHandler}
          value={product && product.title}
        />
        <div className="w-1/2 flex justify-between">
          <input
            type="text"
            placeholder="category"
            className="text-1xl bg-zinc-100 rounded p-3 w-[48%] mb-3"
            name="category"
            onChange={ChangeHandler}
            value={product && product.category}
          />
          <input
            type="number"
            placeholder="price"
            className="text-1xl bg-zinc-100 rounded p-3 w-[48%]  mb-3"
            name="price"
            onChange={ChangeHandler}
            value={product && product.price}
          />
        </div>
        <textarea
          className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
          placeholder="enter product description here .. "
          name="description"
          onChange={ChangeHandler}
          value={product && product.description}
        ></textarea>

        <div className="w-1/2">
          <button className="self-start py-3 px-5 border rounded border-blue-200 text-blue-300">
            Add New Product
          </button>
        </div>
      </form>
    </div>
  );
}

export default Edit;



// npm i react-tostify badya notification deta hai 