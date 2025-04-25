import React from 'react'
import { useNavigate } from 'react-router-dom'
// import LeftArrow from "../../src/assets/LeftArrow.svg";
import { FaRegArrowAltCircleLeft } from "react-icons/fa";

const PagePath = ({ text ,path, onClick }) => {
    const navigate = useNavigate()

      const handleClick = () => {
        if (onClick) {
          onClick(); // Execute custom function if provided
        } else if (path) {
          navigate(path);
        }
      };
      
      return (
         <div className="flex justify-start p-6 gap-5 bg-white shadow-xs rounded-sm text-center items-center">
           {path ? <   FaRegArrowAltCircleLeft className="scale-150" onClick={handleClick}/> : null}
            <h2 onClick={handleClick} className="text-xl font-semibold">{text}</h2>
        </div>
      )
}

export default PagePath

// import React from 'react'
// import { useNavigate } from 'react-router-dom'
// import LeftArrow from "../../src/assets/LeftArrow.svg";

// const PathPage = ({ text ,path, onClick }) => {
//   const navigate = useNavigate()

//   const handleClick = () => {
//     if (onClick) {
//       onClick(); // Execute custom function if provided
//     } else if (path) {
//       navigate(path);
//     }
//   };
  
//   return (
//     <div>
//         <div className="heading flex sm:gap-8 gap-4 items-center my-3 sm:my-6  ">
//         { path ?  (
//         <img 
//         onClick={handleClick}
//         // onClick={()=>navigate(path)} 
//         src={LeftArrow} alt=""
//          className="sm:size-10 size-5 font-bold cursor-pointer" /> 
//         ) : null}
//          <h1 className="sm:text-2xl text-xl font-[700]"
//          onClick={handleClick}
//          >{text}</h1>
//     </div>
//     </div>
//   )
// }

// export default PathPage


