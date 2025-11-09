const getSearchBar = document.querySelector("#searchBar");
const getCard = document.querySelector("#card");

const search = () => {
  if (getSearchBar.value === "") {
    Swal.fire({
      icon: "warning",
      title: "Empty Search!",
      text: "Please enter something to search.",
    });
    return;
  }

  getCard.innerHTML = "";
fetch("https://newsdata.io/api/1/latest?apikey=pub_6fbb7dd616114578b785bbda7b575cbf")
  // fetch(
  //   `https://newsdata.io/api/1/latest?apikey=pub_4ced4cdc43774c079c8e92b0097da94b&q=${getSearchBar.value}`
  // )
    .then((res) => res.json())
    .then((data) => {
      if (!data.results || data.results.length === 0) {
        getCard.innerHTML += "<p class='isErr'>No news found.</p>";
      }

      console.log(data.results);
      data.results.map((items) => {
        getCard.innerHTML += `<div class="news-card">
      <img src=${items.image_url} alt="News Image" />
      <div class="news-content">
        <h2>${items.title}</h2>
        <p>${
          items.description
            ? items.description.slice(0, 150) + "..."
            : "No description"
        }</p>
      </div>
    </div>`;
      });
    })
    .catch((err) => {
      console.log(err);
      getCard.innerHTML =
        "<p class='isErr'>Something went wrong. Please try again.</p>";
    });

  getSearchBar.value = "";
};

window.onload = async () => {
  fetch("https://newsdata.io/api/1/latest?apikey=pub_6fbb7dd616114578b785bbda7b575cbf")
  // fetch(
  //   "https://newsdata.io/api/1/latest?apikey=pub_4ced4cdc43774c079c8e92b0097da94b&q=all"
  // )
    .then((res) => res.json())
    .then((data) => {
      console.log(data.results);
      data.results.map((items) => {
        getCard.innerHTML += `<div class="news-card">
      <img src=${items.image_url} alt="News Image" />
      <div class="news-content">
        <h2>${items.title}</h2>
        <p>${
          items.description
            ? items.description.slice(0, 150) + "..."
            : "No description"
        }</p>
      </div>
    </div>`;
      });
    });
};

// const getSearchBar = document.querySelector("#searchBar");
// const getCard = document.querySelector("#card");

// const search = () => {
//   const query = getSearchBar.value.trim();

//   if (query === "") {
//     Swal.fire({
//       icon: "warning",
//       title: "Empty Search!",
//       text: "Please enter something to search.",
//     });
//     return;
//   }

//   getCard.innerHTML = "<p>Loading...</p>";

//   fetch(`https://newsdata.io/api/1/latest?apikey=pub_4ced4cdc43774c079c8e92b0097da94b&q=${query}`)
//     .then((res) => res.json())
//     .then((data) => {
//       if (data.status !== "success" || !data.results || data.results.length === 0) {
//         getCard.innerHTML = "<p class='isErr'>No news found.</p>";
//         return;
//       }

//       getCard.innerHTML = ""; // Clear previous content

//       data.results.forEach((item) => {
//         getCard.innerHTML += `
//           <div class="news-card">
//             <img src="${item.image_url || 'https://via.placeholder.com/300x200?text=No+Image'}" alt="News Image" />
//             <div class="news-content">
//               <h2>${item.title}</h2>
//               <p>${item.description ? item.description.slice(0, 150) + "..." : "No description"}</p>
//             </div>
//           </div>`;
//       });
//     })
//     .catch((err) => {
//       console.error(err);
//       getCard.innerHTML = "<p class='isErr'>Something went wrong. Please try again.</p>";
//     });

//   getSearchBar.value = "";
// };

// // Load default news on page load
// window.onload = () => {
//   getCard.innerHTML = "<p>Loading latest news...</p>";
// fetch("https://newsdata.io/api/1/latest?apikey=pub_6fbb7dd616114578b785bbda7b575cbf")
//   // fetch("https://newsdata.io/api/1/latest?apikey=pub_4ced4cdc43774c079c8e92b0097da94b&q=all")
//     .then((res) => res.json())
//     .then((data) => {
//       if (data.status !== "success" || !data.results || data.results.length === 0) {
//         getCard.innerHTML = "<p class='isErr'>No news found.</p>";
//         return;
//       }

//       getCard.innerHTML = "";

//       data.results.forEach((item) => {
//         getCard.innerHTML += `
//           <div class="news-card">
//             <img src="${item.image_url || 'https://via.placeholder.com/300x200?text=No+Image'}" alt="News Image" />
//             <div class="news-content">
//               <h2>${item.title}</h2>
//               <p>${item.description ? item.description.slice(0, 150) + "..." : "No description"}</p>
//             </div>
//           </div>`;
//       });
//     })
//     .catch((err) => {
//       console.error(err);
//       getCard.innerHTML = "<p class='isErr'>Unable to load latest news.</p>";
//     });
// };
