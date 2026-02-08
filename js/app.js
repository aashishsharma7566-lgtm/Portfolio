var a = document.querySelectorAll(".box ");
var count = 0;
function nextimg() {
    count++;
    if (count > a.length - 1) {
        count = 0;
    }
    for (var d of a) {
        d.style.transform = `translateX(-${count * 102}%)`
    }
}
// let count = 0 
function prevousimg() {
    count--;
    if (count < 0) {
        count = 0;
    }
    for (var d of a) {
        d.style.transform = `translateX(-${count * 102}%)`
    }
}
// for( let d of a  ){a.addEventListener("click", function () {
//     d.innerHTML = ` <img width="84.30%" class="darkshade" src="images/images/image.png" alt="">`
// })}


const boxes = document.querySelectorAll(".box");
const popup = document.getElementById("popup");
const popupImg = document.getElementById("popup-img");

boxes.forEach(box => {
  box.addEventListener("click", () => {
    const img = box.querySelector("img");
    if (!img) return;

    popupImg.src = img.src;
    popup.classList.remove("hidden");
  });
});

popup.addEventListener("click", () => {
  popup.classList.add("hidden");
});




// forum validation js start here 
let time = document.querySelector('.time');
let date = document.querySelector('.date');

function gettime() {
    let v = new Date();   // fixed var to get date and time
    let dat = v.getDate();   //date
    let hour = v.getHours();    //hours
    let min = v.getMinutes(); //minutes
    let sec = v.getSeconds(); //seconds
    let mon = v.getMonth(); //month
    let year = v.getFullYear(); // year
    let month = v.getMonth(); //months in index no.
    let day = v.getDay();// day in index no  
    let dates = v.getDate();
    console.log(dates);

    let days = ['sun', 'mon', 'tue', 'wed', 'thurs', 'fri', 'sat'];
    let months = ['jan', 'feb', 'mar', 'apr', 'may', 'june', 'july', 'aug', 'sept', 'oct', 'nov', 'dec'];


    // console.log(month);

    let dayna = days[day];
    let monthna = months[month];
    // console.log(v)
    //   console.log(hour, min, sec, dat, mon, year);
    if (sec < 10) sec = 0 + sec
    if (min < 10) min = 0 + min
    if (hour < 10) hour = 0 + hour

    time.innerHTML = `${hour}:${min}:${sec}`
    date.innerHTML = `${dates} ${monthna} ${year}`

}
gettime();
setInterval(gettime, 1000);

// sliding the tabs
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault(); // stop form from submitting

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Name validation
    if (name.length < 2) {
        alert("Name must be at least 2 characters.");
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Enter a valid email address.");
        return;
    }

    // Message validation
    if (message.length < 10) {
        alert("Message must be at least 10 characters.");
        return;
    }

    // If everything is valid
    alert("Form submitted successfully!");
});
