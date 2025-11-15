import React, { useState } from "react";
import { MdArrowForwardIos } from "react-icons/md";
import { FaChevronDown } from "react-icons/fa";

type AccordianProps = {
  title: string;
  content: string;
  id: string;
};

const Accordian = ({ title, content, id }: AccordianProps) => {
  const [isActive, setIsActive] = useState(false);

  const [activeIndex, setActiveIndex] = useState("-1");

  const handleAccordionClick = (index: string) => {
    setActiveIndex(index === activeIndex ? "-1" : index);
    setIsActive(index !== activeIndex);
  };

  return (
    <div className="accordian-div">
      <React.Fragment key={id}>
        <button
          className="accordian-item"
          onClick={() => handleAccordionClick(id)}
        >
          <p className="accordian-title">{title}</p>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              width: "20%",
              color: "white",
              fontSize: "1.2rem",
              justifyContent: "end",
            }}
          >
            {isActive ? (
              <FaChevronDown style={{ color: "gray" }} />
            ) : (
              <MdArrowForwardIos style={{ color: "gray" }} />
            )}
          </span>
        </button>
        {activeIndex === id && isActive && (
          <div className="accordian-data">
            <p>{content}</p>
          </div>
        )}
      </React.Fragment>
    </div>
  );
};

export default Accordian;
