import React from "react";
import { useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export const Carousel = ({ images }) => {
  /* You will need to  use  state to mnage the current image */
  const [currentImg, setCurrentImg] = useState(0);

  /* You will need to hanle the click on left and right button */
  function previous(){
    setCurrentImg(currentImg === 0 ? images.length-1 : currentImg-1);
  }

  function next(){
    setCurrentImg(currentImg === images.length-1 ? 0 : currentImg+1);
  }

  /* You will need to manage the cases when we are on the last image or first image*/

  return (
    <div className="carousel">
      <BsArrowLeftCircleFill onClick={previous} className="arrow arrow-left" />

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={images[currentImg].src} alt={images[currentImg].alt} className="slide" />

      <BsArrowRightCircleFill onClick={next} className="arrow arrow-right" />
    </div>
  );
};
