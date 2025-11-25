import { useNavigate } from "react-router-dom";

export const Logo = () => {
  const navigate = useNavigate();
  return <h1 onClick={() => navigate("/")}>CLOTHIFY</h1>;
};
