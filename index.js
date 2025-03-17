function learnContainer() {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((response) => response.json())
        .then((data) => displayLearns(data.data));
}

function removeActiveClass() {
    const activebuttons = document.getElementsByClassName("active");
    for (let btn of activebuttons) {
        btn.classList.remove("active");
    }
}

const loadData = (level_no) => {
     // Show the loading spinner
     document.getElementById('loading-spinner').classList.remove('hidden');
    const url = `https://openapi.programming-hero.com/api/level/${level_no}`;
    fetch(url)
        .then((response) => response.json())
        .then((data) => {
            removeActiveClass();
            const clickrButton = document.getElementById(`btn-${level_no}`);
            clickrButton.classList.add("active");
            displayWordscard(data.data);
        });
}

const loadDetails = (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    fetch(url)
        .then((response) => response.json())
        .then((data) => displayWordsDetails(data.data));
}

const displayWordsDetails = (data) => {
    document.getElementById("word_modal").showModal();
    const detailsContainer = document.getElementById("details-container");
    detailsContainer.innerHTML = `
        <div class="rounded-md shadow-md bg-white p-5">
            <h1 class="text-2xl font-bold">${data.word} (<i class="fa-solid fa-microphone"></i> ${data.pronunciation || ' '})</h1>
            <h2 class="font-bold mt-4">Meaning</h2>
            <p>${data.meaning || 'অর্থ নেই'}</p>
            <h2 class="font-bold mt-4">Example</h2>
            <p>${data.sentence || ' '}</p>
            <h2 class="font-bold mt-4">সমার্থক শব্দ গুলো</h2>
            <div class="flex gap-2 mt-2">
                ${data.synonyms && data.synonyms.length > 0
                    ? data.synonyms.map(syn => `<button class="bg-gray-200 px-3 py-1 rounded">${syn}</button>`).join('')
                    : '<p></p>'}
            </div>
            <button onclick="document.getElementById('word_modal').close()" class="bg-purple-700 text-white px-4 py-2 rounded mt-5">
                Complete Learning
            </button>
        </div>
    `;
}

function displayLearns(data) {
    

    const learnBtnContainer = document.getElementById("learn_btn_container");
    learnBtnContainer.innerHTML = "";
    for (let lesson of data) {
        const dataDiv = document.createElement("div");
        dataDiv.innerHTML = `
            <button id="btn-${lesson.level_no}" onclick="loadData(${lesson.level_no})" class="btn btn-outline btn-sm btn-primary">
         <img src="assets/fa-book-open.png" alt="Learn" class=""> Lesson-${lesson.level_no}
            </button>
        `;
        learnBtnContainer.appendChild(dataDiv);
        

    
}

}

// Display word cards
const displayWordscard = (data) => {
    
    const wordcard = document.getElementById("words_card");
    const defaultCard = document.getElementById("default-card");

    // ✅ Hide default card when words are shown

    if (defaultCard) defaultCard.classList.add('hidden');
    if (wordcard) wordcard.classList.remove('hidden');

    wordcard.innerHTML = "";
    if (data.length == 0) {
        wordcard.innerHTML = `
            <div class="col-span-full flex flex-col justify-center items-center py-24">
                <img class="w-[150px]" src="assets/alert-error.png" alt="">
                <p class="text-sm m-5 font-light text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h1 class="text-3xl font-bold">নেক্সট Lesson এ যান</h1>
            </div>
        `;
        document.getElementById('loading-spinner').classList.add('hidden');
        return;
    }
    data.forEach(element => {
        const cards = document.createElement("div");
        cards.innerHTML = `
            <div class="hover:bg-gray-300 cursor-pointer rounded-md shadow-md bg-white gap-3 ml-4 mr-4 p-5 my-5">
                <h1 class="text-2xl font-bold">${element.word}</h1>
                <p class="mt-5">Meaning / Pronunciation</p>
                <h1 class="text-2xl font-bolder m-5 ">${element.meaning || 'অর্থ নেই' }</h1>
                <div class="flex justify-between m-5">
                    <i onclick="loadDetails('${element.id}')" class="bg-slate-400 p-2 fa-solid fa-circle-info"></i>
                    <i class="bg-slate-400 p-2 fa-solid fa-volume-high"></i>
                </div>
            </div>
        `;
        wordcard.append(cards);
    });
    // Hide the loading spinner when the words are displayed
    document.getElementById('loading-spinner').classList.add('hidden');
}
 
   

// Show alert card function
// Login function with SweetAlert2
function validateLogin(event) {
    event.preventDefault();  // Prevent the form from submitting

    const name = document.getElementById('name').value;
    const password = document.getElementById('password').value;

    if (name === "") {
        Swal.fire({
            title: "আপনার নাম লিখুন।",
            icon: "error",
            draggable: true
        });
        return false;  // Prevent form submission
    }

    if (password === "") {
        Swal.fire({
            title: "পাসওয়ার্ড দিন।",
            icon: "error",
            draggable: true
        });
        return false;  // Prevent form submission
    }

    if (password !== "123456") {
        Swal.fire({
            title: "ভুল পাসওয়ার্ড! আপনার বৈধ পাসওয়ার্ড লিখুন",
            icon: "error",
            draggable: true
        });
        return false;  // Prevent form submission
    }

    // Success: Show success message, hide Banner, and display sections
    Swal.fire({
        title: "লগইন সফল হয়েছে!",
        icon: "success",
        draggable: true
    });

    document.getElementById('hero_section').classList.add('hidden');
    document.getElementById('nav').classList.remove('hidden');
    document.getElementById('learn_section').classList.remove('hidden');
    document.getElementById('faq-secton').classList.remove('hidden');
    return true;
}

// Logout functionality
function logout(event) {
    event.preventDefault();
    // Hide the Navbar, Learn Section, and FAQ Section
    document.getElementById('nav').classList.add('hidden');
    document.getElementById('learn_section').classList.add('hidden');
    document.getElementById('faq-secton').classList.add('hidden');
    document.getElementById('hero_section').classList.remove('hidden');
}

// Get Started button click event
document.getElementById('getStartedButton').addEventListener('click', validateLogin);


// Initial load
learnContainer();
