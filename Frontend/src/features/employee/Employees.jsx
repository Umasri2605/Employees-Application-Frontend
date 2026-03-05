import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Employees() {
    const[employees,SetEmployess]=useState([]);
    const token=localStorage.getItem("token")
    const[form,SetForm]=useState({
        name:"",
        username:"",
        email:"",
        city:"",
        company:"",
    });

    const loadEmployees=async()=>{
      try{
        const res=await fetch("http://localhost:3000/employee/",{
            headers:{
                Authorization:`Bearer ${token}`
            }
        });
         const data= await res.json();
         SetEmployess(data);
    } catch(err){
        console.log(err.message)
    }
    }
      useEffect(()=>{
        loadEmployees();
      },[]);

      const handleChange=(e)=>{
        SetForm({...form,[e.target.name]:e.target.value });
      }

      const addEmployee=async(e)=>{
        e.preventDefault();
         const newEmployee={
            name:form.name,
            username:form.username,
            email:form.email,
            address:{city:form.city},
            company:{name:form.company},
         }
         try{
            await fetch("http://localhost:3000/employee/add",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                    Authorization:`Bearer ${token}`
                },
                body:JSON.stringify(newEmployee)
            });
            console.log(newEmployee);

              SetForm({
                name:'',
                username:"",
                email:"",
                city:"",
                company:"",
              });
              alert("Employee Added")
              loadEmployees();
         } catch(err){
            console.log(err.message);
         }
      };

       const deleteEmployee=async(id)=>{
            try{
                await fetch(`http://localhost:3000/employee/${id}`,{
                    method:"DELETE",
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                });
                alert("Employee Delted");
                loadEmployees();
            } catch(err){
                console.log(err.message)
            }
       }
  return (
    <div className='container mt-4'>
        <div className='card shadow-sm mb-4'>
           <div className='card-body'>
            <h3> Add Employee</h3>
             <form className='row gap-3' onSubmit={addEmployee}>
             <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                name="username"
                placeholder="Username"
                value={form.username}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-2">
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                name="company"
                placeholder="Company"
                value={form.company}
                onChange={handleChange}
              />
            </div>
            <div className='col-md-4'>
                <button className='btn btn-primary' type="submit">Add</button>
            </div>
             </form>
           </div>
        </div>
        <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="mb-3">Employees List</h4>

          <div className="table-responsive">
            <table className="table table-bordered table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>City</th>
                  <th>Company</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {employees.length > 0 ? (
                  employees.map((emp, index) => (
                    <tr key={emp._id}>
                      <td>{index + 1}</td>
                      <td>{emp.name}</td>
                      <td>{emp.username}</td>
                      <td>{emp.email}</td>
                      <td>{emp.address?.city}</td>
                      <td>{emp.company?.name}</td>
                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteEmployee(emp._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center">
                      No Employees Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Employees
