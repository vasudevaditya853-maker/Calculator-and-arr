let user_input = document.getElementById('pascode')
let output = document.getElementById('output')
const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;


function passwordChecker() {


const result = strongRegex.test(user_input.value)
    const lengthChecker = () => {

        
        if(result == true){
            output.innerText = 'Your password is strong';
        output.style.color = 'green'}
        else{
            output.innerText = 'your Password is weak, try adding some special char'
            output.style.color = 'red'

        }
        
        // if (user_input.value.length <= 8) {
        //     output.innerText = 'Your password is weak, try adding a special char, or more digits'
        //     output.style.color = 'red'
        // }
        // else {
        //     output.innerText= 'Your pass word is strong'
        //     output.style.color = 'green'
        // }


    }
    console.log(lengthChecker())


}

let hidePassword = () => {
    let input = document.getElementById('pascode')
    let btnn = document.getElementById('show')
    
    let currentType = input.getAttribute('type')
    if(currentType == 'password'){
        input.setAttribute('type', 'text')
        btnn.value = 'hide'
        
    }
else{
    input.setAttribute('type', 'password')
    btnn.value = 'show'
}

}


