import { useForm } from "react-hook-form";
import { AuthContext } from "./AuthContext";
import { useContext } from "react";

export default function SignUpForm() {
  
  const {user, login} = useContext(AuthContext); 


  const {register, handleSubmit, formState: {errors}} = useForm(); 

  const handleFormSubmit = (data) => {
    // alert(`${data.password} and ${data.email}`);
    login(data.name, data.email);
  }

  return (
    <>
      <br />
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <label htmlFor="Name">Name:</label>
        <input type="text" id="Name" {...register("name", {required: "Name is required"})} />
        {errors.name && <p>Name is required</p>}
        <div></div>
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" {...register("email", {required: "Email is required"})} />
        {errors.email && <p>{errors.email.message}</p>}
        <div></div>
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" {...register("password", {
          minLength: {
            value: 4, 
            message: "Password must at least 4 characters"
          },
          maxLength: {
            value: 12, 
            message: "Password must at most 12 characters"
          },
        })} />
        <div></div>
        <button type="submit">Submit</button>
      </form>
      {user.isAuth && <p style={{color:"green"}}>User is Signed In</p>}

    </>
  );
}