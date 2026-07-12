const ticketPrice = 250;

const maxTickets =
Number(localStorage.getItem("tickets")) || 1;

const totalPrice =
document.getElementById("totalPrice");

function updatePrice(){

    const selected =
document.querySelectorAll(".seat.selected");

    let seatNumbers=[];

    selected.forEach(seat=>{
        seatNumbers.push(seat.innerText);
    });

    localStorage.setItem(
        "seats",
        seatNumbers.join(", ")
    );

    localStorage.setItem(
        "amount",
        selected.length*ticketPrice
    );

    totalPrice.innerHTML=`
    Selected Seats :
    ${selected.length}/${maxTickets}
    <br><br>
    Total Price :
    ₹${selected.length*ticketPrice}
    `;

}

function toggleSeat(seat){

    if(seat.classList.contains("booked"))
        return;

    const selected=
document.querySelectorAll(".seat.selected");

    if(!seat.classList.contains("selected")
    &&
    selected.length>=maxTickets){

        alert("Only "+maxTickets+" seat(s) allowed.");

        return;

    }

    seat.classList.toggle("selected");

    updatePrice();

}

updatePrice();