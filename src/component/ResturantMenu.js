import { useState, useEffect } from "react";
import MENU_DATA from "../utils/MockData";

const RestMenu = () => {
  const [resInfo, setResInfo] = useState(null);

//   useEffect(() => {
//     fetchMenu();
//   }, []);

//  const fetchMenu = async () => {
    
//     const response = await fetch("");
//      const data = await response.json();
//      console.log(data);
// };

  return (
    <div>
      <h1>Hello Restaurant Menu</h1>
      
    </div>
  );
};

export default RestMenu;