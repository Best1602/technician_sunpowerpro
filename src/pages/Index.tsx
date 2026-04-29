import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Home from "./Home";
import { AppShell } from "@/components/AppShell";

const Index = () => {
  const navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem("solar.linked")) {
      navigate("/onboarding", { replace: true });
    }
  }, [navigate]);

  return (
    <AppShell>
      <Home />
    </AppShell>
  );
};

export default Index;
