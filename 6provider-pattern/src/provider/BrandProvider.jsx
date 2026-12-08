
import { useState } from "react";
import { BrandContext } from "../context";

const BrandProvider = ({children}) => {
    const brandName = "KartikeyBrandName"
  return (
    <>
    <BrandContext.Provider value={{brandName}}>
    {children}
    </BrandContext.Provider>
    </>
  )
}

export default BrandProvider