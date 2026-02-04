//Sélection d'el"ment
const monInput=document.querySelector("input");
const monBouton=document.querySelector("#originalbtn");
const maList=document.getElementById("prisedemsg");
//Ecoute de l'élément
//Action, la logique

monBouton.addEventListener("click", ()=>{
   const monText=monInput.value.trim();
   if (monText !=="") {
      const newLi=document.createElement("li");
      newLi.textContent=monText;
      const btnSupp=document.createElement("button");
      btnSupp.textContent="Supprimer";
      btnSupp.style.marginLeft="10px";
      btnSupp.style.color="white"
      btnSupp.style.backgroundColor="red"
      btnSupp.style.cursor="pointer"
      btnSupp.addEventListener("click", ()=>{
         newLi.remove();
      });
       newLi.appendChild(btnSupp);
       maList.appendChild(newLi);
       monInput.value="";}
   else {
    alert("Veuiyez saisir votre tâche d'abord")
   }})
monBouton.addEventListener("click", ()=>document.body.style.backgroundColor="#f0dca5");
document.body.style.backgroundColor="#f0dca5";//Si l'utilisateur clique le bouton ...
monBouton.addEventListener("mouseover", ()=>monBouton.style.backgroundColor="blue"); //Si l'utilisateur survole le bouton ça change de couleur
monBouton.addEventListener("mouseout", ()=>monBouton.style.
backgroundColor="#0bda0e"); //Si l'utilisateur survole le bouton
