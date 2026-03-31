import './Form.css'

import  { useState } from 'react'

function Form() {

const [formData , setFormData] = useState({
    name1:'',
    dob:'',
    email:'',
    number: ''

})



function handleChange(e){
  const {name , value} = e.target;

  setFormData({
    ...formData , [name] : value
  })


}

function submit(e){
      e.preventDefault();
      console.log(formData)
}


function reseat(){
  setFormData({
    name1: '',
    dob: '',
    email: '',
    number: ''
  });
}


  return (
    <div className="form-container">
        <form onSubmit={submit}>

<label htmlFor="name">Name:</label>
<input type="text" placeholder='Enter Your Name' id='name'
name='name1'
 value={formData.name1}   onChange={handleChange}
 
 />

<label htmlFor="dob">Date of Birth :</label>
<input type="date" id='dob' value={formData.dob} name='dob'
 placeholder='Date of Birth' 
 onChange={handleChange}
/> 

<label htmlFor="email">E-mail :</label>
<input type="text" placeholder='Enter mail' id='email'  name='email'
value={formData.email}   onChange={handleChange}
/>  


<label htmlFor="number">Moblie Number :</label>
<input type="number" id='number' placeholder='Enter Mobile Number' 
name='number'
value={formData.number}    onChange={handleChange}
/>
<div className="button-group">
  <button type="submit">Submit</button>
  <button type="button" onClick={reseat}>Reset Form</button>
</div>
        </form>
    </div>
  )
}

export default Form



// import  { useState } from 'react'

// function Form() {

//   const [data , setdata] = useState({
//     name1:"",
//     email:"",
//     age:""
//   })

//   function handle(e){
//     const {value , name} = e.target
//       setdata({
//     ...data,[name]:value
//   })
//   }





// function submit(e){
//   e.preventDefault();
//        console.log(data)
// }

//   return (
//     <div>

// <form onSubmit={submit}>
//   <label htmlFor="name">Name</label>
//   <input type="text" id='name' name='name1' 
//   value={data.name1}
//   onChange={handle}
//   />
// <br />

//   <label htmlFor="email">Email:</label>
//   <input type="text" id='email' name='email'
//   value={data.email}
//   onChange={handle}
//   />
// <br />

//   <label htmlFor="age">Age</label>
//   <input type="number" id='age' name='age'
//   value={data.age}
//   onChange={handle}
//   />
// <br />
//   <button>Submit</button>
// </form>

//     </div>
//   )
// }

// export default Form
