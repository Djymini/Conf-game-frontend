import "./App.css";
import { Footer } from "./core/footer/components/Footer";
import { Header } from "./core/header/components/Header/Header";

function App() {
  return (
    <>
      <Header authenticated={false} />
      <Footer />
    </>
  );
}

export default App;
