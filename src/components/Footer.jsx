import { Link } from "react-router-dom";
const Footer = () => {
    return (
        <>
            <footer className="py-4">
                <div className="container border-bottom">
                    <div className="row">
                        <div className="col-md-6 col-lg-4 col-12">
                            <div className="footer_card">
                                <h4>Footer</h4>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. In quae repellendus facere voluptatibus harum unde?</p>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4 col-12">
                            <div className="footer_card">
                                <h4>Quick Links</h4>
                                <div className="footer_link">
                                    <Link to="/">Home</Link>
                                    <Link to="/farming-guides">Farming Guides</Link>
                                    <Link to="/information">Crop Details</Link>
                                    <Link to="/contact">Contact</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4 col-12">
                            <div className="footer_card">
                                <h4>Contact Us</h4>
                                <div className="footer_link2">
                                   <p><strong>Address:</strong> 123 Main Street, Anytown, USA</p>
                                   <p><strong>Phone:</strong> (123) 456-7890</p>
                                   <p><strong>Email:</strong> info@example.com</p>
                                </div>
                            </div>
                        </div>
                        

                    </div>
                </div>
            </footer>
            <div className="footer_bottom">
                <div className="container">
                    <div className="row">
                        <div className="col-12 text-center">
                            <p>© 2025 Your Company. All rights reserved.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Footer
