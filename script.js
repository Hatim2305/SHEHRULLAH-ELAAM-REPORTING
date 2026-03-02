document.addEventListener("DOMContentLoaded", function(){

function openCalendar(){
    document.getElementById("calendarModal").classList.add("show");
}

function closeCalendar(){
    document.getElementById("calendarModal").classList.remove("show");
}

window.openCalendar = openCalendar;
window.closeCalendar = closeCalendar;

const englishStart = new Date(2026,1,17);
const calendarGrid = document.getElementById("calendarGrid");
const startDayOffset = 4;
const todayHijri = 5;

for(let i=0;i<startDayOffset;i++){
    let empty=document.createElement("div");
    calendarGrid.appendChild(empty);
}

for(let i=0;i<30;i++){

    let hijri=i+1;

    let engDate=new Date(englishStart);
    engDate.setDate(englishStart.getDate()+i);

    let engDay=engDate.getDate();
    let engMonth=engDate.getMonth()+1;
    let engYear=engDate.getFullYear();

    let cell=document.createElement("div");
    cell.className="calendar-day";

    if(hijri===todayHijri){
        cell.classList.add("today");
    }

    cell.innerHTML=`
        <div class="hijri-number">${hijri}</div>
        <div class="eng-number">${engDay}/${engMonth}/${engYear}</div>
    `;

    cell.onclick=function(){
        document.querySelectorAll(".calendar-day").forEach(d=>d.classList.remove("selected"));
        cell.classList.add("selected");
        closeCalendar();
    };

    calendarGrid.appendChild(cell);
}

});

function openVideo(){
    document.getElementById("videoModal").classList.add("show");
}

function closeVideo(){
    const modal = document.getElementById("videoModal");
    const video = document.getElementById("elaamVideo");

    video.pause();          // stop video
    video.currentTime = 0;  // reset video

    modal.classList.remove("show");
}

// Close when clicking outside box
function outsideClose(event){
    if(event.target.id === "videoModal"){
        closeVideo();
    }
}

function openPDF(){
    document.getElementById("pdfModal").classList.add("show");
}

function closePDF(){
    document.getElementById("pdfModal").classList.remove("show");
}

function openVideo(){
    document.getElementById("videoModal").classList.add("show");
}



