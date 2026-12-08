import { useTheme } from "./hook/useTheme"
import useBrandName from "./hook/useBrandName";

function App() {
  const {theme, toggleTheme}  = useTheme();
  const { brandName } = useBrandName();

  return (
   <div style={{
    backgroundColor: theme ? '#fff' : '#000',
    color: theme ? '#000' : '#fff',
    height: '100vh',
   }}>
    <h1 style={{
      color: theme ? '#000' : '#fff',
    }}>
      Hello
    </h1>
    <button onClick={toggleTheme}>toggle theme</button>

    <h1>{brandName}</h1>

   </div>
  )
}

export default App
