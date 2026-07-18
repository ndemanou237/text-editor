
const outils = document.querySelectorAll('.btn')

outils.forEach(Element =>{
    Element.addEventListener('click', ()=>{
        let commande = Element.dataset['element'];
        if(commande == 'createLink' || commande == 'insertImage'){
            let url = prompt('entrer le lien','https://')
            document.execCommand(commande,false,url)
            // alert('teste')
        }else{
            document.execCommand(commande,false,null)
        }
    })
})