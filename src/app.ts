//grab the registration form 
const form = document.getElementById('register-form') as HTMLFormElement

//student type 

  type Student = {
        fullname:string,
        email:string,
        phone:string,
        dob:string,
        gender:string, 
        course:string,
        address:string
    }

    //students array 
    let students = []


//attach event listener to the form 
form.addEventListener('submit', function (event) {
    event.preventDefault()
    //in the event we want to grab all values from input boxes 
    const fullname: string = (document.getElementById('fullname') as HTMLInputElement).value
    const email:string = (document.getElementById('email')  as HTMLInputElement ).value
    const phone:string = (document.getElementById('phone') as HTMLInputElement).value
    const dob:string = (document.getElementById('dob')as HTMLInputElement).value
    const gender:string = (document.getElementById('gender')as HTMLInputElement).value
    const course:string= (document.getElementById('course')as HTMLInputElement).value
    const address:string= (document.getElementById('address') as HTMLInputElement).value

    console.log(`${fullname} ${email}  ${phone} ${dob} ${gender} ${course} ${address}`)

    // save the values into a student object 
    const student:Student = {
        fullname:fullname,
        email:email,
        phone:phone,
        dob:dob,
        gender:gender, 
        course:course,
        address:address
    }

    // save to students array 
    students.push(student)

    //stringify and save to localStorage 

    localStorage.setItem('students',JSON.stringify(students))
    //respond to ui  

    alert("New Student Saved Successfully") 

})//end of submit event 



//Implement a login page 

// link to login from register page 

// if login is successful against the data created in register 
//then open a dashboard page 

