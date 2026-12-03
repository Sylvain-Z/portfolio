'use strict';

/***********************************************************************************/
/* *********************************** DONNEES *************************************/
/***********************************************************************************/




/***********************************************************************************/
/* ********************************** FONCTIONS ************************************/
/***********************************************************************************/


function displayFooter() {

    const footer = document.getElementById('footer');
    footer.innerHTML =
        `
    <div>  
        <a href="index.html"><img src="./assets/images/picto_perso/Logo.png" alt="Accueil" /></a>
        <a href="https://www.linkedin.com/in/Sylvainz" target="_blank"><img src="./assets/images/picto_perso/logo_linkedin.png" alt="LinkedIn" /></a>
        <a href="https://www.behance.net/Sylvainz" target="_blank"><img src="./assets/images/picto_perso/logo_behance.png" alt="Behance" /></a>
    </div>
    <a href="cgu.html"><p>Mentions légales</p></a>
    
            
            `;
}

/************************************************************************************/
/* ******************************** CODE PRINCIPAL **********************************/
/************************************************************************************/

document.addEventListener('DOMContentLoaded', () => {

    displayFooter();
});