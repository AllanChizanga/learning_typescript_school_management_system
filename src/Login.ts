//grab the form 
const loginForm =  document.getElementById('login-form') as HTMLFormElement 

  type Student = {
        fullname:string,
        email:string,
        phone:string,
        dob:string,
        gender:string, 
        course:string,
        address:string
    }
// attach an event listener 
loginForm.addEventListener('submit',(event)=>{
    event.preventDefault() 
    // fetch the students in local storage 
   const studentsJson = localStorage.getItem('students');

   const students: Student[] = studentsJson ? JSON.parse(studentsJson): [] //ternary operator 


// fetch the user login data 
    const email:string = (document.getElementById('email')  as HTMLInputElement ).value
    const phone:string = (document.getElementById('phone') as HTMLInputElement).value


// check if user is available 
students.forEach((student)=>{
    if(student.email==email && student.phone == phone)
    {
               // navigate to dashboard
               window.location.href = "../dashboard.html";
    }

    else{
   //return error message 
    const response = document.getElementById('response')  as HTMLInputElement 
    response.textContent = "Invalid Credentials"  
    response.className = `alert alert-danger` 

    }
})


})

