import AppRoutes from "./routes/AppRoutes";
import { useAuthInit } from "./hooks/useAuthInit";
import Header from "./components/Header";

function App() {
  useAuthInit();

  return (
    <>
      <Header />
      <AppRoutes />
    </>
  );
}

export default App;

// admin@mail.com
// admin123
