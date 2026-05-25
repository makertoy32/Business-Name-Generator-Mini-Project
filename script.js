/* Adjectives: 
Fire 
Amazing
Super
Duper
Core


Shop name:
Engine
Foods
Garments
Speaker
Mart

End Words:
Hub
Limited
Bros
Solutions
Ventures



*/
let p = document.getElementById("Bnames")


function ChooseName1(){
switch (Math.floor(Math.random()*20)) {
    case 0:
        return("Agile")
        break;
    case 1:
        return("Nova")
        break;
    case 2:
        return("Prime")
        break;
    case 3:
        return("Vertex")
        break; 
    case 4:
        return("Core")
        break;
    case 5:
        return("Nexus")
        break;
    case 6:
        return("Elite")
        break;
    case 7:
        return("Quantum")
        break;
    case 8:
        return("Bright")
        break;
    case 9:
        return("Dynamic")
        break;
    case 10:
        return("Blue")
        break;
    case 11:
        return("Golden")
        break;
    case 12:
        return("Rapid")
        break;
    case 13:
        return("Fusion")
        break;
    case 14:
        return("Vision")
        break;
    case 15:
        return("Pioneer")
        break;
    case 16:
        return("Titan")
        break;
    case 17:
        return("Infinity")
        break;
    case 18:
        return("Smart")
        break;
    case 19:
        return("Peak")
        break;       
    default:
        break;
}
}



function ChooseName2() {
    switch (Math.floor(Math.random()*20)) {
    case 0:
        return("Engine")
        break;
    case 1:
        return("Foods")
        break;
    case 2:
        return("Garments")
        break;
    case 3:
        return("Mart")
        break; 
    case 4:
        return("System")
        break;
    case 5:
        return("Mind")
        break;
    case 6:
        return("Industries")
        break;
    case 7:
        return("Technologies")
        break;
    case 8:
        return("Builders")
        break;
    case 9:
        return("Networks")
        break;
    case 10:
        return("Media")
        break;
    case 11:
        return("Traders")
        break;
    case 12:
        return("Ventures")
        break;
    case 13:
        return("Digital")
        break;
    case 14:
        return("Enterprises")
        break;
    case 15:
        return("Logistics")
        break;
    case 16:
        return("Solutions")
        break;
    case 17:
        return("Concepts")
        break;
    case 18:
        return("Dynamics")
        break;
    case 19:
        return("Labs")
        break;       
    default:
        break;
}
}


function ChooseName3(){

    switch (Math.floor(Math.random()*20)) {
    case 0:
        return("Finds")
        break;
    case 1:
        return("Studio")
        break;
    case 2:
        return("Partners")
        break;
    case 3:
        return("Ventures")
        break; 
    case 4:
        return("Solutions")
        break;
    case 5:
        return("Limited")
        break;
    case 6:
        return("Corporation")
        break;
    case 7:
        return("Worldwide")
        break;
    case 8:
        return("Hub")
        break;
    case 9:
        return("Group")
        break;
    case 10:
        return("Company")
        break;
    case 11:
        return("Associates")
        break;
    case 12:
        return("International")
        break;
    case 13:
        return("Services")
        break;
    case 14:
        return("Works")
        break;
    case 15:
        return("Experts")
        break;
    case 16:
        return("Point")
        break;
    case 17:
        return("Zone")
        break;
    case 18:
        return("Connect")
        break;
    case 19:
        return("World")
        break;       
    default:
        break;
}

}


function generateNames() {
    p.innerHTML = ChooseName1() + " " + ChooseName2() + " " + ChooseName3(); 
    p.style.fontSize="1.3rem";
    p.style.width="100%";
    p.style.backgroundColor="black";
    p.style.color="white";
    p.style.padding="10px"
    p.style.borderRadius="7px"

}





