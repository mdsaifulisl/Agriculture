
import Rarming from "../assets/images/agriculture.jpg"

import Rarming2 from "../assets/images/agriculture2.jpg"

const FarmingGuides = () => {

    const contant = [
        {
            img: Rarming,
            title: "Organic Farming",
            description: "Organic farming is a farming practice that uses natural methods to grow crops and raise animals. It is based on the principles of sustainable agriculture and is designed to be environmentally friendly.",
        },
        {
            img: Rarming2,
            title: "Final Farming",
            description: "Final Farming is a farming practice that uses natural methods to grow crops and raise animals. It is based on the principles of sustainable agriculture and is designed to be environmentally friendly.",
        },
        {
            img: Rarming2,
            title: "Final Farming",
            description: "Final Farming is a farming practice that uses natural methods to grow crops and raise animals. It is based on the principles of sustainable agriculture and is designed to be environmentally friendly.",
        },
        {
            img: Rarming,
            title: "Final Farming",
            description: "Final Farming is a farming practice that uses natural methods to grow crops and raise animals. It is based on the principles of sustainable agriculture and is designed to be environmentally friendly.",
        },
    ]
  return (
    <>
      <div className="container pt-4 pb-5">
        <div className="farming_heading">
          <h2>Farming Guides</h2>
        </div>

        <div className="row pt-4 g-4">
            {
                contant.map((item, index) => (
                    <div key={index} className="col-md-6 col-12">
                        <div className="farming_card shadow h-100">
                            <div className="farming_img">
                                <img className="img-fluid rounded-3" src={item.img} alt="" />
                            </div>
                            <div className="farming_content p-3">
                                <h4>{item.title}</h4>
                                <p>{item.description}</p>
                                <button>Read More</button>
                            </div>
                        </div>
                    </div>
                ))
            }
        </div>
      </div>
    </>
  );
};

export default FarmingGuides;
