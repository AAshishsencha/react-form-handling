import  { useState } from "react";

function Form() {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: ""
  });

  // single handler for all inputs
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  // submit
  function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);
  }

  // reset
  function handleReset() {
    setFormData({
      fname: "",
      lname: "",
      email: ""
    });
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Advanced Form (No Validation)</h2>

      <form onSubmit={handleSubmit}>

        <label>First Name</label><br />
        <input
          type="text"
          name="fname"
          placeholder="Enter first name"
          value={formData.fname}
          onChange={handleChange}
        />
        <br /><br />

        <label>Last Name</label><br />
        <input
          type="text"
          name="lname"
          placeholder="Enter last name"
          value={formData.lname}
          onChange={handleChange}
        />
        <br /><br />

        <label>Email</label><br />
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Submit</button>
        &nbsp;&nbsp;

        <button type="button" onClick={handleReset}>
          Reset
        </button>

      </form>
    </div>
  );
}

export default Form;