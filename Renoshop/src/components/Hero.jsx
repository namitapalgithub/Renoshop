import React from "react";

const Hero = () => {
  return (
    <div className="container-fluid bg-black text-light py-5">
      <div className="row pt-5">
        <div className="offset-2 col-md-4">
          <p
            className=" p-0 m-0 text-uppercase fw-bold text-secondary"
            style={{ fontSize: "4rem" }}
          >
            The best
          </p>
          <p
            className="p-0 m-0 text-uppercase fw-bold"
            style={{ fontSize: "4rem" }}
          >
            Woocommerce
          </p>
          <p className="text-secondary p-0 m-0">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <button className="mt-3 btn btn-dark">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
