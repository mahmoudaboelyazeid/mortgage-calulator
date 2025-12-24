document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("amount").focus();
})

function validateInputs(amount, rate, term) {
  if (isNaN(amount) || amount <= 0) {
    Swal.fire("Error", "Enter valid Amount", "error");
    return false;
  }
  if (isNaN(rate) || rate <= 0) {
    Swal.fire("Error", "Enter valid interest rate", "error");
    return false;
  }
  if (isNaN(term) || term <= 0) {
    Swal.fire("Error", "Enter valid term", "error");
    return false;
  }
  return true;
}


function Mortgageinputvalue() {
  // Defining variables

  // ملبغ القرض الي هناخدو من البنك 
  let input_amount = Number(document.getElementById("amount").value);
  // مده القرض 
  let input_term = Number(document.getElementById("term").value);
  // نسبه الفائده
  let input_rate = Number(document.getElementById("rate").value);

  if (!validateInputs(input_amount, input_rate, input_term)) return;
  // عدد الشهور
  // البنوك بتحسب الأقساط شهري
  // فـ نحول السنين لشهور
  let months = input_term * 12;

  // نسبه الفائده ف الشهر
  // التحويل بيتم على مرحلتين:
  // من % لرقم عشري
  // من سنوي لشهري
  let month_rate = (input_rate / 100) / 12;

  // معادلة القسط الشهري (Repayment Mortgage)
  let monthly_payment = input_amount *
    (month_rate * Math.pow(1 + month_rate, months)) /
    (Math.pow(1 + month_rate, months) - 1);

  // total payment
  let total_payment = monthly_payment * months;


  // تغير المحتوي 
  let result = document.getElementById("res");
  result.innerHTML = `
  
<div class="your_result d-flex justify-content-center flex-column p-5">
  <h2>your result</h2>

  <div class="text_result">

    <p>your results are shown below based on the information <br> you provided . to adjust the results , edit the
      form and click "calculate repayments" agian.</p>

    <div class="price">
      <p class="p">your monthly repayments</p>
      <p class="pound">
        <span><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor"
          class="bi bi-currency-pound" viewBox="0 0 16 16">
          <path
            d="M4 8.585h1.969c.115.465.186.939.186 1.43 0 1.385-.736 2.496-2.075 2.771V14H12v-1.24H6.492v-.129c.825-.525 1.135-1.446 1.135-2.694 0-.465-.07-.913-.168-1.352h3.29v-.972H7.22c-.186-.723-.372-1.455-.372-2.247 0-1.274 1.047-2.066 2.58-2.066a5.3 5.3 0 0 1 2.103.465V2.456A5.6 5.6 0 0 0 9.348 2C6.865 2 5.322 3.291 5.322 5.366c0 .775.195 1.515.399 2.247H4z" />
        </svg></span>
        <span>${monthly_payment.toFixed(2)}</span>
      </p>
      <hr>
        <p class="p">total you 'll repay over the therm</p>
        <p>
          <span><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor"
            class="bi bi-currency-pound" viewBox="0 0 16 16">
            <path
              d="M4 8.585h1.969c.115.465.186.939.186 1.43 0 1.385-.736 2.496-2.075 2.771V14H12v-1.24H6.492v-.129c.825-.525 1.135-1.446 1.135-2.694 0-.465-.07-.913-.168-1.352h3.29v-.972H7.22c-.186-.723-.372-1.455-.372-2.247 0-1.274 1.047-2.066 2.58-2.066a5.3 5.3 0 0 1 2.103.465V2.456A5.6 5.6 0 0 0 9.348 2C6.865 2 5.322 3.291 5.322 5.366c0 .775.195 1.515.399 2.247H4z" />
          </svg></span>
          <span class="mm">${total_payment.toFixed(2)}</span>
        </p>
    </div>

  </div>

</div>
  `
}


// حساب interest only


function interestinputvalue() {

  let input_amount = Number(document.getElementById("amount").value);
  let input_rate = Number(document.getElementById("rate").value);
  let input_term = Number(document.getElementById("term").value);

  if (!validateInputs(input_amount, input_rate, input_term)) return;

  let months = input_term * 12;
  let month_rate = (input_rate / 100) / 12;
  let monthly_payment = input_amount * month_rate; // Interest-only monthly

  let total_payment = monthly_payment * months;

  // عرض النتيجة
  let result = document.getElementById("res");
  result.innerHTML = `
  
  <div class="your_result d-flex justify-content-center flex-column p-5">
  <h2>your result</h2>
  
  <div class="text_result">
  
  <p>your results are shown below based on the information <br> you provided . to adjust the results , edit the
  form and click "calculate repayments" agian.</p>
  
  <div class="price">
  <p class="p">your monthly repayments</p>
  <p class="pound">
  <span><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor"
  class="bi bi-currency-pound" viewBox="0 0 16 16">
  <path
  d="M4 8.585h1.969c.115.465.186.939.186 1.43 0 1.385-.736 2.496-2.075 2.771V14H12v-1.24H6.492v-.129c.825-.525 1.135-1.446 1.135-2.694 0-.465-.07-.913-.168-1.352h3.29v-.972H7.22c-.186-.723-.372-1.455-.372-2.247 0-1.274 1.047-2.066 2.58-2.066a5.3 5.3 0 0 1 2.103.465V2.456A5.6 5.6 0 0 0 9.348 2C6.865 2 5.322 3.291 5.322 5.366c0 .775.195 1.515.399 2.247H4z" />
  </svg></span>
  <span>${monthly_payment.toFixed(2)}</span>
  </p>
  <hr>
  <p class="p">total you 'll repay over the therm</p>
  <p>
  <span><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor"
  class="bi bi-currency-pound" viewBox="0 0 16 16">
  <path
  d="M4 8.585h1.969c.115.465.186.939.186 1.43 0 1.385-.736 2.496-2.075 2.771V14H12v-1.24H6.492v-.129c.825-.525 1.135-1.446 1.135-2.694 0-.465-.07-.913-.168-1.352h3.29v-.972H7.22c-.186-.723-.372-1.455-.372-2.247 0-1.274 1.047-2.066 2.58-2.066a5.3 5.3 0 0 1 2.103.465V2.456A5.6 5.6 0 0 0 9.348 2C6.865 2 5.322 3.291 5.322 5.366c0 .775.195 1.515.399 2.247H4z" />
  </svg></span>
  <span class="mm">${total_payment.toFixed(2)}</span>
  </p>
  </div>
  
  </div>
  
  </div>
  `
}

document.getElementById("rem_val").addEventListener("click", () => {
  document.getElementById("amount").value = "";
  document.getElementById("term").value = "";
  document.getElementById("rate").value = "";

  let result = document.getElementById("res");
  result.innerHTML = `
      <div class="content text-center">
        <img
          src="mortgage-repayment-calculator-main/mortgage-repayment-calculator-main/assets/images/illustration-empty.svg"
          loading="lazy" alt="">
        <div class="text">
          <h2>results shown here </h2>
          <p>complete the form and click" calculate repayment " to see what your monthly repayments would be. </p>
        </div>
      </div>
  `
  document.getElementById("amount").focus();
});

let calc_btn = document.getElementById("calc_btn");
calc_btn.addEventListener("click", () => {
  let selected = document.querySelector('input[name="mortgageType"]:checked').value
  if (selected === "repayment") {
    Mortgageinputvalue();  // الحساب العادي 
  }
  else if (selected === "interest") {
    interestinputvalue();
  }
});