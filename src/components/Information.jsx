import Rice from "../assets/images/rice.jpg";
import Tomator from "../assets/images/tomator.jpg";
import Goat from "../assets/images/gourd.jpg";

const Information = () => {
  const contant = [
    {
      img: Rice,
      title: "Rice",
      Varieties: " Basmati, Jasmine, and other varieties",
      Soil:" Clay loam, sandy loam, and loamy sand",
      Harvest: "120-150 days after planting",
      
    },
    {
      img: Tomator,
      title: "Tomato",
      Varieties: " Basmati, Jasmine, and other varieties",
      Soil:" Clay loam, sandy loam, and loamy sand",
      Harvest: "120-150 days after planting",
      
      
    },
    {
      img: Goat,
      title: "Goat",
      Varieties: " Basmati, Jasmine, and other varieties",
      Soil:" Clay loam, sandy loam, and loamy sand",
      Harvest: "120-150 days after planting",
      
    },
   
    
  ];
  return (
    <>
      <div className="container information py-4">
        <div className="farming_heading">
          <h2>Copy Information</h2>
        </div>

        <div className="row pt-4 g-4">
          {contant.map((item, index) => (
            <div key={index} className="col-md-6 col-lg-4 col-12">
              <div className="farming_card shadow h-100">
                <div className="farming_img">
                  <img className="img-fluid rounded-3" src={item.img} alt="" />
                </div>
                <div className="farming_content p-3">
                  <h4>{item.title}</h4>
                  <p><strong>Varieties:</strong> {item.Varieties}</p>
                  <p><strong>Soil:</strong> {item.Soil}</p>
                  <p><strong>Harvest:</strong> {item.Harvest}</p>                   
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Information;
