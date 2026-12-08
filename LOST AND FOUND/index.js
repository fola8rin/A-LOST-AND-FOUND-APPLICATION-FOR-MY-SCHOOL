const lostanitem = document.getElementById("lostanitem");
const foundanitem = document.getElementById("foundanitem");

const lostitem = document.getElementById("lostitem");
const founditem = document.getElementById("founditem");

const idcard = document.getElementById("idcard");
const mobilephone = document.getElementById("mobilephone");
const cordandcalculator = document.getElementById("cordandcalculator");
const lecturesnotes = document.getElementById("lecturesnotes");
const powerbankitm = document.getElementById("powerbankitm");
const othersandothers = document.getElementById("othersandothers");

const additem = document.getElementById("additem");

const para = document.getElementById("para");
const container = document.getElementById("elemntDisplays");
const SUBMIT = document.getElementById("SUBMIT");
const matno = document.getElementById("matno");
const password = document.getElementById("password");
const maincontent = document.getElementById("maincontent");
const logincontent = document.getElementById("logincontent");

let matricnumber = "23L1SE0005";
let correctpassword = 1234;

SUBMIT.onclick = function (){
    if(matno.value === ""  || password.value === ""){
           alert("ONE OR TWO FIELDS EMPTY");

    }
      

         
    
       

    else if(matno.value !== matricnumber || Number(password.value) !== correctpassword){
         alert("WRONG PASSWORD OR MATNO");

    }
       

    else{
 maincontent.style.display = "block"; 
 logincontent.style.display = "none"
    }
    
}





const items = [
    // ================= ID CARDS =================
    { Category: "idcard",  NAMEonIDCARD: "ARE OLUWASEMILORE FOLARIN", MATRICNNUMBER: "23L1SE0005", Locationofdiscover: "LR7", img: "idcard.jpg", Contact : "09023456789"},
    { Category: "idcard",  NAMEonIDCARD: "LOVETH OZEKU AMARACHI", MATRICNNUMBER: "22L1GY20345", Locationofdiscover: "MH", img: "idcard.jpg", Contact : "09023456789" },
    { Category: "idcard",  NAMEonIDCARD: "CHUKWUEMEKA JOHNSON", MATRICNNUMBER: "24L1CS0012", Locationofdiscover: "LT2", img: "idcard.jpg", Contact : "09023456789"},
    { Category: "idcard",  NAMEonIDCARD: "AHMED ABDULLAHI", MATRICNNUMBER: "23L1ME0045", Locationofdiscover: "Lectutre Hall 4", img: "idcard.jpg", Contact : "09023456789" },

    // ================= PHONES =================
    { Category: "phone", NAME: "iPhone XR", Locationofdiscover: "Hostel Block A", img: "tecnophone.jpg", Contact : "09023456789" },
    { Category: "phone", NAME: "Samsung Galaxy A12", Locationofdiscover: "Lecture Hall 3", img: "tecnophone.jpg", Contact : "09023456789" },
    { Category: "phone", NAME: "Tecno Spark 10", Locationofdiscover: "Cateen", img: "tecnophone.jpg" , Contact : "09023456789"},

    // ================= POWER BANK =================
    { Category: "powerbank", NAME: "Oraimo 20000mAh Power Bank", Locationofdiscover: "Library Reading Area", img: "powerbank.jpg", Contact : "09023456789" },
    { Category: "powerbank", NAME: "Anker PowerCore", Locationofdiscover: "Engineering Lab", img: "powerbank.jpg", Contact : "09023456789" },

    // ================= CORD / CHARGER =================
   
    // ================= LECTURE NOTES =================
    { Category: "lecturenotes", NAME: "CSC 241 Lecture Notes", Locationofdiscover: "Library Desk", img: "csc.jpg", Contact : "09023456789"  },
    { Category: "lecturenotes", NAME: "MTH 131 Handwritten Notes", Locationofdiscover: "Lecture Hall 2", img: "csc.jpg", Contact : "09023456789" },

    // ================= OTHERS =================
    { Category: "others", NAME: "Eyeglasses", Locationofdiscover: "School Gate", img: "glass.jpg", Contact : "09023456789" },
    { Category: "others", NAME: "Wrist Watch", Locationofdiscover: "SChool Field", img: "wristwatch.jpg", Contact : "09023456789" },
     { Category: "others", NAME: "iPhone Charging Cable", Locationofdiscover: "Computer Lab", img: "charger.jpg", Contact : "09023456789"},
    { Category: "others", NAME: "USB Type-C Cable", Locationofdiscover: "Lecture Hall 1", img: "charger.jpg", contact : "09023456789" },

    // ================= CALCULATOR =================
    { Category: "others", NAME: "Casio FX-991ES", Locationofdiscover: "Exam Hall", img: "calculator.jpg", Contact : "09023456789" },
    { Category: "others", NAME: "Sharp Scientific Calculator", Locationofdiscover: "Mathematics Department", img: "calculator.jpg" , Contact : "09023456789"},

];

function displayItems(list) {
    container.innerHTML = "";

    list.forEach((item, index) => {
        container.innerHTML += `
            <div id="maindv-${index}">
            <p> PHOTO: <img src="${item.img}" width="250"></p>
            <p> NAME: ${item.Category}</p>
            <p> NAMEonIDCARD: ${item.NAMEonIDCARD}</p>
            <p> MATRIC: ${item.MATRICNNUMBER}</p>
            <p> LOCATION: ${item.Locationofdiscover}</p>
            <p> CONTACT: ${item.Contact}</p>
            <button id="deletebtn-${index}" onclick="deleteItem(${index})">DELETE</button>
            <br>
            </div>
        
        `;
    });
}

function deleteItem(index) {
    const confirmed = confirm("ARE YOU SURE?");
    if(confirmed){
        document.getElementById("maindv-" + index).style.display = "none";
    }
}




function displayItemsothers(view) {
    container.innerHTML = "";

    view.forEach((element, index) => {
        container.innerHTML += `
          <div id="maindvothers-${index}">
            <p> PHOTO: <img src="${element.img}" width="250" border-radius:10px;></p>
            <p> NAME: ${element.Category}</p>
              <p>DESCRIPTION: ${element.NAME}</p>
            <p> LOCATION: ${element.Locationofdiscover}</p>
            <p> CONTACT: ${element.Contact}</p>
              <button id="deletebtnothers-${index}" onclick="deleteItemothers(${index})">DELETE</button>
            <br>
            </div>
             
        `;
    });
}

function deleteItemothers(index) {
    const confirmed = confirm("ARE YOU SURE?");
    if(confirmed){
        document.getElementById("maindvothers-" + index).style.display = "none";
    }
}





lostanitem.onclick = function () {

    lostitem.style.display = "block";
    founditem.style.display = "none";

    container.style.display = "block";

    para.innerHTML = "";

    
};


foundanitem.onclick = function () {

    founditem.style.display = "block";
    lostitem.style.display = "none";

    container.style.display = "none"; 
    para.innerHTML = "";
};




idcard.onclick = function () {
    para.innerHTML = `<h1>UNCLAIMED ID CARDS</h1>`;
    displayItems(items.filter(item => item.Category === "idcard"));
};

mobilephone.onclick = function () {
    para.innerHTML = `<h1>MOBILE PHONES</h1>`;
    displayItemsothers(items.filter(item => item.Category === "phone"));
};


lecturesnotes.onclick = function () {
    para.innerHTML = `<h1>LECTURE NOTES</h1>`;
    displayItemsothers(items.filter(item => item.Category === "lecturenotes"));
};




othersandothers.onclick = function () {
    para.innerHTML = `<h1>LECTURE NOTES</h1>`;
    displayItemsothers(items.filter(item => item.Category === "others"));
};




 powerbankitm.onclick = function () {
    para.innerHTML = `<h1>POWERBANK</h1>`;
    displayItemsothers(items.filter(item => item.Category === "powerbank"));
};









function additemtoarray() {

    const newitems = {
        img: URL.createObjectURL(document.getElementById("image").files[0]),
        Category: document.getElementById("itemName").value.trim().toLowerCase(),
        NAMEonIDCARD: document.getElementById("NAMEof").value,
        NAME: document.getElementById("description").value,
        MATRICNNUMBER: document.getElementById("matricno").value,
        Locationofdiscover: document.getElementById("loactionofdiscovery").value,
        Contact: document.getElementById("contactof").value,
    };

    items.push(newitems);


  

}

additem.addEventListener("click", additemtoarray);

