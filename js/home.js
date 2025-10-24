//פונקציה  שמשנה את ההמלצה כל 5 שניות - קרוסלת תמונות
let iRec=1;
function createRecommend(){
    let rec = document.getElementById('recommend')
    rec.innerHTML = ""
    if(iRec==4){
    iRec=1;
    }
        
    let imgRec=document.createElement('img')
        imgRec.src = "../pics/דף הבית המלצות"+iRec+".jpg"
        rec.appendChild(imgRec)
        iRec++
}

   let x= setInterval(() => {
        createRecommend()
    }, 5000)





    



