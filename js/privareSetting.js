//מחלץ את הבחירה של המשתמש ושומר אותה במחסנית
function saveSettings() {
    const backgroungColor = document.getElementById("backgroungColor").value;
    const colorTitle = document.getElementById("colorTitle").value;
    const fontFamily = document.getElementById("fontFamily").value;
    let fontSize = document.getElementById("fontSize").value;
    if(fontSize==null ||fontSize<0){
        fontSize=14
    }
    localStorage.setItem("backgroungColor", backgroungColor);
    localStorage.setItem("colorTitle", colorTitle);
    localStorage.setItem("fontFamily", fontFamily);
    localStorage.setItem("fontSize", fontSize);
    

    applySettings();
}
// מופעלת בעת טעינת כל הדפים - מבצע בפועל את השינויים
function applySettings() {
    const colorBackgroung = localStorage.getItem("backgroungColor");
    const colorTitle = localStorage.getItem("colorTitle");
    const fontFamily = localStorage.getItem("fontFamily");
    const fontSize = localStorage.getItem("fontSize");
    if (colorBackgroung) document.body.style.backgroundColor = colorBackgroung;
    if (colorTitle) document.body.style.color = colorTitle;
    if (fontFamily) document.body.style.fontFamily = fontFamily;
    if (fontSize) document.body.style.fontSize = fontSize + "px";
}

