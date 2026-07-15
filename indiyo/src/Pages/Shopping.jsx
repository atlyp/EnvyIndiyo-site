import { useEffect, useState } from "react";
import api from "../../public/merchApi.json";
import { Card } from "../Components/Card";
// console.log(api[0].data);
export const Shopping = () => {
  const [products, setProducts] = useState(null);

  useEffect(() => {
    const getProducts = async () => {
      try {
        // const resp = await fetch("https://dummyjson.com/products");

        // const data = await resp.json();
        // console.log(data.products);
        // setProducts(data.products);
        console.log("in here");
        const resp = await fetch("../../public/merchApi.json");
        const data = await resp.json();
        console.log(data);
        setProducts(api[0].data);
        // my personal products
      } catch (e) {
        console.log(e);
      }
    };
    getProducts();
  }, []);
  console.log(products);
  return (
    <div className="pt-[6rem] grid auto-cols-auto gap-9 justify-items-center  auto-rows-auto ">
      {products &&
        products.map((item) => {
          return (
            <>
              <Card
                title={item.title}
                price={item.price}
                availability={item.instock}
                imgPath={item.image}
              />
            </>
          );
        })}
    </div>
  );
};
