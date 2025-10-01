import React from "react";
import Information from "../components/Information";

const CopyInformation = () => {
  return (
    <>
      <div className="copy_information">
        <div className="container">
          <div className="copy_heading">
            <h2>Copy Information</h2>
            <p>
              {" "}
              Copy Information is a platform that provides information about the
              agricultural sector. It is a one-stop-shop for farmers,
              agricultural professionals, and policymakers to access information
              about agricultural practices, policies, and trends.
            </p>
          </div>
        </div>
      </div>
      <div className="">
        <Information />
      </div>
    </>
  );
};

export default CopyInformation;
