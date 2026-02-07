const numberContainer= document.querySelector('.rating-state__number-container') ;
const  numberCurrent = document.querySelector('.thankyou-state__rating-result--newNumber');
const submitBtn = document.querySelector('.rating-state__btn');
const ratingState = document.querySelector('.rating-state');
const thankyouState = document.querySelector('.thankyou-state');

 
numberContainer.addEventListener('click', (e)=>{
    let numberSelected = e.target.innerText;
    numberCurrent.innerText = numberSelected;
    if(numberSelected > 0 || numberSelected <= 5){
        submitBtn.addEventListener('click', ()=>{
        ratingState.style.display = 'none';
        thankyouState.style.display = 'flex';
  
        });
    }
});


