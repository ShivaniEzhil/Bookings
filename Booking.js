const userName = document.getElementById("username");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const carType = document.getElementById("carType");
const bookBtn = document.getElementById("busBooking");
const ul = document.getElementById("ulBooking");

let editId = null;
const filterCar = document.getElementById("filterCar");
filterCar.addEventListener("change", () => {
    const selectedCar = filterCar.value;

    // const ul = document.getElementById("ulBooking");
    const li = ul.querySelectorAll("li");
    li.forEach((item) => {
        if (selectedCar === "All") {
            item.style.display = "list-item";
        }
        else if (item.dataset.carType === selectedCar) {
            item.style.display = "list-item";
        }
        else {
            item.style.display = "none";
        }
    });
});


function getBookings(){
    axios.get("https://ca5a3896268ec21b55fd.free.beeceptor.com/api/busBooking")
    .then((result)=>{
        console.log(result.data);
        console.log(Array.isArray(result.data));

        ul.innerHTML = "";
        result.data.forEach((booking)=>{
            displayBooking(booking);
        });
    })
    .catch((error)=>{
        console.log(error);
    })
}


function displayBooking(booking){
    const li = document.createElement("li");

    li.dataset.id = booking.id;
    li.dataset.cartype = booking.cartype;

    li.textContent = ` ${booking.username} ${booking.email} ${booking.phone} ${booking.cartype}`;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.type = "button";
    deleteBtn.className = "deleteBtn";
    deleteBtn.addEventListener("click", ()=>{
        axios.delete(`https://ca5a3896268ec21b55fd.free.beeceptor.com/api/busBooking/${booking.id}`)
        .then(()=>{
            li.remove();
        })
        .catch((error)=>{
            console.log(error)
        })
    })

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.type = "button";
    editBtn.className = "editBtn";
    editBtn.addEventListener("click", ()=>{
        editId = booking.id;

        userName.value = booking.username;
        emailInput.value = booking.email;
        phoneInput.value = booking.phone;
        carType.value = booking.cartype;
    })
    li.appendChild(deleteBtn);
    li.appendChild(editBtn);

    ul.appendChild(li);
}

function busBooking(){
    bookBtn.addEventListener('click', (event)=>{
        event.preventDefault();
        const details = {
            username: userName.value,
            email: emailInput.value,
            phone: phoneInput.value,
            cartype: carType.value
        };

        if(editId !== null){
            axios.put(`https://ca5a3896268ec21b55fd.free.beeceptor.com/api/busBooking/${editId}`, details)
            .then((result)=>{
                console.log(result.data);
                getBookings();
                resetForm();
            })
            .catch((error)=>{
                console.log(error);
            });
        }
        else{
            axios.post("https://ca5a3896268ec21b55fd.free.beeceptor.com/api/busBooking", details)
            .then((result)=>{
                console.log(result.data);
                getBookings();
                resetForm();
            })
            .catch((error)=>{
                console.log(error);
            })
        }
    });
}
    
function resetForm(){
    userName.value = "";
    emailInput.value = "";
    phoneInput.value = "";
    carType.value = "";

    editLi = null;
    editId = null;
}

busBooking();
getBookings();