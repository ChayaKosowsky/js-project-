
//לאחר התשלום מוחקים מהמחסנית את ההגדרות האישיות של המשתמש הנוכחי 
//  ולאחר 2 שניות עובר לדף הבית 
function end(){
    localStorage.setItem('backgroungColor',null)
    localStorage.setItem('backgroungColor',null)   
    localStorage.setItem('fontFamily',null)
    localStorage.setItem('fontSize',null)
     sessionStorage.setItem('last',"אורח")

    let x=setInterval(()=>{
        window.location="../html/home.html"
        },2000)
}

