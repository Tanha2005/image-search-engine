const searchForm = document.getElementById("search-form");
const searchBox = document.getElementById("search-box");
const searchResult = document.getElementById("search-result");
const showMorebtn = document.getElementById("show-more-btn");

// unplash thke menu - devloper api - registr as api -new application -niche key ase- access key niye - veiw document- set photo by keyword-nice api link---https://api.unsplash.com/search/photos--...made https://api.unsplash.com/search/photos?page=1&query=office&client_id=ad3quylkWaNj8bzlLwhqVrhJmroEFgpN0IDASW1qaMA
// acces key- 

const accesskey = "ad3quylkWaNj8bzlLwhqVrhJmroEFgpN0IDASW1qaMA";

let keyword = "";
let page = 1;

async function searchImage(){
    keyword = searchBox.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accesskey}&per_page=12`;

    const response = await fetch(url);
    const data = await response.json();

     if (page === 1) {
        searchResult.innerHTML = "";
    }

   const results = data.results;
   
   results.map((result) =>{
    const image = document.createElement("img");
    image.src = result.urls.small;
    const imageLink = document.createElement("a");
    imageLink.href=result.links.html;
    imageLink.target="_blank";

    imageLink.appendChild(image);
    searchResult.appendChild(imageLink);
   })
   showMorebtn.style.display="block";
}
searchForm.addEventListener("submit",(e) =>{
e.preventDefault();
page = 1;
searchImage();
})

showMorebtn.addEventListener("click", ()=>{
    page++;
    searchImage();
})