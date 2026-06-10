var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailAddressInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var selectGroupInput = document.getElementById("selectedGroup");
var descriptionInput = document.getElementById("description");
var favCheckboxInput = document.getElementById("favorite");
var emgCheckboxInput = document.getElementById("emergency");
var btnCancelInput = document.getElementById("btnCancel");
var btnSaveInput = document.getElementById("btnSaveContact");
var photoImageInput = document.getElementById("photoImage");
var previewImage = document.getElementById("previewImage");
var defaultIcon = document.getElementById("defaultIcon");
var nameLetter = document.getElementById("nameLetter");
var totalContact = document.getElementById("totalContact");
var favTotal = document.getElementById("favTotal");
var emrgTotal = document.getElementById("emrgTotal");


contactList = [];
var editIndex = -1 ;






if(JSON.parse(localStorage.getItem("allContacts"))){
    contactList = JSON.parse(localStorage.getItem("allContacts"));
    displayContact(contactList);
}
// else contantlist []

function addContact() {

  
    if (fullNameInput.value.trim() === "") {
        Swal.fire({
            icon: 'error',
            title: 'Missing Name',
            text: 'Please enter a name for the contact!',
            confirmButtonColor: '#6c63ff',
        });
        return;
    }

    if (phoneNumberInput.value.trim() === "") {
        Swal.fire({
            icon: 'error',
            title: 'Missing Phone Number',
            text: 'Please enter a phone number!',
            confirmButtonColor: '#6c63ff',
        });
        return;
    }

   
    var contact = {
        name: fullNameInput.value,
        tel: phoneNumberInput.value,
        email: emailAddressInput.value,
        address: addressInput.value,
        choice: selectGroupInput.value,
        description: descriptionInput.value,
        isFavorite: favCheckboxInput.checked,
        isEmergecy: emgCheckboxInput.checked,
        photo: photoImageInput.files[0] ? previewImage.src : null
    };

    if (editIndex === -1) {
        contactList.push(contact);
    } else {
        contactList[editIndex] = contact;
        editIndex = -1;
    }

    Swal.fire({
        icon: 'success',
        title: 'Contact Saved',
        text: 'The contact has been added successfully',
        showConfirmButton: false,
        timer: 2000
    });


const modalElement = document.getElementById('exampleModal');
  const modalInstance = bootstrap.Modal.getInstance(modalElement);
  modalInstance.hide();

// onload

    localStorage.setItem("allContacts", JSON.stringify(contactList));
    displayContact(contactList);
    calcTotal();
    calcFavTotal();
    calcEmrgTotal();
    clearForm();
}


function toggleFavorite(index) {
  contactList[index].isFavorite = !contactList[index].isFavorite;

  localStorage.setItem("allContacts", JSON.stringify(contactList));
  displayContact(contactList);
  calcFavTotal();
  displayFavorites();
}


function toggleEmergecy(index) {
  contactList[index].isEmergecy = !contactList[index].isEmergecy;

  localStorage.setItem("allContacts", JSON.stringify(contactList));
  displayContact(contactList);
  calcEmrgTotal();
  displayEmrgency();
}


function editContact(index) {

  editIndex = index;

  fullNameInput.value    = contactList[index].name;
  phoneNumberInput.value   = contactList[index].tel;
  emailAddressInput.value   = contactList[index].email;
  addressInput.value = contactList[index].address;
  selectGroupInput.value = contactList[index].choice;
  descriptionInput.value = contactList[index].description;
  favCheckboxInput.checked = contactList[index].isFavorite;
  emgCheckboxInput.checked = contactList[index].isEmergecy;

if (contactList[index].photo) {
    previewImage.src = contactList[index].photo;
    previewImage.classList.remove("d-none");
    defaultIcon.classList.add("d-none");
    nameLetter.classList.add("d-none");
} else {
    previewImage.classList.add("d-none");
    defaultIcon.classList.add("d-none");
nameLetter.classList.remove("d-none");
nameLetter.innerText = contactList[index].name[0].toUpperCase();
}


  var modal = new bootstrap.Modal(document.getElementById('exampleModal'));
modal.show();

  if (contactList[index].type === "emergency") {
    emergencyInput.checked = true;
    favoriteInput.checked = false;
  } else {
    favoriteInput.checked = true;
    emergencyInput.checked = false;
  }

//   clearForm();
 

}

  



function clearForm (){
 fullNameInput.value='';
 phoneNumberInput.value='';
 emailAddressInput.value='';
 addressInput.value='';
 selectGroupInput.value='';
 descriptionInput.value='';
 favCheckboxInput.checked = false;
 emgCheckboxInput.checked = false;
 photoImageInput.value = "";
 previewImage.src = "";
 defaultIcon.classList.remove("d-none");
 previewImage.classList.add("d-none");
 nameLetter.classList.add("d-none");
 nameLetter.innerText = "";
};




function confirmDelete(index) {
    Swal.fire({
        title: 'Delete Contact?',
        text: "Are you sure you want to delete mahamed? This action cannot be undone.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes,delete it!',
        cancelButtonText: 'Cancel',

 customClass: {
        confirmButton: 'swal-confirm-btn',
        cancelButton: 'swal-cancel-btn'
    },
 buttonsStyling: false
    }).then((result) => {

        
        if (result.isConfirmed) {
            deleteContact(index); 
        }

    });
}



function deleteContact(deletedindex){
contactList.splice(deletedindex,1);
localStorage.setItem("allContacts",JSON.stringify(contactList));
displayContact(contactList);
calcTotal();
calcFavTotal();
calcEmrgTotal();
displayFavorites();
displayEmrgency();
}



function searchByContacttName(element) {
    var matchedResults = [];

    for (var i = 0; i < contactList.length; i++) {
        if (
            contactList[i].name
                .toLowerCase()
                .includes(element.value.toLowerCase())
        ) {
            matchedResults.push(contactList[i]);
        }
    }

    if (matchedResults.length > 0) {
        displayContact(matchedResults);
    } else {
        document.getElementById("productContact").innerHTML = `
        <div class="ptop-bottom d-flex flex-column justify-content-center align-items-center">
            <div>
                <div class="d-flex justify-content-center align-items-center">
                    <i class="contact-icon">
                        <svg class="svg-inline--fa fa-address-book" aria-hidden="true" focusable="false"
                            data-prefix="fas" data-icon="address-book" role="img"
                            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                            <path fill="currentColor"
                                d="M96 0C60.7 0 32 28.7 32 64V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V64c0-35.3-28.7-64-64-64H96z"></path>
                        </svg>
                    </i>
                </div>
                <p class="f500-16 font-body mb-0 gray2 text-center mt-3">
                    No contacts found
                </p>
                <p class="f400-14 font-body mb-0 gray3 text-center mt-1">
                    Click "Add Contact" to get started
                </p>
            </div>
        </div>`;
    }
}









function validateContactInput(element){
var ragex = {
fullName : /^[A-Za-z ]{2,50}$/,
phoneNumber : /^01[0125][0-9]{8}$/,
emailAddress : /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
address : /^[A-Za-z0-9\u0600-\u06FF\s,.-\/]{5,100}$/,
selectedGroup : /^(Family|Friends|Work|School|Other)$/,
description : /^[A-Za-z0-9\u0600-\u06FF\s.,-]{0,300}$/,
};

var isValid = ragex[element.id].test(element.value);
console.log(isValid);


if (isValid){
  
element.classList.add("is-valid");
element.classList.remove("is-invalid", "error-border");
element.nextElementSibling.classList.replace("d-block" , "d-none");
}
else{
element.classList.add("is-invalid");
element.classList.remove("is-valid");
element.classList.add("error-border");
element.nextElementSibling.classList.replace("d-none" , "d-block");
}
return isValid
}


// total calc //

function calcTotal(){
   totalContact.innerHTML = contactList.length ;
}


//    fav    calc   //
function calcFavTotal(){
   var count = 0;

    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].isFavorite) {
            count++;
        }
    }

    favTotal.innerHTML = count;
}


//    emrg    calc   //
function calcEmrgTotal(){
   var count = 0;

    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].isEmergecy) {
            count++;
        }
    }
    emrgTotal.innerHTML = count;
}





// tel  //
function callNumber(number) {
    window.location.href = `tel:${number}`;
}



// image  //

photoImageInput.addEventListener("change", function () {
    if (photoImageInput.files && photoImageInput.files[0]) {
        var reader = new FileReader();

        reader.onload = function (e) {
            previewImage.src = e.target.result;
            previewImage.classList.remove("d-none");

            defaultIcon.classList.add("d-none");
            nameLetter.classList.add("d-none");
        };

        reader.readAsDataURL(photoImage.files[0]);
    }
});



// fullNameInput.addEventListener("input", function () {
//     if (!photoImage.files.length && fullNameInput.value.trim() !== "") {
//         nameLetter.innerText = fullNameInput.value.trim()[0].toUpperCase();

//         nameLetter.classList.remove("d-none");
//         defaultIcon.classList.add("d-none");
//         previewImage.classList.add("d-none");
//     }
// });


fullNameInput.addEventListener("input", function () {
    var name = fullNameInput.value.trim();

    if (name === "") {
        nameLetter.classList.add("d-none");
        defaultIcon.classList.remove("d-none");
        return;
    }

    // لو مفيش صورة مختارة
    if (!photoImageInput.files || photoImageInput.files.length === 0) {
        nameLetter.innerText = name[0].toUpperCase();
        nameLetter.classList.remove("d-none");

        defaultIcon.classList.add("d-none");
        previewImage.classList.add("d-none");
    }
});



















// function html //
function displayContact(list){

if(list.length === 0){
    
   document.getElementById("productContact").innerHTML=`
<div class="ptop-bottom d-flex flex-column justify-content-center align-items-center">
        <div>
            <div class="d-flex justify-content-center align-items-center"><svg class="contact-icon svg-inline--fa fa-address-book" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="address-book" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M96 0C60.7 0 32 28.7 32 64V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V64c0-35.3-28.7-64-64-64H96zM208 288h64c44.2 0 80 35.8 80 80c0 8.8-7.2 16-16 16H144c-8.8 0-16-7.2-16-16c0-44.2 35.8-80 80-80zm-32-96a64 64 0 1 1 128 0 64 64 0 1 1 -128 0zM512 80c0-8.8-7.2-16-16-16s-16 7.2-16 16v64c0 8.8 7.2 16 16 16s16-7.2 16-16V80zM496 192c-8.8 0-16 7.2-16 16v64c0 8.8 7.2 16 16 16s16-7.2 16-16V208c0-8.8-7.2-16-16-16zm16 144c0-8.8-7.2-16-16-16s-16 7.2-16 16v64c0 8.8 7.2 16 16 16s16-7.2 16-16V336z"></path></svg></div>
<p class="f500-16 font-body mb-0 gray2 text-center mt-3">No contacts found</p>
<p class="f400-14 font-body mb-0 gray3 text-center mt-1">Click "Add Contact" to get started</p>
        </div>
    </div>

   `;
   return;
}


var blackbok = ``;
for(var i = 0; i < list.length ; i++){
    
  blackbok +=  `<div class="col-md-6">
<div class="background1">
<div class="d-flex align-items-center gap-2 mb-2">
    <div class="position-relative">
        <div class="style d-flex align-items-center justify-content-center font-body f600-18">
    ${list[i].photo && list[i].photo !== "" ? `<img src="${list[i].photo}" class="img-fluid w-100 h-100 rounded-3 object-fit-cover" />` : list[i].name[0].toUpperCase()}
</div>
        ${list[i].isFavorite ? `
            <div class="position-absolute top-right"><i class="circle-star"><svg class="svg-inline--fa fa-star" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="star" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path></svg></i></div> ` :
            ``
        }
        ${list[i].isEmergecy
            ? `<div class="position-absolute bottom-right"><i class="circle-heart"><svg class="svg-inline--fa fa-heart-pulse" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="heart-pulse" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M228.3 469.1L47.6 300.4c-4.2-3.9-8.2-8.1-11.9-12.4h87c22.6 0 43-13.6 51.7-34.5l10.5-25.2 49.3 109.5c3.8 8.5 12.1 14 21.4 14.1s17.8-5 22-13.3L320 253.7l1.7 3.4c9.5 19 28.9 31 50.1 31H476.3c-3.7 4.3-7.7 8.5-11.9 12.4L283.7 469.1c-7.5 7-17.4 10.9-27.7 10.9s-20.2-3.9-27.7-10.9zM503.7 240h-132c-3 0-5.8-1.7-7.2-4.4l-23.2-46.3c-4.1-8.1-12.4-13.3-21.5-13.3s-17.4 5.1-21.5 13.3l-41.4 82.8L205.9 158.2c-3.9-8.7-12.7-14.3-22.2-14.1s-18.1 5.9-21.8 14.8l-31.8 76.3c-1.2 3-4.2 4.9-7.4 4.9H16c-2.6 0-5 .4-7.3 1.1C3 225.2 0 208.2 0 190.9v-5.8c0-69.9 50.5-129.5 119.4-141C165 36.5 211.4 51.4 244 84l12 12 12-12c32.6-32.6 79-47.5 124.6-39.9C461.5 55.6 512 115.2 512 185.1v5.8c0 16.9-2.8 33.5-8.3 49.1z"></path></svg></i></div> ` :
            ``
        } 
    </div>
    <div>
        <h3 class="font-body f600-16 mb-0">${list[i].name}</h3>
        <div class="d-flex align-items-center gap-2">
            <div><i class="tel-icon"><svg class="svg-inline--fa fa-phone" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="phone" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"></path></svg></i></div>
            <span class="font-body f400-14 gray2">${list[i].tel}</span>
        </div>

    </div>
</div>





<div class="">
    <div class="d-flex gap-2 align-items-center mb-2">
        <div>
<i class="email-icon"><svg class="svg-inline--fa fa-envelope" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="envelope" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"></path></svg></i>
    </div>
    <span class="f400-14 font-body gray2">${list[i].email}</span>
</div>




    <div>
        <div class="d-flex gap-2 align-items-center">
        <div>
<i class="location-icon"><svg class="svg-inline--fa fa-location-dot" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="location-dot" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"></path></svg></i>
    </div>
    <span class="f400-14 font-body gray2">${list[i].address}</span>
</div>
    </div>


</div>


<div class="mt-2">
${list[i].isEmergecy
        ? `
            <span class="f500-11 purple style0">${list[i].choice}</span>
            <span class="f500-11 red styleemrg">
                <i class="heart0">
                    <svg class="svg-inline--fa fa-heart-pulse" viewBox="0 0 512 512">
                        <path fill="currentColor" d="M228.3 469.1L47.6 300.4c-4.2-3.9-8.2-8.1-11.9-12.4h87c22.6 0 43-13.6 51.7-34.5l10.5-25.2 49.3 109.5c3.8 8.5 12.1 14 21.4 14.1s17.8-5 22-13.3L320 253.7l1.7 3.4c9.5 19 28.9 31 50.1 31H476.3c-3.7 4.3-7.7 8.5-11.9 12.4L283.7 469.1c-7.5 7-17.4 10.9-27.7 10.9s-20.2-3.9-27.7-10.9zM503.7 240h-132c-3 0-5.8-1.7-7.2-4.4l-23.2-46.3c-4.1-8.1-12.4-13.3-21.5-13.3s-17.4 5.1-21.5 13.3l-41.4 82.8L205.9 158.2c-3.9-8.7-12.7-14.3-22.2-14.1s-18.1 5.9-21.8 14.8l-31.8 76.3c-1.2 3-4.2 4.9-7.4 4.9H16c-2.6 0-5 .4-7.3 1.1C3 225.2 0 208.2 0 190.9v-5.8c0-69.9 50.5-129.5 119.4-141C165 36.5 211.4 51.4 244 84l12 12 12-12c32.6-32.6 79-47.5 124.6-39.9C461.5 55.6 512 115.2 512 185.1v5.8c0 16.9-2.8 33.5-8.3 49.1z"></path>
                    </svg>
                </i>
                Emergency
            </span>
        `
        : `<span class="f500-11 purple style0">${list[i].choice}</span>`
    }
    
</div>




<div class="footer mt-3 mb-0 d-flex justify-content-between ">

<div class="mt-3">
    <a onclick="callNumber(${list[i].tel})" href="tel:${list[i].tel}" class="text-decoration-none " >
        <i class="tel1"><svg class="svg-inline--fa fa-phone" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="phone" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"></path></svg></i>
    </a>
    <button onclick="window.location.href='mailto:example@example.com?subject=Hello&body=This is a test email'" class="btn-email p-0 rounded-2">
       ${list[i].isEmergecy ? ` <i class="email-emrg"><svg class="svg-inline--fa fa-envelope" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="envelope" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"></path></svg></i>`:` <i class="email1"><svg class="svg-inline--fa fa-envelope" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="envelope" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"></path></svg></i>`}
    </button>
</div>


<div class="mt-3">
    <button onclick="toggleFavorite(${i})" class="btn-email p-0 rounded-2">${list[i].isFavorite ? `<i class="star"><svg class="svg-inline--fa fa-star" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="star" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path></svg></i>`:
`<i class="star2"><svg class="svg-inline--fa fa-star" aria-hidden="true" focusable="false" data-prefix="far" data-icon="star" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M287.9 0c9.2 0 17.6 5.2 21.6 13.5l68.6 141.3 153.2 22.6c9 1.3 16.5 7.6 19.3 16.3s.5 18.1-5.9 24.5L433.6 328.4l26.2 155.6c1.5 9-2.2 18.1-9.6 23.5s-17.3 6-25.3 1.7l-137-73.2L151 509.1c-8.1 4.3-17.9 3.7-25.3-1.7s-11.2-14.5-9.7-23.5l26.2-155.6L31.1 218.2c-6.5-6.4-8.7-15.9-5.9-24.5s10.3-14.9 19.3-16.3l153.2-22.6L266.3 13.5C270.4 5.2 278.7 0 287.9 0zm0 79L235.4 187.2c-3.5 7.1-10.2 12.1-18.1 13.3L99 217.9 184.9 303c5.5 5.5 8.1 13.3 6.8 21L171.4 443.7l105.2-56.2c7.1-3.8 15.6-3.8 22.6 0l105.2 56.2L384.2 324.1c-1.3-7.7 1.2-15.5 6.8-21l85.9-85.1L358.6 200.5c-7.8-1.2-14.6-6.1-18.1-13.3L287.9 79z"></path></svg></i>`
    }
    </button>
    <button onclick="toggleEmergecy(${i})" class="btn-email p-0 rounded-2">${list[i].isEmergecy ? `<i class="heart2"><svg class="svg-inline--fa fa-heart-pulse" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="heart-pulse" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M228.3 469.1L47.6 300.4c-4.2-3.9-8.2-8.1-11.9-12.4h87c22.6 0 43-13.6 51.7-34.5l10.5-25.2 49.3 109.5c3.8 8.5 12.1 14 21.4 14.1s17.8-5 22-13.3L320 253.7l1.7 3.4c9.5 19 28.9 31 50.1 31H476.3c-3.7 4.3-7.7 8.5-11.9 12.4L283.7 469.1c-7.5 7-17.4 10.9-27.7 10.9s-20.2-3.9-27.7-10.9zM503.7 240h-132c-3 0-5.8-1.7-7.2-4.4l-23.2-46.3c-4.1-8.1-12.4-13.3-21.5-13.3s-17.4 5.1-21.5 13.3l-41.4 82.8L205.9 158.2c-3.9-8.7-12.7-14.3-22.2-14.1s-18.1 5.9-21.8 14.8l-31.8 76.3c-1.2 3-4.2 4.9-7.4 4.9H16c-2.6 0-5 .4-7.3 1.1C3 225.2 0 208.2 0 190.9v-5.8c0-69.9 50.5-129.5 119.4-141C165 36.5 211.4 51.4 244 84l12 12 12-12c32.6-32.6 79-47.5 124.6-39.9C461.5 55.6 512 115.2 512 185.1v5.8c0 16.9-2.8 33.5-8.3 49.1z"></path></svg></i>` :
        `<i class="heart"><svg class="svg-inline--fa fa-heart" aria-hidden="true" focusable="false" data-prefix="far" data-icon="heart" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8v-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5v3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20c0 0-.1-.1-.1-.1c0 0 0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5v3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2v-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path></svg></i>`
    }
    </button>
    <button onclick=" editContact(${i})" class="btn-email p-0 rounded-2"><i class="penicl"><svg class="svg-inline--fa fa-pen" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="pen" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z"></path></svg></i></button>
    <button onclick=" confirmDelete(${i})" class="btn-email p-0 rounded-2"><i class="trash"><svg class="svg-inline--fa fa-trash" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="trash" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z"></path></svg></i></button>
</div>



</div>



</div>
</div>`

}
 document.getElementById("productContact").innerHTML= blackbok;
 calcTotal();
 calcFavTotal();
calcEmrgTotal();
displayFavorites();
displayEmrgency();

};










function displayFavorites() {

var container = document.getElementById("favoriteDisplay");

var favorites = [];
for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].isFavorite) {
            favorites.push(contactList[i]);
        }
    }


 if (favorites.length === 0) {
        container.innerHTML = `
        <div class="d-flex justify-content-center align-items-center pad-32">
            <p class="f400-14 font-body gray3 mb-0">No favorites yet</p>
        </div>
        `;
        return;
    }



    var box = ``;
    for (var i = 0; i < favorites.length; i++) {
       
box += `<div class="col-12 col-md-6 col-lg-12">
<div class="backstyle">
    <a href="" class="text-decoration-none d-flex justify-content-between align-items-center">
        <div class="d-flex gap-2 align-items-center"><div class="character d-flex align-items-center justify-content-center  font-body f600-18">${favorites[i].photo 
                                ? `<img src="${favorites[i].photo}" class="img-fluid rounded-3 w-100 h-100 object-fit-cover"/>`
                                : favorites[i].name[0].toUpperCase()}</div>
        <div>
            <h4 class="mb-0 f500-11 black">${favorites[i].name}</h4>
        <p class="mb-0 f400-10 gray2">${favorites[i].tel}</p>
    </div>
    </div>
        <div><i class="tel3"><svg class="svg-inline--fa fa-phone" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="phone" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"></path></svg></i></div>
    </a>
</div>
</div>`;


    };


document.getElementById("favoriteDisplay").innerHTML = box;

}


function displayEmrgency(){
var emergecy = [];

for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].isEmergecy) {
            emergecy.push(contactList[i]);
        }
    }

var container = document.getElementById("emergecyDisplay");

if (emergecy.length === 0) {
        container.innerHTML = `
        <div class="d-flex justify-content-center align-items-center pad-32 ">
        <p class="f400-14 font-body gray3 mb-0">No emergency contacts</p>
    </div> 

        `;
        return;
    }

    var box = ``;
    for (var i = 0; i < emergecy.length; i++) {
box += `<div class="col-12 col-md-6 col-lg-12">
<div class="backstyle1">
    <a href="" class="text-decoration-none d-flex justify-content-between align-items-center">
        <div class="d-flex gap-2 align-items-center"><div class="character d-flex align-items-center justify-content-center  font-body f600-18">${emergecy[i].photo 
                                ? `<img src="${emergecy[i].photo}" class="img-fluid rounded-3 object-fit-cover w-100 h-100"/>`
                                : emergecy[i].name[0].toUpperCase()}</div>
        <div>
            <h4 class="mb-0 f500-11 black">${emergecy[i].name}</h4>
        <p class="mb-0 f400-10 gray2">${emergecy[i].tel}</p>
    </div>
    </div>
        <div><i class="tel4"><svg class="svg-inline--fa fa-phone" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="phone" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"></path></svg></i></div>
    </a>
</div>
</div>`;


    };

document.getElementById("emergecyDisplay").innerHTML = box;
}