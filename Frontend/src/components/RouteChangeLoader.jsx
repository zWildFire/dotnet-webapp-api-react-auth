import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { LifeLine } from "react-loading-indicators";

export default function RouteChangeLoader() {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    // Simulate loading time; 
    const timer = setTimeout(() => setLoading(false), 600); // adjust as needed
    return () => clearTimeout(timer);
  }, [location]);

  if (!loading) return null;

  return (
    <div style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(255,255,255,0.7)",
      zIndex: 9999,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <LifeLine color="#32cd32" size="large" text="Loading..." textColor="#32cd32" />
    </div>
  );
}