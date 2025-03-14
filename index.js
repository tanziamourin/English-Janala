
function learnContainer (){
    
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((response) => response.json())
    .then((data) => displayLearns(data.data));
}

function displayLearns(data){
    const learnBtnContainer = document.getElementById("learn_btn_container");
    for (let lesson of data){
        const dataDiv = document.createElement("div");
        dataDiv.innerHTML =`
        <button class="btn btn-outline btn-sm btn-primary">
        ${lesson.lessonName}
        </button>
        `
        learnBtnContainer.appendChild(dataDiv);
    } 
    
}

// meaing card loading 
 function loadWordsCard(){
    fetch("https://openapi.programming-hero.com/api/level/5")
    .then((response) => response.json())
    .then((data) => displayWordscard (data.data));
 }
const displayWordscard = (data) => {
    const wordcard = document.getElementById("words_card");
    data.forEach(eledment => {
       const cards = document.createElement("div");
       cards.innerHTML = `
                 <div class="rounded-md shadow-md bg-white      gap-5 p-5 mt-5">
                    <h1 class="text-xl font-bold">${eledment.word}</h1>
                    <p class="mt-5">Meaning /Pronounciation</p>
                    <h1 class="text-xl font-bold m-5 text-gray-400">${eledment.meaning}</h1>
                    <div class="flex justify-between m-5">
                        <i class="bg-slate-400 p-2 fa-solid fa-circle-info"></i>
                        <i class="bg-slate-400 p-2 fa-solid fa-volume-high"></i>
                    </div>
                </div>
       `
       wordcard.append(cards)
    });
}
 loadWordsCard()
learnContainer ();
