import moment from "moment";

function numberToWords(num) {
  const a = [
    "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
    "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
    "Sixteen", "Seventeen", "Eighteen", "Nineteen"
  ];
  const b = [
    "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
  ];
  
  const inWords = (n) => {
    if (n < 20) return a[n];
    if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
    if (n < 1000) return a[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " + inWords(n % 100) : "");
    if (n < 1000000) return inWords(Math.floor(n / 1000)) + " Thousand" + (n % 1000 ? " " + inWords(n % 1000) : "");
    return "";
  };
  
  return inWords(num).trim();
}

export const generateInvoiceHTML = (invoiceData) => {
const   num = Math.floor(Math.random() * 9_000_000_0000) + 1_000_000_0000;
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>IOSF Payment Receipt</title>
  <style>
    body { margin:0; padding:0; font-family: Arial, sans-serif; background:#fff; color:#000; }
    table { border-collapse: collapse; width: 100%; }
    .container { max-width:650px; margin:20px auto; border:1px solid #000; padding:20px; }
    .header { text-align:center; border-bottom:2px solid #000; padding-bottom:5px; margin-bottom:20px; }
    .info-table, .particulars-table { width:100%; border:1px solid #000; margin-bottom:15px; }
    .info-table th, .info-table td, .particulars-table th, .particulars-table td {
      border:1px solid #000; padding:6px; font-size:14px; text-align:left;
    }
    .section-title { font-weight:bold; text-decoration:underline; margin:10px 0; }
    .footer { font-size:12px; margin-top:20px; border-top:1px solid #000; padding-top:10px; }
  </style>
</head>
<body>
  <div class="container">
      <!-- Header -->
    <div class="header">
      <h2>Interschool Olympiad and Sports Federation</h2>
      <p>www.interschoolosf.in</p>
      <p>Phone: +91 93265 84482 | Email: info@interschoolosf.in</p>
    </div>

    <!-- Basic Details -->
    <table class="info-table">
      <tr>
        <th>Pin No</th><td>${num}</td>
        <th>Date</th><td>${moment().format("DD-MMM-YYYY")}</td>
      </tr>
      <tr>
        <th>Student Name</th><td>${invoiceData.fullName || 'N/A'}</td>
        <th>DOB</th><td>${invoiceData.dateOfBirth || 'N/A'}</td>
      </tr>
      <tr>
        <th>Primary Phone</th><td>+91-${invoiceData.primaryPhone || 'N/A'}</td>
        <th>Class</th><td>${invoiceData.classStandard || 'N/A'}<sup>th</sup></td>
      </tr>
      <tr>
        <th>Email</th><td colspan="3">${invoiceData.email || 'N/A'}</td>
      </tr>
      <tr>
        <th>Father's Name</th><td>${invoiceData.fatherName || 'N/A'}</td>
        <th>Father's Phone</th><td>${invoiceData.fatherPhone || 'N/A'}</td>
      </tr>
      <tr>
        <th>Mother's Name</th><td>${invoiceData.motherName || 'N/A'}</td>
        <th>Mother's Phone</th><td>${invoiceData.motherPhone || 'N/A'}</td>
      </tr>
    </table>

    <!-- Particulars (Olympiad, Books, Sports) -->
    <!-- <div class="section-title">Particulars</div> -->
    <table class="particulars-table">
      <tr>
        <th>Particulars</th><th>Amount (₹)</th>
      </tr>
      ${
        invoiceData.sportsEvents?.map(o => `<tr><td>Sports - ${o.title}</td><td>${o.price}</td></tr>`)
      }
      ${
     
        invoiceData.book &&   `<tr><td>Book - ${ invoiceData.examsEvents.filter((exam) => exam.subject != "Essay writing").map((item)=>item.title)}</td><td>${invoiceData.examsEvents.filter((exam) => {return exam.subject != "Essay writing"}).length * Number(249)}</td></tr>`
      }
      ${
        invoiceData.examsEvents?.map(s => `<tr><td>Olympiad - ${s.title}</td><td>${s.price}</td></tr>`)
      }
    </table>

    <!-- Total -->
    <p><strong>Grand Total:</strong> ${invoiceData.sportsEvents.reduce((total, item) => {return total + Number(item?.price || 0)}, 0) + invoiceData.examsEvents.reduce((total, item) => {return total + Number(item?.price || 0)}, 0) + invoiceData.examsEvents.filter((exam) => {return exam.subject != "Essay writing"}).length * 249}</p>
    <p><strong>Amount in Words:</strong> ${numberToWords(invoiceData.sportsEvents.reduce((total, item) => {return total + Number(item?.price || 0)}, 0) + invoiceData.examsEvents.reduce((total, item) => {return total + Number(item?.price || 0)}, 0) + invoiceData.examsEvents.filter((exam) => {return exam.subject != "Essay writing"}).length * 249)}</p>

    <!-- Terms & Conditions -->
    <div class="footer">
      <p><strong>Terms & Conditions:</strong></p>
      <ul>
        <li>Registration fees are not refundable.</li>
        <li>
                          <strong>Hall Ticket / Admit Card Information : </strong> 
Hall tickets (admit cards) will be sent to all registered candidates on their email ID in the first week of November.
The hall ticket will include:
<strong>

Exam Venue,

Exam Date,

Exam Timing
</strong>


Students are requested to check their email carefully and carry the hall ticket on the day of the Olympiad exams and sports events.
                          </p>             
      </ul>
    </div>
  </div>
</body>
</html>
  `;
};
