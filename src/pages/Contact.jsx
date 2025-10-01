import { useState } from "react";
const Contact = () => {
    const [name, setName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [files, setFiles] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(name, lastName, email, phone, message, files);
        if(name && lastName && email && phone){
           setTimeout(() => {
            alert("Form Submitted Successfully");
           }, 2000);
        }else{
            alert("Please fill all the fields");
        }
        setTimeout(() => {
            setName('');
            setLastName('');
            setEmail('');
            setPhone('');
            setMessage('');
            setFiles('');
        }, 1000);
    }
    return (
        <>
            <div className="contact pb-4">
                <div className="container">
                    <div className="contact_heading text-center">
                        <h2>Contact Us</h2>
                    </div>

                    <div className="contact_form">
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="col-md-6 d-flex flex-column">
                                    <label htmlFor="name">Name</label>
                                    <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                                </div>
                                <div className="col-md-6 d-flex flex-column">
                                    <label htmlFor="name">Last Name</label>
                                    <input type="text" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                                </div>
                                
                            </div>
                            <div className="d-flex flex-column">
                                <label htmlFor="email">Email</label>
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
                            </div>
                            <div className="d-flex flex-column">
                                <label htmlFor="phone">Phone</label>
                                <input type="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" />
                            </div>
                            
                            <div className="d-flex flex-column">
                                <label htmlFor="message">Message</label>
                                <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Message (optional)"></textarea>
                            </div>
                            <div className="d-flex flex-column">
                                <label htmlFor="subject">Files</label>
                                <input type="file" value={files} onChange={(e) => setFiles(e.target.value)} placeholder="Subject" />
                            </div>
                            <button className="btn btn-primary">Submit Form</button>
                        </form>
                        </div>
                    </div>
            </div> 
        </>
    )
}

export default Contact
