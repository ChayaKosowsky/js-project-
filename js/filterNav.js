let am=0
//פונקציה המסננת מוצרים ע"פ קטגוריות
function filterT() {
    //filter מכניס את כל המוצרים הנבחרים ל 
    let arrR = localStorage.getItem('rental')
    arrR = JSON.parse(arrR)
    let result1 = arrR.filter(checkCat);
    let arrF = localStorage.getItem('filter')
    if (arrF != null) {
        let old = localStorage.getItem('filter')
        old = JSON.parse(old)
        old.splice(0, arrF.length);
        localStorage.setItem("filter", JSON.stringify(old));
    }
    arrF = localStorage.getItem('filter')

    //שמירת המוצרים הנבחרים
    for (let i = 0; i < result1.length; i++) {
        let newP = {
            id: result1[i].id,
            category: result1[i].category,
            name: result1[i].name,
            price: result1[i].price,
            age: result1[i].age,
            size: result1[i].size,
            img: result1[i].img,
            amount: 0

        }
        console.log(newP);
        
        if (arrF == null)
            arrF = [newP]
        else {
            arrF = JSON.parse(arrF)
            arrF.push(newP)

        }
        arrF = JSON.stringify(arrF)
        localStorage.setItem('filter', arrF)
    }
}

//סינון ע"פ קטגוריה - פונקצית הסינון אליה פונקצית הסינון הקודמת שולחת
function checkCat(cat) {

    return event.currentTarget.innerText == cat.category

}

//פונקציית הפניה לחנות
function goStore() {
    window.location = "../html/store.html"
}


