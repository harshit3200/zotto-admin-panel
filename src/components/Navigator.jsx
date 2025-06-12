import { useNavigate } from "react-router-dom";
import LeftArrow from "../assets/LeftArrow.svg"

const Navigator = ({to, title}) => {
    const navigate = useNavigate();
  return (
    <div className="heading flex gap-4 items-center bg-white py-4 px-4">
      <img
        onClick={() => navigate(to)}
        src={LeftArrow}
        alt=""
        className="size-8  font-bold cursor-pointer"
      />
      <h1 className="text-2xl my-4 font-medium">{title}</h1>
    </div>
  );
};


export default Navigator; 