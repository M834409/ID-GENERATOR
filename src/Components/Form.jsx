
import { useState } from "react";
import Id from "./Id";
import "./id-generater.css";

function Form() {
  const [name, setName] = useState({
    CompanyName: "",
    CompanySlogan: "",
    Name: "",
    Position: "",
    Mobile: "",
    Email: "",
    Website: "",
    Address: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setName((prev) => ({ ...prev, [name]: value }));
  };

  const handleReset = () => {
    setName({
      CompanyName: "",
      CompanySlogan: "",
      Name: "",
      Position: "",
      Mobile: "",
      Email: "",
      Website: "",
      Address: ""
    });
  };

  return (
    <>
      <div className="container">
        <div className="form">
          <h1>Company Details Form</h1>

          <label>Company Name</label>
          <input type="text" name="CompanyName" value={name.CompanyName} onChange={handleChange} />

          <label>Company Slogan</label>
          <input type="text" name="CompanySlogan" value={name.CompanySlogan} onChange={handleChange} />

          <label>Name</label>
          <input type="text" name="Name" value={name.Name} onChange={handleChange} />

          <label>Position</label>
          <input type="text" name="Position" value={name.Position} onChange={handleChange} />

          <label>Mobile</label>
          <input type="text" name="Mobile" value={name.Mobile} onChange={handleChange} />

          <label>Email</label>
          <input type="text" name="Email" value={name.Email} onChange={handleChange} />

          <label>Website</label>
          <input type="text" name="Website" value={name.Website} onChange={handleChange} />

          <label>Address</label>
          <input type="text" name="Address" value={name.Address} onChange={handleChange} />

          <button onClick={handleReset}>Reset</button>
        </div>

        <Id data={name} />
      </div>
    </>
  );
}

export default Form;
