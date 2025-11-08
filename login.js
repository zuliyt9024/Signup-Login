function login(userName, password) {
  let users = ["Alice", "Bob", "Charlie"];

  if (!users.includes(userName)) {
    return "User Not Found, Please Signup";
  } else if (password !== "Emp@123") {
    return "Wrong Password....";
  } else {
    return "Login Successful...";
  }
}


console.log(login("Alice", "Emp@123"));  
console.log(login("David", "Emp@123")); 
console.log(login("Bob", "WrongPass"));  
