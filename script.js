function sayhello() {
    alert("أهلاً بك في صفحة لغة التنسيق CSS! نتمنى لك تجربة ممتعة.");
}
const btn = document.getElementById("colorBtn");

btn.addEventListener("click", function () {
    document.body.style.backgroundColor = "#DFF1E5";
});
