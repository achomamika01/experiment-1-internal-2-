function validate() {
    let name = document.getElementById('Name').value;
    let code = document.getElementById('code').value;

    if (code == "SAVE20") {
        alert("Submitted successfull");
        return true;
    }
    else {
        alert("appropriate error message");
        return false;
    }
}