//Importing all five  wrappers and inputs; couldn't be bothered to make a general functionality
const wrapper1 = document.getElementById("selectWrapper1");
const wrapper2 = document.getElementById("selectWrapper2");
const wrapper3 = document.getElementById("selectWrapper3");
const wrapper4 = document.getElementById("selectWrapper4");
const wrapper5 = document.getElementById("selectWrapper5");

const select1 = document.getElementById("baudrateInput");
const select2 = document.getElementById("flashModeInput");
const select3 = document.getElementById("flashFreqInput");
const select4 = document.getElementById("flashSizeInput");
const select5 = document.getElementById("eraseAllInput");

document.addEventListener("DOMContentLoaded", () => {
  const boxes = document.querySelectorAll('.filebox');

  boxes.forEach(box => {
    let input = box.querySelector('.file-input');
    const nameEl = box.querySelector('.file-name');
    const clearBtn = box.querySelector('.clear-btn');
    const chooseBtn = box.querySelector('.choose-btn');

    function setEmpty() {
      nameEl.textContent = '';
      box.setAttribute('data-state', 'empty');
    }

    function setFilled(filename) {
      nameEl.textContent = filename;
      box.setAttribute('data-state', 'filled');
    }

    function onInputChange() {
      if (input.files && input.files.length > 0) {
        setFilled(input.files[0].name);
      } else {
        setEmpty();
      }
    }

    //Attach listener to current input
    function bindInput() {
      input.addEventListener('change', onInputChange);
    }

    bindInput();

    clearBtn.addEventListener('click', () => {
      //Nothing selected; just ensure empty state
      if (box.getAttribute('data-state') === 'empty') {
        setEmpty();
        return;
      }

      //Replace the input with a fresh clone (this reliably clears selection)
      const newInput = input.cloneNode(true);
      newInput.value = ''; //Make sure value is empty
      input.parentNode.replaceChild(newInput, input);

      //Reassign and rebind
      input = newInput;
      bindInput();

      //Reset UI
      setEmpty();

      //Return focus to the choose button so keyboard users can continue
      if (chooseBtn) chooseBtn.focus();
    });
  });
});





//wrapper1, select1
select1.addEventListener('mousedown', () => {
  wrapper1.classList.add('open');
});

//Remove 'open' class when the select loses focus
select1.addEventListener('blur', () => {
  wrapper1.classList.remove('open');
});

//Remove 'open' on change
select1.addEventListener('change', () => {
  wrapper1.classList.remove('open');
});

  //wrapper2, select2
select2.addEventListener('mousedown', () => {
  wrapper2.classList.add('open');
});

select2.addEventListener('blur', () => {
  wrapper2.classList.remove('open');
});

select2.addEventListener('change', () => {
  wrapper2.classList.remove('open');
});

//wrapper3, select3
select3.addEventListener('mousedown', () => {
  wrapper3.classList.add('open');
});

select3.addEventListener('blur', () => {
  wrapper3.classList.remove('open');
});

select3.addEventListener('change', () => {
  wrapper3.classList.remove('open');
});

//wrapper4, select4
select4.addEventListener('mousedown', () => {
  wrapper4.classList.add('open');
});

select4.addEventListener('blur', () => {
  wrapper4.classList.remove('open');
});

select4.addEventListener('change', () => {
  wrapper4.classList.remove('open');
});


//wrapper5, select5
select5.addEventListener('mousedown', () => {
  wrapper5.classList.add('open');
});

select5.addEventListener('blur', () => {
  wrapper5.classList.remove('open');
});

select5.addEventListener('change', () => {
  wrapper5.classList.remove('open');
});