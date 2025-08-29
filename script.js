let editingId = null;
let editData = null;
let innerform = [];
const mylist = document.getElementById("myList");
const themeapp = document.querySelector(".themeSwitch");
let darkstatus = true;

let invoices = [
  {
    id: "234",
    address: "sample1",
    tcity: "chennai",
    tpostcode: "234",
    tcountry: "india",
    cname: "sample1",
    cmail: "sample1@gmail.com",
    caddress: "sample",
    fcity: "chennai",
    fpostcode: "234",
    fcountry: "india",
    idate: "2025-07-03",
    pterm: "30",
    pdes: "sample",
    itname: "",
    qty: "",
    fprice: "",
    Itemlist: [
      {
        itname: "sample2",
        qty: "1",
        fprice: "1222",
      },
    ],
    status: "paid",
  },
  {
    id: "235",
    address: "sample",
    tcity: "chennai",
    tpostcode: "234",
    tcountry: "india",
    cname: "sample",
    cmail: "sample",
    caddress: "sample",
    fcity: "chennai",
    fpostcode: "234",
    fcountry: "india",
    idate: "2025-07-03",
    pterm: "30",
    pdes: "30",
    itname: "",
    qty: "",
    fprice: "",
    Itemlist: [
      {
        itname: "sample2",
        qty: "1",
        fprice: "1222",
      },
    ],
    status: "draft",
  },
  {
    id: "236",
    address: "sample",
    tcity: "chennai",
    tpostcode: "234",
    tcountry: "india",
    cname: "sample",
    cmail: "sample",
    caddress: "sample",
    fcity: "chennai",
    fpostcode: "234",
    fcountry: "india",
    idate: "2025-07-03",
    pterm: "30",
    pdes: "sample",
    itname: "",
    qty: "",
    fprice: "",
    Itemlist: [
      {
        itname: "sample2",
        qty: "1",
        fprice: "1222",
      },
      {
        itname: "sample2",
        qty: "2",
        fprice: "1222",
      },
      {
        itname: "sample2",
        qty: "1",
        fprice: "1222",
      },
    ],
    status: "pending",
  },
];



const area = [
  { city: "chennai", country: "india", pincode: 234 },
  { city: "coimbator", country: "india", pincode: 232 },
  { city: "london", country: "uk", pincode: 111 },
  { city: "manchester", country: "uk", pincode: 112 },
];

//helper functions
function headerStatus() {
  let tot = invoices.length;
  $(".navbar-status").html(`There are ${tot} Total invoices `);
}
//random id generation
function idGen() {
  const id = parseInt(Math.random(2000) * 1000);
  const status = invoices.filter((ele) => ele.id == id);

  if (!status) {
    idGen();
  } else {
    return id;
  }
}
function showtoast(message){ //for toast
    
let toscontainer = document.querySelector('.toast-container');
const toastel = document.createElement('div');
      toastel.className = 'toast';
      toastel.setAttribute('role', 'alert');
      toastel.setAttribute('aria-live', 'assertive');
      toastel.setAttribute('aria-atomic', 'true');
      toastel.setAttribute('data-bs-autohide', 'true');
      toastel.setAttribute('data-bs-delay', '2000');

      toastel.innerHTML = `
        <div class="toast-body">
          ${message}
        </div>
      `;
      toscontainer.appendChild(toastel);
      const toast = new bootstrap.Toast(toastel);
      toast.show();
}
// status rending
function checkStatus(state) {
  if (state == "pending") {
    return "pending";
  } else if (state == "paid") {
    return "paid";
  } else {
    return "draft";
  }
}

//hide page 1
function page2() {
  $(".first-page").toggleClass("view");
  const myModalEl = document.getElementById("conformationPanel");
  const modalInstance = bootstrap.Modal.getInstance(myModalEl);
  if (modalInstance) {
    modalInstance.hide();
  }
}
function DueDate(indate, duedate) {
  const invoiceDate = new Date(indate);

  const dueDate = new Date(invoiceDate);
  dueDate.setDate(invoiceDate.getDate() + parseInt(duedate));

  const options = { month: "short", day: "numeric", year: "numeric" };
  const formattedDue = dueDate.toLocaleDateString("en-US", options);
  return ` ${formattedDue}`;
}

function getformatedate(date) {
  const today = new Date(date);
  const options = { month: "short", day: "numeric", year: "numeric" };
  return today.toLocaleDateString("en-US", options);
}

//dom init
document.addEventListener("DOMContentLoaded", function () {
  renderlist();
  headerStatus();
});


$(function () {

  //for edit option
  $(document).on("click", ".editbtn", function () {
    editingId = $(this).data("id");
    editData = invoices.find((item) => item.id == editingId);
  });

  $("#offcanvasTop").on("shown.bs.offcanvas", function () {
    if (!editData) {
      
      const forsavve = `
        <div class="d-flex justify-content-between align-items-center h-100 px-5">
          <button class="tembtn" id="clear" type="reset" style="background:var(--btn2);" onclick="resetform()">Discard</button>
          <div>
            <button class="tembtn" type="submit" id="draftbtn" value="draft">Save Draft</button>
            <button class="tembtn" type="submit" id="savebtn" value="pending">Save & Send</button>
          </div>
        </div>
      `;
      $("#btncont").html(forsavve);
      $('#offcanvasTopLabel').html('Create Form');
      return;
    }

    $("#inputform")
      .find("input[name], select[name]")
      .each(function () {
        const name = $(this).attr("name");
        $(this).val(editData[name] || "");
      });

    const foredit = `
      <div class="d-flex justify-content-between align-items-center h-100 px-5">
        <button class="tembtn" id="clear" type="reset" style="background: rgb(29, 25, 72);" onclick="resetform()">Close</button>
        <div>
          <button class="tembtn" type="submit" id="savebtn" value="pending">Save Changes</button>
        </div>
      </div>
    `;
    $('#offcanvasTopLabel').html('Edit Form');
    $("#btncont").html(foredit);
    

    innerform = [...editData.Itemlist];
    renderinnerformvalue();
    editData = null;
  });

  //the end

  $(function(){
    $('#forbtn').on('click',
      function(){
       let v = $("#inputform").find("input[type='date']");
      v.val(new Date().toISOString().split('T')[0]);
      }
    )
  })


  // form submission
  $("#inputform").on("submit", function (e) {
    e.preventDefault();

    let isValid = true;
    const currentformdata = {};
    const cbvalue = e.originalEvent.submitter.id;

    $(this)
      .find("input[name], select[name]")
      .each(function () {
        $(this).removeClass("invalid");
        $(this).next(".error-message").remove();
      });

    $(this)
      .find("input[name], select[name]")
      .each(function () {
        const name = $(this).attr("name");
        const value = $(this).val().trim();
        

        // if (!(name == "itname" || name == "fprice" || name == "qty")) {
        //   if (!value) {
        //     isValid = false;
        //     $(this).addClass("invalid");
        //     $(this).after(
        //       '<span class="error-message">This field is required</span>'
        //     );
        //   }
        // }
        // if(name =="fprice" && value !=""){
        //   if((value<0)){
        //     isValid = false;
        //     $(this).addClass("invalid");
        //     $(this).after(
        //       '<span class="error-message">Enter the positive value !</span>'
        //     );
        //   }
        // }

        if(name =="qty" && value !=""){
          if((value<0)){
            isValid = false;
            $(this).addClass("invalid");
            $(this).after(
              '<span class="error-message">Enter the positive value !</span>'
            );
          }
        }

        if (name == "address" && value.length < 5) {
          isValid = false;
          $(this).addClass("invalid");
          $(this).after(
            '<span class="error-message">Enter the valid address!</span>'
          );
        }

        if (name == "caddress" && value.length < 5) {
          isValid = false;
          $(this).addClass("invalid");
          $(this).after(
            '<span class="error-message">Enter the valid address!</span>'
          );
        }

        if (
          name == "cmail" &&
          !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)
        ) {
          isValid = false;
          $(this).addClass("invalid");
          $(this).after(
            '<span class="error-message">Enter the valid mail id!</span>'
          );
        }

        if (name == "cname" && value.length < 3) {
          isValid = false;
          $(this).addClass("invalid");
          $(this).after(
            '<span class="error-message">Enter the valid name</span>'
          );
        }

        if (name == "idate") {
          let currentdate = new Date();
          let userdate = new Date(value);
          if (userdate.getDate() >= currentdate.getDate()) {
            isValid = false;
            $(this).addClass("invalid");
            $(this).after(
              '<span class="error-message">Enter the valid date!</span>'
            );
          }
        }

        console.log(name);

        currentformdata[name] = value;
      });

    if (!isValid) return;

    const overalldata = {
      id: editingId || idGen(),
      status: cbvalue == "draftbtn" ? "draft" : "pending",
      ...currentformdata,
      Itemlist: innerform,
      qty: "",
      fprice: "",
      itname: "",
    };

    if (editingId) {
      invoices = invoices.map((inv) =>
        inv.id == editingId ? overalldata : inv
      );
      showtoast(`Invoice updated successfully!. As a ${overalldata.status}`);
    } else {
      invoices.push(overalldata);
      showtoast(`Invoice added successfully !. As ${overalldata.status}`);
    }
    headerStatus();

    editingId = null;
    innerform = [];
    $(this)[0].reset();
    renderlist();
    const offcanvasEl = document.getElementById("offcanvasTop");
    const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
    if (bsOffcanvas) bsOffcanvas.hide();
    $(".modal-body").html("");
    const temp = `${renderModalContent(overalldata.id)}`;
    $(".modal-body").append(temp);
  });
});


//delete innerform value
$(document).on("click", ".delete-item", function () {
  if(!confirm("are you sure ?")) return;
  const index = $(this).data("index");
  innerform.splice(index, 1);
  renderinnerformvalue();
  $(".grandtotal").html("$" + calculateTotal(innerform));
});

//add innerfrom values
$("#innerbtn").click(function () {
  let current = {};
  let isValid2 = true;

  $("#listType")
    .find("input[name]")
    .each(function () {
      const name = $(this).attr("name");
      const value = $(this).val().trim();

      if(name =="fprice" && value !=""){
          if((value<0)){
            isValid2 = false;
            $(this).addClass("invalid");
            $(this).next('.error-message').remove();
            $(this).after(
              '<span class="error-message">Enter the positive value !</span>'
            );
            setTimeout(() => {
            $(this).next('.error-message').remove();
            }, 2000);
          }
          
        }
        if(name =="qty" && value !=""){
          if((value<0)){
            isValid2 = false;
            $(this).addClass("invalid");
            $(this).next('.error-message').remove();
            $(this).after(
              '<span class="error-message">Enter the positive value !</span>'
            );
            setTimeout(() => {
            $(this).next('.error-message').remove();
            }, 2000);
          }
          
        }
      current[name] = value;
    });
    
    
    if(!isValid2) return;
  innerform.push(current);
  $("#listType").find("input[name]").val("");
  renderinnerformvalue();
});

// theme rendering
themeapp.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  if (darkstatus) {
    this.innerHTML = `<div class="themeSwitch">
                   <p class="text-white">
                            <i class="bi bi-moon-fill" style="font-size:20px;"></i>
                        </p>
                </div>`;
    darkstatus = false;
  } else {
    this.innerHTML = ` <div class="themeSwitch">
                    <p class="text-white">
                           
                             <i class="bi bi-brightness-high-fill" style="font-size:20px;"></i>
                        </p>
                </div>`;
    darkstatus = true;
  }

 
});

// Address rendering
const countryGroup = [...new Set(area.map((item) => item.country))];

$(function () {
  countryGroup.forEach((country) => {
    $("#fcountry").append(
      `<option class="text-white" value="${country}">${country}</option>`
    );
    $("#tcountry").append(
      `<option class="text-white" value="${country}">${country}</option>`
    );
  });

  area.forEach((item) => {
    $("#fcity").append(
      `<option class="text-white" value="${item.city}">${item.city}</option>`
    );
    $("#tcity").append(
      `<option class="text-white" value="${item.city}">${item.city}</option>`
    );
  });

  area.forEach((item) => {
    $("#fpostcode").append(
      `<option class="text-white" value="${item.pincode}">${item.pincode}</option>`
    );
    $("#tpostcode").append(
      `<option class="text-white" value="${item.pincode}">${item.pincode}</option>`
    );
  });



  $("#fcity, #tcity").change(function () {
    const target = this.id[0];
    
    const city = $(this).val();
    console.log(city);
    handleCityChange(target, city);
  });
  
 
  $("#fcountry, #tcountry").change(function () {
    const target = this.id[0];
    const country = $(this).val();
  
    const cities = area.filter(a => a.country === country);
    const $city = $(`#${target}city`);
  
    $city.empty();
    //.prop("disabled", false);
    cities.forEach(c => {
      $city.append(`<option class="text-white" value="${c.city}">${c.city}</option>`);
    });
  
    if (cities.length) {
      const firstCity = cities[0].city;
      $city.val(firstCity);
      handleCityChange(target, firstCity); 
    }
  });
  
 
  $("#fpostcode, #tpostcode").change(function () {
    const target = this.id[0];
    const pin = parseInt($(this).val());
  
    const match = area.find(a => a.pincode === pin);
    if (match) {
      $(`#${target}city`).val(match.city);
      handleCityChange(target, match.city);
     // $(`#${target}country`).val(match.country).prop("disabled", true);
    } else {
      $(`#${target}country`).prop("disabled", false);
    }
  });


  function handleCityChange(target, selectedCity) {
    const match = area.find(a => a.city === selectedCity);
      if (match) {
        $(`#${target}country`).val(match.country).prop("disabled", true);
        $(`#${target}postcode`).val(match.pincode);
      } else {
        $(`#${target}country`).prop("disabled", false);
      }
    }
});



// list rendering
function renderlist(data = invoices) {
  mylist.innerHTML = "";
  data.forEach((ele) => {
    const temp = `
                     <div class="csCard d-none d-md-flex   w-100 justify-content-between align-items-center">
                    <div class="d-flex gap-4 px-4 justify-content-center align-items-center">
                        <p> <span style="color:rgb(136, 142, 176)">#</span>${
                          ele.id
                        }</p>
                        <p class="opacity-75 listdate">Due ${DueDate(
                          ele.idate,
                          ele.pterm
                        )}</p>
                        <p class="opacity-50">${ele.cname}</p>
                    </div>
                    <div class="d-flex align-items-center gap-4 px-4 h-100">
                        <p>$${calculateTotal(ele.Itemlist)}</p>
                        <div>
                            <p class="${checkStatus(
                              ele.status
                            )}">  <i class="fa-solid fa-circle pe-1" style="font-size:12px"></i>${
      ele.status
    }</p>
                        </div>
                        <div class="nextbtn" id="nextbtn"  type="button" data-bs-toggle="modal" data-bs-target="#conformationPanel" data-id="${
                          ele.id
                        }">
                            <i class="fa-solid fa-chevron-right icon-white"></i>
                        </div>
                    </div>
                      </div>  


                      <div class="csCard d-flex d-md-none   w-100 justify-content-between align-items-center">
                    <div class="row w-100">
                        <div class="col-12 class="nextbtn" id="nextbtn"  type="button" data-bs-toggle="modal" data-bs-target="#conformationPanel" data-id="${
                          ele.id
                        }">
                            <div class="row ps-2">
                                <div class="col-6  d-flex flex-column    align-items-center ">
                                    <p class="ref"><span style="color:rgb(136, 142, 176)">#</span>${
                                      ele.id
                                    }</p>
                                    <p class="date">Due ${ele.idate}</p>
                                    <p>$${calculateTotal(ele.Itemlist)}</p>
                                </div>
                                <div class="col-6  d-flex flex-column align-items-center  justify-content-center">
                                    <p>${ele.cname}</p>
                                    <div>
                                        <p class="${checkStatus(
                              ele.status
                            )}">  <i class="fa-solid fa-circle pe-1" style="font-size:12px"></i>${
      ele.status
    }</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                    
                      
                      
                      `;
    mylist.innerHTML += temp;
  });
}

//innerform rendering
function renderinnerformvalue() {
  $(".rendered-item").remove();

  innerform.forEach(function (ele, index) {
    const temp = `<tr class="rendered-item" data-index="${index}">
            <td>
            <input type="text" class="form-control" name="itname" disabled value="${
              ele.itname
            }">
            </td>
                
           <td>
           <input type="number" class="form-control" name="qty" value="${
             ele.qty
           }" disabled>
           </td>
                
           <td>
           <input type="text" class="form-control" name="fprice" value="${
             ele.fprice
           }" disabled>
           </td>
                
            <td>
            <p class="pt-2">${Number(ele.qty) * Number(ele.fprice)}</p>
            </td>
                
            <td> 
                <div class="d-flex align-items-center justify-content-center pt-2">
                  <i class="fa-solid fa-trash-can text-danger delete-item" style="cursor:pointer;" data-index="${index}"></i>
                </div>
            </td>

        </tr>`;
    $("#listType").prepend(temp);
    $(".grandtotal").html("$" + calculateTotal(innerform));
  });
}

function calculateTotal(list) {
  let total = 0;
  console.log(list);
  list.forEach((ele) => {
    let itemtot = Number(ele.fprice) * Number(ele.qty);
    total += Number(itemtot);
  });
  return total;
}

// dynamic model redring
function renderModalContent(id) {
  let curid = id;
  let currentdata = invoices.filter((ele) => ele.id == curid);
  console.log(currentdata);
  let cd = currentdata[0];
  let ModalContent = ``;
  if (currentdata[0].status == "pending") {
    ModalContent = `<div
                                class="w-75 m-auto d-flex flex-column flex-md-row gap-2 justify-content-between align-items-center modal-container mb-4">
                                <div class="d-flex  justify-content-center align-items-center gap-4">
                                    <p>Status</p>
                                    <p class="pending"> <i class="fa-solid fa-circle pe-1" style="font-size:12px"></i>pending</p>
                                </div>

                                <div class="d-flex gap-3 flex-wrap">
                                    <button class="editbtn btn" data-id="${
                                      cd.id
                                    }" data-bs-toggle="offcanvas" data-bs-target="#offcanvasTop"">Edit</button>
                                    <button class="dltbtn btn btn-danger" data-target-id="${
                                      cd.id
                                    }"  id="fdelbtn">Delete</button>
                                    <button class="mkpaind btn btn-primary" id="mkpaid" data-target-id="${
                                      cd.id
                                    }" >Mark as Paid</button>
                                </div>

                            </div>
                            <div class="w-75 m-auto d-flex flex-column  modal-container">

                            
                                <div class="d-flex justify-content-between">
                                    <div>
                                        <p class="">#${cd.id}</p>
                                        <p class="status">${cd.pdes}</p>
                                    </div>
                                    <div class="d-flex flex-column align-items-end">
                                        <p class="status">${cd.caddress}r</p>
                                        <p class="status ">${cd.tcity}</p>
                                        <p class="status ">${cd.tpostcode}</p>
                                        <p class="status ">${cd.tcountry}</p>
                                    </div>
                                </div>

                   
                                <div class="row mb-4">
                                    <div class="col-6 col-md-3">
                                        <div>
                                            <p class="status">Invoice Date</p>
                                            <p class="datein">${getformatedate(
                                              cd.idate
                                            )}</p>
                                        </div>
                                        <div>
                                            <p class="status">Payment Due</p>
                                            <p>${DueDate(
                                              cd.idate,
                                              cd.pterm
                                            )}</p>
                                        </div>
                                    </div>
                                    <div class="col-6 col-md-3">
                                        <p class="status">Bill To</p>
                                        <p>${cd.cname}</p>
                                         <p class="status">${cd.address}</p>
                                        <p class="status ">${cd.fcity}</p>
                                        <p class="status ">${cd.fpostcode} </p>
                                        <p class="status ">${cd.fcountry}</p>
                                        

                                    </div>
                                    <div class="col-5">
                                        <p class="status">Send To</p>
                                        <p>${cd.cmail}</p>
                                    </div>
                                </div>

                                <div class="" style="background-color: var(--form-input-bg);">
                                   <div class="w-100" style="background-color: var(--form-input-bg);">
                                     <table class="mytable table-borderless ">
                                        <thead class="">
                                            <td class="status"><p style="padding-top:5px;">Item Name</p></td>
                                            <td class="status">Qty.</td>
                                            <td class="status">Price</td>
                                            <td class="status">Total</td>
                                        </thead>
                                        <tbody>
                                          ${(intemp = cd.Itemlist.map(
                                            (ele) => ` <tr>
                                                <td>Banner Design</td>
                                                <td>${ele.qty}</td>
                                                <td>$${ele.fprice}</td>
                                                <td>$${
                                                  Number(ele.qty) *
                                                  Number(ele.fprice)
                                                }</td>
                                            </tr>`
                                          ).join(" "))}
                                                  
                                        </tbody>
                                    </table>
                                   </div>
                                    <div class="w-100 pop-container" style="background-color:var(--mblack)">
                                            <div class="w-75 h-100 text-white m-auto d-flex justify-content-between align-items-center">
                                                <div>
                                                   <p>Amount Due</p> 
                                                </div>
                                                <div>
                                                    <p class="" style="font-size: 1.5rem;"> $${calculateTotal(
                                                      cd.Itemlist
                                                    )}</p>
                                                </div>
                                            </div>
                                    </div>
                                </div>

                            </div>`;
  } else if (currentdata[0].status == "paid") {
    ModalContent = `<div
                                class="w-75 m-auto d-flex flex-column gap-2 flex-md-row justify-content-between align-items-center modal-container mb-4">
                                <div class="d-flex justify-content-center align-items-center gap-4">
                                    <p>Status</p>
                                    <p class="${
                                      cd.status
                                    }"><i class="fa-solid fa-circle pe-1" style="font-size:12px"></i>${
      cd.status
    }</p>
                                </div>

                                <div class="d-flex gap-3">
                                   
                                    <button class="dltbtn btn btn-danger" data-target-id="${
                                      cd.id
                                    }"  id="fdelbtn">Delete</button>
    
                                </div>

                            </div>
                            <div class="w-75 m-auto d-flex flex-column  modal-container">

                            
                                <div class="d-flex justify-content-between">
                                     <div>
                                        <p class="">#${cd.id}</p>
                                        <p class="status">${cd.pdes}</p>
                                    </div>
                                    <div class="d-flex flex-column align-items-end">
                                        <p class="status">${cd.caddress}r</p>
                                        <p class="status ">${cd.tcity}</p>
                                        <p class="status ">${cd.tpostcode}</p>
                                        <p class="status ">${cd.tcountry}</p>
                                    </div>
                                </div>

                   
                                <div class="row mb-4">
                                    <div class="col-6 col-md-3">
                                        <div>
                                            <p class="status">Invoice Date</p>
                                            <p class="datein">${getformatedate(
                                              cd.idate
                                            )}</p>
                                        </div>
                                        <div>
                                            <p class="status">Payment Due</p>
                                            <p>${DueDate(
                                              cd.idate,
                                              cd.pterm
                                            )}</p>
                                        </div>
                                    </div>
                                    <div class="col-6 col-md-3">
                                         <p class="status">Bill To</p>
                                        <p>${cd.cname}</p>
                                       
                                         <p class="status">${cd.address}</p>
                                        <p class="status ">${cd.fcity}</p>
                                        <p class="status ">${cd.fpostcode} </p>
                                        <p class="status ">${cd.fcountry}</p>

                                    </div>
                                    <div class="col-5">
                                        <p class="status">Send To</p>
                                        <p>${cd.cmail}</p>
                                    </div>
                                </div>

    

                            </div>`;
  } else {
    ModalContent = `<div
                                class="w-75 m-auto d-flex flex-column flex-md-row gap-2 justify-content-between align-items-center modal-container mb-4">
                                <div class="d-flex justify-content-center align-items-center gap-4">
                                    <p>Status</p>
                                    <p class="${
                                      cd.status
                                    }"> <i class="fa-solid fa-circle pe-1" style="font-size:12px"></i>${
      cd.status
    }</p>
                                </div>
                                <div class="d-flex gap-3">
                                    <button class="editbtn btn" data-id="${
                                      cd.id
                                    }" data-bs-toggle="offcanvas" data-bs-target="#offcanvasTop"">Edit</button>
                                   <button class="dltbtn btn btn-danger" data-target-id="${
                                     cd.id
                                   }"  id="fdelbtn">Delete</button>
                                </div>

                            </div>
                            <div class="w-75 m-auto d-flex flex-column  modal-container">

                            
                                <div class="d-flex justify-content-between">
                                     <div>
                                        <p class="">#${cd.id}</p>
                                        <p class="status">${cd.pdes}</p>
                                    </div>
                                    <div class="d-flex flex-column align-items-end">
                                        <p class="status">${cd.caddress}r</p>
                                        <p class="status ">${cd.tcity}</p>
                                        <p class="status ">${cd.tpostcode}</p>
                                        <p class="status ">${cd.tcountry}</p>
                                    </div>
                                </div>

                   
                                <div class="row mb-4">
                                    <div class="col-6 col-md-3">
                                        <div>
                                            <p class="status">Invoice Date</p>
                                            <p class="datein">${getformatedate(
                                              cd.idate
                                            )}</p>
                                        </div>
                                        <div>
                                            <p class="status">Payment Due</p>
                                            <p>${DueDate(
                                              cd.idate,
                                              cd.pterm
                                            )}</p>
                                        </div>
                                    </div>
                                    <div class="col-6 col-md-3">
                                        <p class="status">Bill To</p>
                                       <p>${cd.cname}</p>
                                        <p class="status">${cd.address}</p>
                                        <p class="status ">${cd.fcity}</p>
                                        <p class="status ">${cd.fpostcode} </p>
                                        <p class="status ">${cd.fcountry}</p>
                                       

                                    </div>
                                    <div class="col-5">
                                        <p class="status">Send To</p>
                                        <p>${cd.cmail}</p>
                                    </div>
                                </div>

                                <div class="" style="background-color: var(--form-input-bg);">
                                   <div class="w-100" style="background-color: var(--form-input-bg);">
                                     <table class="mytable table-borderless ">
                                        <thead class="">
                                            <td class="status">Item Name</td>
                                            <td class="status">Qty.</td>
                                            <td class="status">Price</td>
                                            <td class="status">Total</td>
                                        </thead>
                                        <tbody>
                                            ${(intemp = cd.Itemlist.map(
                                              (ele) => ` <tr>
                                                <td>Banner Design</td>
                                                <td>${ele.qty}</td>
                                                <td>$${ele.fprice}</td>
                                                <td>$${
                                                  Number(ele.qty) *
                                                  Number(ele.fprice)
                                                }</td>
                                            </tr>`
                                            ).join(" "))}
                                           
                                        </tbody>
                                    </table>
                                   </div>
                                    <div class="w-100  pop-container" style="background-color:var(--mblack)">
                                            <div class="w-75 h-100 text-white m-auto d-flex justify-content-between align-items-center">
                                                <div>
                                                   <p>Amount Due</p> 
                                                </div>
                                                <div>
                                                    <p class="" style="font-size: 1.5rem;">$${calculateTotal(
                                                      cd.Itemlist
                                                    )}</p>
                                                </div>
                                            </div>
                                    </div>
                                </div>

                            </div>`;
  }
  return ModalContent;
}

$(function () {
  $(document).on("click", "#nextbtn", function () {
    page2();
    const id = $(this).data("id");
    $(".modal-body").html("");
    const temp = `${renderModalContent(id)}`;
    $(".modal-body").append(temp);
    // console.log($(this).data('id'));
  });
});



//mark as paid
$(function () {
  $(document).on("click", "#mkpaid", function () {
    const id = $(this).data("target-id");
    if (!confirm("Are You sure")) {
      return;
    }
    invoices.forEach(function (ele) {
      if (ele.id == id) {
        ele.status = "paid";
		console.log(calculateTotal(ele.Itemlist));
		showtoast(`Data is Mark as paid. The amount is ${calculateTotal(ele.Itemlist)}`);
		
      }
    });
    renderlist();

    

    const myModalEl = document.getElementById("conformationPanel");
    const modalInstance = bootstrap.Modal.getInstance(myModalEl);
    if (modalInstance) {
      modalInstance.hide();
    }
    page2();
  });
});


//for delete
$(function () {
  $(document).on("click", "#fdelbtn", function () {
    const confi = confirm("Are you sure ?");
    if (!confi) return;
    const cid = $(this).data("target-id");
    invoices = invoices.filter((ele) => ele.id != cid);
    renderlist();
    const myModalEl = document.getElementById("conformationPanel");
    const modalInstance = bootstrap.Modal.getInstance(myModalEl);
    if (modalInstance) {
      modalInstance.hide();
    }
    page2();
    showtoast("Data deleted succcessfully !");
    headerStatus();
  });
});




$(document).on("change", ".status-filter", function () {
  renderFilteredList();
});

//to get filter
function getSelected() {
  const statuses = [];
  $(".status-filter:checked").each(function () {
    statuses.push($(this).val());
  });
  return statuses;
}

//to get the sort option
function getSortOptions() {
  const sop = [];
  $(".sort-option:checked").each(function () {
    sop.push($(this).val());
  });
  return sop;
}

function datechange(dateStr) {
  return new Date(dateStr);
}

function renderFilteredList() {
  const selectedStatuses = getSelected(); 
  const sortOptions = getSortOptions(); 
   
  // if(selectedStatuses == "" && sortOptions == ""){
  //   renderlist(invoices);
  //   return;
  // }

  let filteredInvoices = invoices;

  if(selectedStatuses.length >0){
    filteredInvoices = filteredInvoices.filter(inv =>
    selectedStatuses.includes(inv.status.toLowerCase()));
  }
  console.log(selectedStatuses)


  

  sortOptions.reverse().forEach(option => {
    filteredInvoices.sort((a, b) => {
      if (option === "name") {
        return a.cname.localeCompare(b.cname);
      } else if (option === "status") {
        return a.status.localeCompare(b.status);
      } else if (option === "total") {
        return calculateTotal(a.Itemlist) - calculateTotal(b.Itemlist);
      } else if (option === "date") {
        return datechange(a.idate) - datechange(b.idate);
      }
      return;
    });
  });

  renderlist(filteredInvoices);
}

$(document).on("change", ".sort-option", function () {
  renderFilteredList();
});

function resetform() {
	
  if(!confirm("Do you want to clear the form !")) return;
  innerform = [];
  renderinnerformvalue();
  $(".grandtotal").html("$" + calculateTotal(innerform));
  $(".forinout").offcanvas("hide");
  $('.error-message').remove();
  
}
function close() {
  innerform = [];
  renderinnerformvalue();
  $(".grandtotal").html("$" + calculateTotal(innerform));
  editData = null;
}

// $(function () {
//     $('#inputform').on('submit', function (e) {
//         e.preventDefault();

//         let isValid = true;
//         const currentformdata = {};

//         $('#inputform').find('input[name], select[name]').each(function () {
//             $(this).removeClass('invalid');
//             $(this).next('.error-message').remove();
//         });

//         $('#inputform').find('input[name], select[name]').each(function () {
//             const name = $(this).attr('name');
//             const value = $(this).val().trim();

//             if (!value) {
//                 isValid = false;
//                 $(this).addClass('invalid');
//                 $(this).after(`<span class="error-message">This field is required</span>`);
//             }

//             currentformdata[name] = value;
//         });

//         if (!isValid) return;

//         const overalldata = {
//             id: idGen(),
//             status: "pending",
//             ...currentformdata,
//             Itemlist: innerform
//         };
3
//         invoices = [...invoices, overalldata];
//         console.log(invoices);
//         innerform = [];
//         $(this)[0].reset();
//         renderlist();
//     });
// });

  // function renderFilteredList() {
  //   const selectedStatuses = getSelected();
  //   const selectedSort = getSortOption();

  //   let filteredInvoices = invoices;
  //   if (selectedStatuses.length > 0) {
  //     filteredInvoices = filteredInvoices.filter((inv) =>
  //       selectedStatuses.includes(inv.status.toLowerCase())
  //     );
  //   }
  //   if (selectedSort === "name") {
  //     filteredInvoices.sort((a, b) => a.cname.localeCompare(b.cname));
  //   } else if (selectedSort === "status") {
  //     filteredInvoices.sort((a, b) => a.status.localeCompare(b.status));
  //   } else if (selectedSort === "total") {
  //     filteredInvoices.sort(
  //       (a, b) => calculateTotal(a.Itemlist) - calculateTotal(b.Itemlist)
  //     );
  //   }
    

  //   renderlist(filteredInvoices);
  // }


// function renderinnerformvalue() {
//     $('#updatedlistType').remove();
//     innerform.forEach(function (ele) {
//         const temp = `<div class="row" id="updatedlistType">
//                                     <div class="col-5">
//                                         <input type="text" class="form-control" id="itname" name="itname" disabled value="${ele.itname}">
//                                     </div>
//                                     <div class="col-2 ">
//                                         <input type="number" class="form-control" id="qty" name="qty" value="${ele.qty}">
//                                     </div>
//                                     <div class="col-3 ">
//                                         <input type="text" class="form-control" id="fprice" name="fprice" value="${ele.fprice}">
//                                     </div>
//                                     <div class="col-1 ">
//                                         <p class="pt-2" >${Number(ele.qty) * Number(ele.fprice)}</p>
//                                     </div>
//                                     <div class="col-1  ">
//                                     <div class ="d-flex align-items-center justify-content-center pt-2">
//                                     <i class="fa-solid fa-trash-can"></i>
//                                     </div>
//                                     </div>
//                                 </div>`
//         $('#listType').prepend(temp);
//     });

// }
// $(function () {
//   area.forEach(function (ele) {
//     const focity = $('<option class="text-white"></option>');
//     focity.text(ele.city);
//     focity.val(ele.city);
//     $("#fcity").append(focity);
//   });
// });

// $(function () {
//   area.forEach(function (ele) {
//     const focity = $('<option class="text-white"></option>');
//     focity.text(ele.city);
//     focity.val(ele.city);
//     $("#tcity").append(focity);
//   });
// });

// $(function () {
//   area.forEach(function (ele) {
//     const fopincode = $('<option class="text-white"></option>');
//     fopincode.text(ele.pincode);
//     fopincode.val(ele.pincode);
//     $("#fpostcode").append(fopincode);
//   });
// });
// $(function () {
//   area.forEach(function (ele) {
//     const fopincode = $('<option class="text-white"></option>');
//     fopincode.text(ele.pincode);
//     fopincode.val(ele.pincode);
//     $("#tpostcode").append(fopincode);
//   });
// });

