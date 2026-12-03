'use strict';

/***********************************************************************************/
/* *********************************** DONNEES *************************************/
/***********************************************************************************/


/*  Projets  */

const toggleShow = document.getElementsByClassName('toggleshow');
const toggleHide = document.getElementsByClassName('toggleHide');
const content = document.getElementsByClassName('contentToToggle');

/* Liste des compétences */

const skillsIllustration = document.getElementsByClassName('recto');
const skillsList = document.getElementsByClassName('verso');
const skillsShow = document.getElementsByClassName('skillsShow');
const skillsHide = document.getElementsByClassName('skillsHide');

/* Les popups */

const popups = document.getElementsByClassName('popup_ctn');
const openBtn = document.getElementsByClassName('openPopup_btn');
const closeBtn = document.getElementsByClassName('closePopup_btn');

/***********************************************************************************/
/* ********************************** FONCTIONS ************************************/
/***********************************************************************************/


/* TOGGLE CHEVRONS PROJECTS */

function showContent() {
    for (let i = 0; i < toggleShow.length; i++) {
        toggleShow[i].addEventListener('click', (e) => {
            e.stopPropagation();
            content[i].classList.remove('toggle');
            toggleHide[i].classList.add('fa-solid', 'fa-chevron-up', 'fa-xl');
            toggleShow[i].classList.remove('fa-solid', 'fa-chevron-down', 'fa-xl');
        });
    }
}
function hideContent() {
    for (let i = 0; i < toggleHide.length; i++) {
        toggleHide[i].addEventListener('click', (e) => {
            e.stopPropagation();
            content[i].classList.add('toggle');
            toggleHide[i].classList.remove('fa-solid', 'fa-chevron-up', 'fa-xl');
            toggleShow[i].classList.add('fa-solid', 'fa-chevron-down', 'fa-xl');
        });
    }
}

/* OPEN POPUP ON CARD CLICK */

function openPopupOnCardClick() {
    const projectCards = document.querySelectorAll('#projects .card');
    const popupContainers = document.querySelectorAll('.popup_ctn');

    projectCards.forEach((card, index) => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            // Vérifier si une popup est déjà ouverte
            const popupAlreadyOpen = document.querySelector('.popup_ctn.active');
            if (popupAlreadyOpen) return;

            // Désactiver le cursor pointer quand la popup s'ouvre
            projectCards.forEach(c => c.style.cursor = 'default');

            if (popupContainers[index]) {
                popupContainers[index].style.display = 'flex';
                popupContainers[index].classList.add('active');
                document.body.classList.add('noscroll');

                const defaultTab = popupContainers[index].querySelector('.tab-button');
                if (defaultTab) {
                    defaultTab.click();
                }
            }
        });
    });
}

/* TOGGLE POPUPS PROJECTS */

function openPopUp() {
    for (let i = 0; i < openBtn.length; i++) {
      openBtn[i].addEventListener('click', () => {
          // Vérifier si une popup est déjà ouverte
          const popupAlreadyOpen = document.querySelector('.popup_ctn.active');
          if (popupAlreadyOpen) return;

          popups[i].style.display = 'flex';
          popups[i].classList.add("active");
          document.body.classList.add("noscroll");

          const defaultTab = popups[i].querySelector('.tab-button');
          if (defaultTab) {
            defaultTab.click();
          }
        });
    }
}
function closePopUp() {
    for (let i = 0; i < closeBtn.length; i++) {
            closeBtn[i].addEventListener('click', () => {
              const projectCards = document.querySelectorAll('#projects .card');
              projectCards.forEach(card => card.style.cursor = 'pointer');

              popups[i].style.display = 'none';
              popups[i].classList.remove("active");
              document.body.classList.remove("noscroll");
        });
    }
}

function closePopUpOnBackdropClick() {
    const popupContainers = document.querySelectorAll('.popup_ctn');

    popupContainers.forEach((container) => {
        container.addEventListener('click', (e) => {
            if (!e.target.closest('.popup_box')) {
                const projectCards = document.querySelectorAll('#projects .card');
                projectCards.forEach(card => card.style.cursor = 'pointer');

                container.style.display = 'none';
                container.classList.remove("active");
                document.body.classList.remove("noscroll");
            }
        });
    });
}

function openTab(evt, tabId) {
  const popupBox = evt.currentTarget.closest('.popup_box');

  const tabs = popupBox.querySelectorAll('.tab-content');
  const buttons = popupBox.querySelectorAll('.tab-button');

  // Cacher tous les contenus
  tabs.forEach(tab => {
    tab.style.display = 'none';
  });

  // Retirer l'état actif de tous les boutons
  buttons.forEach(btn => {
    btn.classList.remove('active');
  });

  // Afficher l'onglet sélectionné
  const selectedTabs = popupBox.querySelectorAll(`#${tabId}`);
  selectedTabs.forEach(tab => {
    tab.style.display = 'flex';
  });

  // Marquer le bouton comme actif
  evt.currentTarget.classList.add('active');
}

/* TOGGLE SKILLS LIST */

function showList() {
    for (let i = 0; i < skillsIllustration.length; i++) {
        skillsIllustration[i].addEventListener('click', () => {
            skillsList[i].classList.remove('hiddenList');
            skillsShow[i].classList.remove('fa-solid', 'fa-chevron-down', 'fa-xl');
            skillsHide[i].classList.add('fa-solid', 'fa-chevron-up', 'fa-xl');
        });
    }
}
function hideList() {
    for (let i = 0; i < skillsIllustration.length; i++) {
        skillsList[i].addEventListener('click', () => {
            skillsList[i].classList.add('hiddenList');
            skillsShow[i].classList.add('fa-solid', 'fa-chevron-down', 'fa-xl');
            skillsHide[i].classList.remove('fa-solid', 'fa-chevron-up', 'fa-xl');
        });
    }
}

  /* BACK TO TOP */
  function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* Show back-to-top after scrolling */
  function initBackToTopVisibility() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;
    const threshold = 200; // px
    const update = () => {
      if (window.scrollY > threshold) btn.classList.add('visible');
      else btn.classList.remove('visible');
    };
    update();
    window.addEventListener('scroll', update);
  }

/************************************************************************************/
/* ******************************** CODE PRINCIPAL **********************************/
/************************************************************************************/

document.addEventListener('DOMContentLoaded', () => {

    showContent();
    hideContent();
    openPopupOnCardClick();
    openPopUp();
    closePopUp();
    closePopUpOnBackdropClick();

    showList();
    hideList();
    initBackToTop();
    initBackToTopVisibility();
});