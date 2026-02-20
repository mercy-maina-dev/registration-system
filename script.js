
const form=document.getElementById('studentForm');
const table=document.getElementById('student table');

form.addEventListener('submit', function(event) {
    event.preventDefault(); 

    
    const name = document.getElementById('name').value;
    const adm = document.getElementById('Adm').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const phone = document.getElementById('phone').value;
    const dob = document.getElementById('dob').value;
    const address = document.getElementById('address').value;
    const course = document.getElementById('Course').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;

    
    const newRow = table.insertRow();
    
    
    newRow.insertCell(0).textContent = name;
    newRow.insertCell(1).textContent = adm;
    newRow.insertCell(2).textContent = email;
    newRow.insertCell(3).textContent = course;
    newRow.insertCell(4).textContent = phone;

});