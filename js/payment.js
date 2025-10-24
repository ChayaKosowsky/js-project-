 

 
//כל הקוד עד שורה 220 הועתק מ קוד פן
//עבר שינווים בהתאם לפרויקט שלנו
document.addEventListener('DOMContentLoaded', () => {
    const formSteps = Array.from(document.querySelectorAll('.form-step'));
    const progressSteps = Array.from(document.querySelectorAll('.progress-bar .step'));
    const progressLines = Array.from(document.querySelectorAll('.progress-bar .progress-line'));
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const submitBtn = document.getElementById('submitBtn');
    const form = document.getElementById('multiStepDonationForm');
    const amountBtns = document.querySelectorAll('.amount-btn');
    const diffrentInput = document.getElementById('diffrent');
    const thankYouMessage = document.getElementById('thankYouMessage');

    let currentStep = 0;

    function updateFormSteps() {
        formSteps.forEach((step, index) => {
            step.classList.toggle('active', index === currentStep);
        });
    }

    function updateProgressBar() {
        progressSteps.forEach((step, index) => {
            if (index < currentStep) {
                step.classList.add('completed');
                step.classList.remove('active');
            } else if (index === currentStep) {
                step.classList.add('active');
                step.classList.remove('completed');
            } else {
                step.classList.remove('active', 'completed');
            }
        });

        progressLines.forEach((line, index) => {
            line.classList.toggle('active', index < currentStep);
        });
    }

    function updateNavigationButtons() {
        prevBtn.style.display = currentStep === 0 ? 'none' : 'inline-block';
        
        if (currentStep === formSteps.length - 1) { // Review step
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'inline-block';
        } else {
            nextBtn.style.display = 'inline-block';
            submitBtn.style.display = 'none';
        }
    }

    function validateStep(stepIndex) {
        // debugger
        const currentFormStep = formSteps[stepIndex];
        const inputs = Array.from(currentFormStep.querySelectorAll('input[required], select[required]'));
        let isValid = true;
        currentFormStep.querySelectorAll('.error-message').forEach(el => el.remove());
        inputs.forEach(input => input.classList.remove('invalid'));

        inputs.forEach(input => {
            //    debugger
            let fieldValid = true;
            if (input.type === 'checkbox' && !input.checked) {
                fieldValid = false;
            } else if (input.value.trim() === '') {
                fieldValid = false;
             }
            if (!fieldValid) {
                //  debugger
                isValid = false;
                input.classList.add('invalid');
                const errorMsg = document.createElement('p');
                errorMsg.className = 'error-message';
                errorMsg.textContent = input.type === 'checkbox' ? 'This field is required.' : `Please enter a valid ${input.labels[0]?.textContent.toLowerCase() || 'value'}.`;
                input.parentNode.appendChild(errorMsg);
            }
        });
        if (stepIndex === 1) { // Donation Details step
            const selectedAmountBtn = currentFormStep.querySelector('.amount-btn.selected');
            const diffrent = parseFloat(diffrentInput.value);
            if (!selectedAmountBtn && (isNaN(diffrent) || diffrent <= 0)) {
                isValid = false;
                if (!diffrentInput.classList.contains('invalid')) {
                     diffrentInput.classList.add('invalid');
                    const errorMsg = document.createElement('p');
                    errorMsg.className = 'error-message';
                    errorMsg.textContent = 'Please select an amount or enter a valid custom amount.';
                    diffrentInput.parentNode.insertBefore(errorMsg, diffrentInput.nextSibling);
                }
            } else {
                const existingError = diffrentInput.parentNode.querySelector('.error-message');
                if (existingError) existingError.remove();
                diffrentInput.classList.remove('invalid');
            }
        }

        return isValid;
    }

    function populateReviewDetails() {
        const formData = new FormData(form);   
        // debugger    
        const reviewData = {
            date1: formData.get('date1') || 'N/A',
            time1: formData.get('time1'),
            address1: formData.get('address1')||'N/A',
            phone1: formData.get('phone1') || 'N/A',
           //סוג המוסד-לא עובד!!!!!!!!!!!!!!!!!
           type1: document.querySelector('.amount-btn.selected')?.dataset.amount || '0',
            // frequency: formData.get('diffrent') ? formData.get('diffrent').charAt(0).toUpperCase() + formData.get('diffrent').slice(1) : 'N/A',
            // anonymous: formData.get('anonymous') === 'true' ? 'Yes' : 'No',
            // cardName: formData.get('cardName') || 'N/A',
            cardNumberLast4: (formData.get('cardNumber') || 'XXXX').slice(-4)
        };

        for (const key in reviewData) {
            const element = document.querySelector(`#reviewDetails [data-review="${key}"]`);
            console.log("${key}="+ key);
            console.log(reviewData.key);
            
            
            if (element) {
                element.textContent = reviewData[key];
            }
        }
    }

    nextBtn.addEventListener('click', () => {
        if (validateStep(currentStep)) {
            currentStep++;
            if (currentStep === formSteps.length - 1) { // If moving to review step
                populateReviewDetails();
            }
            updateFormSteps();
            updateProgressBar();
            updateNavigationButtons();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentStep > 0) {
            currentStep--;
            updateFormSteps();
            updateProgressBar();
            updateNavigationButtons();
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateStep(currentStep)) { // Validate the final (review) step for terms
            // Collect all form data
            const formData = new FormData(form);
            // For demo: log data to console
            console.log('Form Submitted!');
            for (let [key, value] of formData.entries()) {
                // Don't log full card details in a real app
                if (key === 'cardNumber' || key === 'cvv' || key === 'expiryDate') {
                     console.log(`${key}: [REDACTED]`);
                } else {
                    console.log(`${key}: ${value}`);
                }
            }
            // Display thank you message
            form.style.display = 'none';
            document.querySelector('.progress-bar-container').style.display = 'none';
            thankYouMessage.style.display = 'block';
        }
    });

    // Amount buttons logic
    amountBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            amountBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            diffrentInput.value = ''; // Clear custom amount if pre-defined is chosen
             // Clear potential error for custom amount
            const errorMsg = diffrentInput.parentNode.querySelector('.error-message');
            if (errorMsg) errorMsg.remove();
            diffrentInput.classList.remove('invalid');
        });
    });

    diffrentInput.addEventListener('input', () => {
        amountBtns.forEach(b => b.classList.remove('selected'));
        if (parseFloat(diffrentInput.value) > 0) {
             // Clear potential error if user starts typing a valid amount
            const errorMsg = diffrentInput.parentNode.querySelector('.error-message');
            if (errorMsg) errorMsg.remove();
            diffrentInput.classList.remove('invalid');
        }
    });

    // Initial setup
    updateFormSteps();
    updateProgressBar();
    updateNavigationButtons();
});
function isOk(type,length){
console.log("type="+type);
console.log("length="+length);


}


//מופעלת בעת סיום ההזמנה
//מרוקנת את סל הקניות של המשתמש
//מעבירה לתצוגת סיום הזמנה
function finish(){
    event.preventDefault()
    let cart=sessionStorage.getItem('myShoppingList')
    cart=JSON.parse(cart)
    cart.splice(0, 50);
    sessionStorage.setItem("myShoppingList", JSON.stringify(cart));
    window.location="../html/finish.html"
    
  
}

