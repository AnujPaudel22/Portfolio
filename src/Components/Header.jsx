import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Navlinks } from "../Constant/Navlinks";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div w-full>
      <div>
        <div >
          <div className="  bg-black h-screen w-screen overflow-hidden">
            <div >
                <nav className="flex justify-between items-center">
                    <div>
                        <h1 className="text-white text-4xl font-bold p-3">Anuj Paudel</h1>
                    </div>
                    <div>
                         <button onClick={() => setIsOpen(!isOpen)} className=" pr-4 z-50 relative">
                {isOpen ? (
                  <FaTimes className="text-white text-3xl" />
                ) : (
                  <FaBars className="text-white text-3xl" />
                )}
              </button>
              {isOpen &&(
                <ul className="grid place-content-center absolute top-0 left-0 w-full h-screen text-center gap-6">
                    {
                        Navlinks.map((item)=>(
                        <li key={item.id} className="text-4xl font-bold items-center bg-black/60 backdrop-blur-md z-40">
                            <a href={item.link} className="text-white" >{item.name}</a>
                        </li>
                        ))
                    }
                </ul>
              )}
                    </div>
                </nav>
              
            </div>
            <div>
                
             
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
