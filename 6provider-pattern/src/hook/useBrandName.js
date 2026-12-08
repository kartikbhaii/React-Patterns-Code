
import { useContext } from "react";
import { BrandContext } from "../context";

const useBrandName = () => {
  return useContext(BrandContext)
}

export default useBrandName;