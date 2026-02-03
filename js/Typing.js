/*typing*/

var typed = new Typed (".typing",{
 strings:["","Web Designer","Web Developer","programer"],
 typeSpeed:100,
 BackSpeed:60,
 loop:true
}); 
/*aside */
 const nav = document.querySelector(".nav"),
 navList = nav.querySelectorAll("li"),
 totalNavList = navList.length,
 allSection = document.querySelectorAll(".section"),
 totalSection= allSection.length;
 for(let i=0; i<totalNavList;i++){
     const a = navList[i].querySelector("a");
     a.addEventListener("click",function(){
         for(let i=0;i<totalSection;i++){
             allSection[i].classList.remove("back-section");
         }

        for(let j =0; j<totalNavList;j++){
            if(navList[j].querySelector("a").classList.contains("active")){
                allSection[j].classList.add("back-section");
            }
            navList[j].querySelector("a").classList.remove("active");
        } 
        this.classList.add("active")
        showSection(this);
        if(
           window.innerWidth< 1200
        ){
            asideSectionTogglerBtn();
        }

     }
     )
 }function showSection(element)
 {
     for(let i=0; i<totalSection;i++){
         allSection[i].classList.remove("active");
     }
     const target= element.getAttribute("href").split("#")[1];
      document.querySelector("#" + target).classList.add("active")
 }
 const navTogglerBtn=document.querySelector(".nav-toggler"),
    aside = document.querySelector(".aside");
    navTogglerBtn.addEventListener("click",()=>{
        asideSectionTogglerBtn();
    })
    function asideSectionTogglerBtn(){
        aside.classList.toggle("open");
        navTogglerBtn.classList.toggle("open");
        for(let i=0;i<totalSection;i++){
            allSection[i].classList.toggle("open");
        }
    }

    /* Hire Me Button Logic */
    document.querySelector(".hire-me").addEventListener("click", function(){
        const sectionIndex = this.getAttribute("data-section-index");
        // Remove active from any existing section
        for(let i=0; i<totalSection;i++){
            allSection[i].classList.remove("active");
        }
        // Add active to Contact Section (index 4)
        // Assuming "contact" is the 5th section: [home, about, services, portfolio, contact]
        // But safer to just use the target ID
        const target = this.getAttribute("href").split("#")[1];
        document.querySelector("#" + target).classList.add("active");

        // Also update Nav highlighting
        for(let i=0; i<totalNavList;i++){
             navList[i].querySelector("a").classList.remove("active");
             if(navList[i].querySelector("a").getAttribute("href").split("#")[1] === target){
                 navList[i].querySelector("a").classList.add("active");
             }
        }
    });
