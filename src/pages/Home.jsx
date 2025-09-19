import React, { useEffect, useState } from "react";
import FactCard from "../components/FactCard";
import FactButton from "../components/FactButton";

function Home() {
  const [fact, setFact] = useState("Loading...");

  const fetchFact = async () => {
    try {
      const response = await fetch("https://catfact.ninja/fact");
      const data = await response.json();
      setFact(data.fact);
    } catch (error) {
      setFact("Oops! Couldn’t fetch a fact");
    }
  };

  useEffect(() => {
    fetchFact();
  }, []);

  return (
    <div className="text-center">
      <FactCard fact={fact} />
      <FactButton fetchFact={fetchFact} />
    </div>
  );
}

export default Home;
