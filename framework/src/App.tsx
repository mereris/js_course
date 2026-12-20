import { useEffect } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { LoginCard } from "./components/LoginCard";
import { Snowfall } from "./components/Snowfall";
import { useAuthStore } from "./store/authStore";

export default function App() {
  const restore = useAuthStore((state) => state.restore);

  useEffect(() => {
    restore();
  }, [restore]);

  return (
    <>
      <Header />
      <main className="main">
        <LoginCard />
      </main>
      <Footer />
      <Snowfall />
    </>
  );
}
