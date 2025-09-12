// Updated CategoryBox.jsx
import PropTypes from "prop-types";
import queryString from "query-string";
import { useNavigate, useSearchParams } from "react-router-dom";

const CategoryBox = ({ label, icon: Icon, selected, onClick }) => {
  // eslint-disable-next-line no-unused-vars
  const [params, setParams] = useSearchParams();
  const category = params.get("category");

  const navigate = useNavigate();
  
  const handleClick = () => {
    // Call the onClick prop if provided
    if (onClick) {
      onClick();
    }
    
    // 1. Create Query String
    let currentQuery = {};
    
    // Only add category to query if it's being selected (not deselected)
    if (!selected) {
      currentQuery = { category: label };
    }
    
    const url = queryString.stringifyUrl({
      url: "/",
      query: currentQuery,
    });

    // 2. Set query string in url
    navigate(url);
  };
  
  return (
    <div
      onClick={handleClick}
      className={`
        flex flex-col items-center justify-center gap-2 p-3 
        border-b-2 hover:text-sky-800 transition cursor-pointer 
        min-w-[100px] rounded-lg border-transparent
        hover:bg-sky-50 active:scale-95
        ${(selected || category === label) ? 
          "border-b-sky-800 text-sky-800 bg-sky-50 font-semibold" : 
          "text-gray-600 hover:border-b-sky-200"
        }
      `}
    >
      <Icon 
        size={26} 
        className={selected || category === label ? "text-sky-800" : "text-gray-500"} 
      />
      <div className="text-sm font-medium text-center">{label}</div>
    </div>
  );
};

CategoryBox.propTypes = {
  label: PropTypes.string,
  icon: PropTypes.elementType,
  selected: PropTypes.bool,
  onClick: PropTypes.func
};

export default CategoryBox;