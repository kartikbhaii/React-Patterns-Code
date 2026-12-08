// all the context i'll create should be in one file here only. instead of creating multiple file with their
// specific names. also importing will be easy because we'll import from 1 file only. so its good as a professional developer.

import { createContext } from "react";

const ThemeContext = createContext()
const BrandContext = createContext()

export {ThemeContext, BrandContext};
