// 

let compteur=0

let symptomes=["Est ce que vous avez  de la fievre","Est ce que vous avez des vomissements","Est ce que vous avez de la Diarrhe","Est ce que vous avez des maux de tete","Est ce que vous avez de la toux"]
for (let i = 0; i < symptomes.length; i++) {
    let reponse= prompt(symptomes[i])
    if (reponse=="oui") {
        compteur=compteur+20 
    }

}

if (compteur<=40) {
alert("vous score est de"+compteur+ " vous etes en bonne sante ")   
    
}else if (compteur>40 && compteur<=60) {
alert("votre score est de"+compteur+" vous etes malade ")    
}
else{
    alert("votre score est de "+compteur+"vous devez restez en quarantaine")
}