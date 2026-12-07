import { useTheme } from "./hook/useTheme"

function App() {
  const {theme, toggleTheme}  = useTheme();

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
   </div>
  )
}

export default App
