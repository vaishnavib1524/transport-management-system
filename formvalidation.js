const usernameEL=document.querySelector("#username");  
const emailEL=document.querySelector("#email");
const passwordEL=document.querySelector("#password");
const confirmPasswordEL=document.querySelector("#confirm-password");
const form=document.querySelector("#signUp");

const isRequired = value => value === ''?false:true;
const isBetween=(length,min,max) =>length<min||length>max?false:true;

const showError = (input,message)=>{
    const formField=input.parentElement;
    formField.classList.remove('success');
    formField.classList.add('error');
    const error=formField.querySelector('small');
    error.textContent=message;
}

const showSuccess = (input)=>{
    const formField=input.parentElement;
    formField.classList.remove('error');
    formField.classList.add('success');
    const error=formField.querySelector('small');
    error.textContent='';
}

const isEmailValid=(email)=>{
    const re=/^[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z]{2,3}$/;
    return re.test(email);
}

const isPasswordSecure=(password)=>{
    const re=new RegExp(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/);
    return re.test(password);
}

const checkUsername=()=>{
    let valid=false;
    const min=3, max=25;
    const username=usernameEL.value.trim();
    if(!isRequired(username)){
        showError(usernameEL,"Username Cannot Be Empty");
        }
        else if(!isBetween(username.length,min,max)){
            showError(usernameEL,`Username must be between ${min} and${max} characters`);
        }
        else{
            showSuccess(usernameEL);
            valid=true;
        }
    return valid;
    
}

const checkEmail=()=>{
    let valid=false;
    const email=emailEL.value.trim();
    if(!isRequired(email)){
        showError(emailEL,"Email Cannot Be Empty");
        }
        else if(!isEmailValid(email)){
            showError(emailEL,"Email is not valid");
        }
        else{
            showSuccess(emailEL);
            valid=true;
        }
    return valid;
}

const checkPassword=()=>{
    let valid=false;
    const password=passwordEL.value.trim();
    if(!isRequired(password)){
        showError(passwordEL,"Password Cannot Be Empty");
        }
        else if(!isPasswordSecure(password)){
            showError(passwordEL,"Password must be aleast 8 characters that includes 1 lowercase character, 1 uppercase character, 1 number and 1 special character");
        }
        else{
            showSuccess(passwordEL);
            valid=true;
        }
    return valid;
}

const checkConfirmPassword=()=>{
    let valid=false;
    const confirmPassword=confirmPasswordEL.value.trim();
    const password=passwordEL.value.trim();
    if(!isRequired(confirmPassword)){
        showError(confirmPasswordEL,"Confirm Password Cannot Be Empty");
        }
        else if(password!=confirmPassword){
            showError(confirmPasswordEL,"Password does not match");
        }
        else{
            showSuccess(confirmPasswordEL);
            valid=true;
        }
    return valid;
}

form.addEventListener('submit' ,function(e){
    e.preventDefault();
    let isUserNameValid=checkUsername(),isEmailValid=checkEmail(),isPasswordValid=checkPassword(),isConfirmPasswordValid=checkConfirmPassword();
    let isFormValid = isUserNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid;
    if(isFormValid){

    }
});

form.addEventListener('input',function(e){
    switch(e.target.id){
        case 'username':
        checkUsername();
        break;
        case 'email':
        checkEmail();
        break;
        case 'password':
        checkPassword();
        break;
        case 'confirm-password':
        checkConfirmPassword();
        break;
    }
});