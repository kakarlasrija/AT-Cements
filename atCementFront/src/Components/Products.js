import React from "react";
import "./Products.css";
import TextField from "@mui/material/TextField";
import SearchIcon from "@mui/icons-material/Search";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import { useState, useEffect, useCallback, useMemo } from "react";
import { Grid } from "@mui/material";
import { toast } from "react-toastify";
import ProductCard from "./ProductCard";
import { getAllProducts } from "../Services/product-service";

export default function Products() {
  const [query, setQuery] = useState("");

  const [productData, setproductData] = useState({
    content: [],
    totalPages: "",
    totalElements: "",
    pageSize: "",
    lastPage: false,
    pageNumber: "",
  });

  const keys = useMemo(() => {
    return ["categoryName"];
  }, []);

  const getAllProductsData = useCallback(() => {
    getAllProducts(query)
      .then((data) => {
        console.log(data);
        console.log(data.content);
        let userRequestedData = search(data.content);
        setproductData({
          content: [...userRequestedData],
          totalPages: data.totalPages,
          totalElements: data.totalElements,
          pageSize: data.pageSize,
          lastPage: data.lastPage,
          pageNumber: data.pageNumber,
        });
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.response.data.message, {
          position: "bottom-center",
          theme: "colored",
        });
      });
    const search = (data) => {
      return data.filter((item) =>
        keys.some((key) => item[key].includes(query))
      );
    };
  }, [keys, query]);

  useEffect(() => {
    getAllProductsData();
  }, [getAllProductsData, query]);

  return (
    <>
      <div className="Products">
        <div className="searchbox">
          <h2>Cement Bags</h2>
          <div className="searchpanel">
            <h3>
              <SearchIcon color="secondary" fontSize="large" />
            </h3>
            <TextField
              className="searchinput"
              color="secondary"
              size="medium"
              id="outlined-search"
              label="Search with OPC / PPC"
              type="search"
              onChange={(e) => setQuery(e.target.value.toUpperCase())}
            />
          </div>

          <Box className="productsListbox">
            <Paper className="productsPaper" elevation={24}>
              <div className="gridbox">
                <Grid container my={4} spacing={6}>
                  {productData ? (
                    productData.content.map((data, i) => {
                      return <ProductCard data={data} key={i} />;
                    })
                  ) : (
                    <h3>No Products Data yet</h3>
                  )}
                </Grid>
              </div>
            </Paper>
          </Box>
        </div>
      </div>
    </>
  );
}
