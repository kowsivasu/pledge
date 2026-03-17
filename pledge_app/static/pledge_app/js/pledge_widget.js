(function () {

    // Create container
    const container = document.createElement("div");
    container.id = "pledge-widget-container";

    // Button
    const button = document.createElement("div");
    button.id = "pledge-button";
    button.innerText = "Take Pledge";

    // Popup box
    const formBox = document.createElement("div");
    formBox.id = "pledge-form-box";

    // iframe
    const iframe = document.createElement("iframe");
    iframe.src = "http://localhost:8000/";
    iframe.width = "100%";
    iframe.height = "500";
    iframe.style.border = "none";

    formBox.appendChild(iframe);

    container.appendChild(formBox);
    container.appendChild(button);

    document.body.appendChild(container);

    // Toggle form
    button.onclick = function () {
        if (formBox.style.display === "none" || formBox.style.display === "") {
            formBox.style.display = "block";
        } else {
            formBox.style.display = "none";
        }
    };

})();


    const style = document.createElement("style");
style.innerHTML = `
#pledge-widget-container{
    position:fixed;
    bottom:20px;
    right:20px;
    z-index:9999;
    font-family:Arial;
}

#pledge-button{
    background:#198754;
    color:white;
    padding:12px 20px;
    border-radius:25px;
    cursor:pointer;
    box-shadow:0 4px 10px rgba(0,0,0,0.3);
    text-align:center;
}

#pledge-form-box{
    display:none;
    width:600px;   /* increased width */
    height:600px;  /* optional */
    background:white;
    border-radius:10px;
    overflow:hidden;
    margin-bottom:10px;
    box-shadow:0 6px 20px rgba(0,0,0,0.3);
}
`;
document.head.appendChild(style);
