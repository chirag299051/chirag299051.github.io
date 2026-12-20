import React, { useState, useRef } from "react";
import { Overlay, Tooltip } from "react-bootstrap";

const Skill = ({ id, img, name }) => {
  const [show, setShow] = useState(false);
  const target = useRef(null);
  return (
    <article
      className="skill"
      ref={target}
      key={id}
      style={{
        display: "inline-block",
        margin: "20px 20px",
        position: "relative",
      }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <img
        src={img}
        className="skillImg"
        style={{ width: "70px", height: "70px", padding: "0px" }}
        alt={name}
      />
      <Overlay target={target.current} show={show} placement="bottom">
        {(props) => (
          <Tooltip positionBottom={10} id="tooltip" {...props}>
            {name}
          </Tooltip>
        )}
      </Overlay>
    </article>
  );
};

export default Skill;
