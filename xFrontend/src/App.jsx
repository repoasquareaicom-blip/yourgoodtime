import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CuriositySection from "./components/CuriositySection";
import SignupForm from "./components/SignupForm";
import MyAccountPage from "./components/MyAccountPage";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  const [account, setAccount] = useState(null);

  const handleSignup = (profile) => {
    setAccount(profile);
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  };

  const handleSignOut = () => {
    setAccount(null);
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  };

  if (account) {
    return <MyAccountPage account={account} onSignOut={handleSignOut} />;
  }

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <CuriositySection />
        <SignupForm onSubmitProfile={handleSignup} />
      </main>
      <Footer />
    </div>
  );
}
