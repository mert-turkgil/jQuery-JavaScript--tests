$(document).ready(function() {
    $("#myButton").click(function() {
        alert("Button clicked!");
    });
});

$("h1").mouseover(function() {
    $(this).css("color", "blue");
});
$("p").addClass("marker");
$("p").text("This text has been changed using jQuery.");
//h1, yazısını basılan tuşlarla innerText olarak değiştrime
$(document).keydown(function(event) {
    $("h1").text("Key pressed: " + event.key);
});