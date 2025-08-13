document.addEventListener("DOMContentLoaded", function () {
    const articles = document.querySelectorAll("article");
    
    articles.forEach(article => {
        article.addEventListener("mouseenter", function () {
            this.style.transform = "translateY(-10px)";
            this.style.boxShadow = "0px 6px 12px rgba(0, 0, 0, 0.2)";
            this.style.transition = "0.3s ease-in-out";
        });

        article.addEventListener("mouseleave", function () {
            this.style.transform = "translateY(0)";
            this.style.boxShadow = "0px 4px 8px rgba(0, 0, 0, 0.1)";
        });
    });
});
