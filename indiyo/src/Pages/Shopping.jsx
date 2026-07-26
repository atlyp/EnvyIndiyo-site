import { useEffect, useState } from "react";
import api from "../../public/merchApi.json";
import { Card } from "../Components/Card";
export const Shopping = () => {
  const [products, setProducts] = useState(null);

  useEffect(() => {
    const getProducts = async () => {
      try {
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
    <div className="grid pt-[6rem] grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9 justify-items-center">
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
