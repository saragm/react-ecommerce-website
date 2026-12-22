import { createContext, useState } from "react"

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(localStorage.getItem("currentUserEmail") ? {email: localStorage.getItem("currentUserEmail")} : null);

  // Store the data information in the local storage
  function signUp(email, password){
    // Getting the existing users in local storage or generating an empty array if it doesn't exists
    const users = JSON.parse(localStorage.getItem('users') || "[]");

    console.log(users);
    if(users.find(u => u.email === email)){ // The find function allows us to find a match inside an array
      return { success: false, error: "Email already exists" };
    }
    const newUser = {email, password}; 
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUserEmail", email);

    setUser({ email });

    return { success: true };
  }

  function login(email, password){
    const users = JSON.parse(localStorage.getItem('users') || "[]");

    console.log(users);

    // check that the email exists and that the password matches what is saved
    const user = users.find(u => u.email === email && u.password === password);

    console.log(user);

    if(!user){
      return { success: false, error: "User credentials are incorrect or user does not exist" }
    }

    localStorage.setItem("currentUserEmail", email);
    setUser({ email });

    return { success: true };

  }

  function logout(){
    // remove the item from local storage and set the user to null
    localStorage.removeItem("currentUserEmail");
    setUser(null);
  }

  return <AuthContext.Provider value={{ signUp, user, logout, login }}>{children}</AuthContext.Provider>;
}
