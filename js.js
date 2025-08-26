document.getElementById("searchForm").addEventListener("submit", function(event) {
      event.preventDefault(); // evita que se recargue la página
      let query = document.getElementById("searchInput").value.toLowerCase();

      if (query === "gato") {
        window.location.href = "https://i.pinimg.com/originals/73/0d/75/730d75ed729397068c7a89fa7476e305.gif"; // link al que quieres ir
      } else {
        alert("No encontré resultados para: " + query);
      }
    });