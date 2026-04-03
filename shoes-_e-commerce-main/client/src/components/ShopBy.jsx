import axios from "axios";
import React, { useEffect, useState } from "react";
import HorSlider from "./HorSlider";

const ShopBy = ({ filter, title }) => {
  const [products, setProducts] = useState([]);   // always array
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/api/filter/${filter}`
        );

        console.log("API Response:", res.data); // check structure once

        if (isMounted) {
          // if backend sends { products: [] }
          if (Array.isArray(res.data.products)) {
            setProducts(res.data.products);
          }
          // if backend sends directly []
          else if (Array.isArray(res.data)) {
            setProducts(res.data);
          }
          // fallback
          else {
            setProducts([]);
          }

          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          console.error("Error while fetching products:", err.message);
          setError(err);
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [filter]);   // very important dependency

  return (
    <>
      <div className="mt-10 mb-2 text-2xl font-semibold">
        {title}
      </div>

      <div className="overflow-x-auto overflow-y-hidden md:max-w-full mb-10 mx-auto relative">

        {loading && <p>Loading...</p>}

        {error && (
          <p className="text-red-500">
            Error while fetching: {error.message}
          </p>
        )}

        {!loading && !error && (
          <div className="flex flex-nowrap space-x-4">
            {products.length > 0 ? (
              products.map((elem) => (
                <HorSlider
                  product={elem}
                  key={elem._id}
                  className="inline-block"
                  home={true}
                />
              ))
            ) : (
              <p>No Products Found</p>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default ShopBy;