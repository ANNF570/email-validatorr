 console.log("this is my Script");

 document.addEventListener("DOMContentLoaded", function() {
     let submitbtn = document.getElementById("submitbtn");

     submitbtn.addEventListener("click", async() => {
         console.log("clicked!");

         let key = "ema_live_K7OeeuxI2hkEyPHFzf1Y4k8LpzlT9feMnufAM7us";
         let email = document.getElementById("username").value.trim();

         if (!email) {
             document.getElementById("resultcont").innerHTML = "<div style='color: red;'>Please enter an email address.</div>";
             return;
         }

         let url = `https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`;
         try {
             let res = await fetch(url);
             let result = await res.json();

             let str = ``;
             for (let key of Object.keys(result)) {
                 str += `<div><strong>${key}</strong>: ${result[key] ?? 'N/A'}</div>`;
             }

             document.getElementById("resultcont").innerHTML = str;
         } catch (error) {
             console.error(error);
             document.getElementById("resultcont").innerHTML = "<div style='color: red;'>Error fetching data. Please try again.</div>";
         }
     });
 });