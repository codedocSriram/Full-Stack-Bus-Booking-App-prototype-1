document.addEventListener("DOMContentLoaded", initialize);
let edit = false;
let editId = null;
// const url =
//   "https://crudcrud.com/api/141df4bc8637427aa1af46c9f56de80d/bookingList"; //CRUD-CRUD Url
const backEndUrl = "http://localhost:3000/api/users";
async function initialize() {
  const bookingList = await getBookings(`${backEndUrl}/all`);
  for (let i = 0; i < bookingList.length; i++) {
    displayBookings(bookingList[i]);
  }
}

const addBooking = userDetails => {
  //POST Method
  console.log(userDetails);
  return axios
    .post(`${backEndUrl}/add`, userDetails)
    .then(res => {
      displayBookings(userDetails);
    })
    .catch(error => {
      return error;
    });
};

const getBookings = url => {
  //GET Method
  return axios
    .get(url)
    .then(res => {
      return res.data;
    })
    .catch(error => {
      return error;
    });
};

const deleteBooking = id => {
  //DELETE method
  axios
    .delete(`${backEndUrl}/delete/${id}`)
    .then(res => {
      console.log(res);
    })
    .catch(error => {
      console.log(error);
    });
};

const editBooking = (id, editedData) => {
  return axios
    .put(`${backEndUrl}/update/${id}`, editedData)
    .then(res => {})
    .catch(error => {
      console.log(error);
    });
};

async function handleFormSubmit(event) {
  event.preventDefault();
  const name = document.querySelector("#username").value;
  const email = document.querySelector("#email").value;
  const phone = document.querySelector("#phone").value;
  const busnumber = document.querySelector("#bus-number").value;
  const userDetails = {
    name,
    email,
    phone,
    busnumber
  };
  if (edit) {
    await editBooking(editId, userDetails);
    const li = document.getElementById(editId);
    console.log(editId);
    li.firstChild.textContent = `${userDetails.name} - ${userDetails.email} - ${userDetails.phone} - ${userDetails.busnumber}`;
    document.querySelector("#submit-btn").value = "Submit";
    document.querySelector("#username").value = "";
    document.querySelector("#email").value = "";
    document.querySelector("#phone").value = "";
    edit = false;
    editId = null;
  } else {
    addBooking(userDetails);
    document.querySelector("#username").value = "";
    document.querySelector("#email").value = "";
    document.querySelector("#phone").value = "";
  }
}

function displayBookings(bookings) {
  console.log(bookings);
  const ul = document.querySelector("ul");
  const li = document.createElement("li");
  li.key = bookings.id;
  li.id = bookings.id;
  li.classList.add("enter");
  li.textContent = `${bookings.name} - ${bookings.email} - ${bookings.phone} - ${bookings.busnumber}`;
  const div = document.createElement("div");
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.className = "delete-btn hover-class";
  deleteButton.addEventListener("click", () => {
    deleteData(li);
  });
  const editButton = document.createElement("button");
  editButton.textContent = "Edit";
  editButton.className = "edit-btn hover-class";
  //adding class for list transition
  editButton.addEventListener("click", () => {
    editData(li);
  });
  div.appendChild(deleteButton);
  div.appendChild(editButton);
  li.appendChild(div);
  ul.appendChild(li);
  //removing class for list transition
  requestAnimationFrame(() => {
    li.classList.remove("enter");
  });
}

function deleteData(li) {
  deleteBooking(li.key);
  //adding and removing class for list transition
  li.classList.add("exit");
  li.addEventListener(
    "transitionend",
    () => {
      li.remove();
    },
    { once: true }
  );
}

async function editData(li) {
  edit = true;
  editId = li.id;
  console.log(editId);
  const bookings = await getBookings(`${backEndUrl}/${editId}`);
  console.log(bookings);
  document.querySelector("#username").value = bookings.name;
  document.querySelector("#email").value = bookings.email;
  document.querySelector("#phone").value = bookings.phone;
  document.querySelector("#bus-number").value = bookings.busnumber;
  document.querySelector("#submit-btn").value = "Update";
}

async function filterData() {
  const filter = document.querySelector("#filter");
  const ul = document.querySelector("ul");
  const bookings = await getBookings(`${backEndUrl}/all`);
  ul.innerHTML = "";
  if (filter.value === "All") {
    for (let i = 0; i < bookings.length; i++) {
      displayBookings(bookings[i]);
    }
  } else {
    const filteredBookings = bookings.filter(data => {
      if (data.busnumber === Number(filter.value)) {
        return data;
      }
    });
    for (let i = 0; i < filteredBookings.length; i++) {
      displayBookings(filteredBookings[i]);
    }
  }
}
