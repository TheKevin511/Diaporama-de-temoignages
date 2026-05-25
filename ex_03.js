// Mon tableau de commentaires
const person = [
    {
        name : "Thomas Durant",
        comment : "Ce produit a littéralement transformé notre façon de travailler. L'intégration s'est faite en deux clics et l'équipe a gagné un temps précieux au quotidien. Je recommande à 100 % !",
        picture : "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        name : "Clara Rousseau",
        comment : "Une interface intuitive et un service client d'une réactivité rare. C'est devenu l'outil indispensable de notre quotidien pour suivre nos KPI.",
        picture : "https://randomuser.me/api/portraits/women/32.jpg"
    },
    {
        name : "Marc-Antoine Dubois",
        comment : "Honnêtement, j'étais sceptique au début. Mais après un mois d'utilisation, les résultats sont là : +25% de productivité pour mon équipe. Un investissement rentabilisé très vite.",
        picture : "https://randomuser.me/api/portraits/men/33.jpg"
    },
    {
        name : "Élodie Martinez",
        comment : "Un accompagnement sur mesure du début à la fin. L'équipe a tout de suite compris l'univers de ma marque et le nouveau site dépasse mes espérances. Merci pour votre patience !",
        picture : "https://randomuser.me/api/portraits/women/33.jpg"
    },
    {
        name : "Julien Mercier",
        comment : "Le design de notre nouvelle application est moderne, fluide et ultra rapide. Travailler avec eux a été un réel plaisir du début à la fin du projet.",
        picture : "https://randomuser.me/api/portraits/men/34.jpg"
    },
    {
        name : "Sarah Alami",
        comment : "Ils ont su transformer mes idées un peu floues en une identité visuelle percutante et professionnelle. Mes clients adorent l'univers créé !",
        picture : "https://randomuser.me/api/portraits/women/34.jpg"
    },
    {
        name : "Lucas Bernard",
        comment : "Excellent rapport qualité-prix et une écoute irréprochable. C'est la troisième fois que je fais appel à leurs services et je suis toujours aussi ravi.",
        picture : "https://randomuser.me/api/portraits/men/35.jpg"
    },
    {
        name : "Amandine Petit",
        comment : "Le service après-vente est d'une efficacité rare. J'ai eu un petit ajustement à faire, le problème a été réglé avec le sourire en moins de 24 heures.",
        picture : "https://randomuser.me/api/portraits/women/35.jpg"
    },
    {
        name : "Nicolas Keller",
        comment : "Un gain de temps phénoménal. L'automatisation mise en place nous permet de nous concentrer sur notre cœur de métier. Un grand merci pour votre expertise.",
        picture : "https://randomuser.me/api/portraits/men/36.jpg"
    },
    {
        name : "Léa Fontaine",
        comment : "Je n'avais aucune connaissance technique mais l'interface est si simple que j'ai pris l'outil en main en quelques minutes seulement. Foncez les yeux fermés !",
        picture : "https://randomuser.me/api/portraits/women/36.jpg"
    }
]

// Récupérer les élément du DOM
const img = document.querySelector('img')
const nom = document.querySelector('.nom')
const commentaire = document.querySelector('.texte')

// Affiher déjà le premier commentaire
img.setAttribute("src",person[0].picture)
commentaire.textContent = person[0].comment
nom.textContent = person[0].name

let i = 0

setInterval(() => {
    img.removeAttribute("src")
    i++

    if(i>=person.length) i=0
    
    img.setAttribute("src",person[i].picture)
    commentaire.textContent = person[i].comment
    nom.textContent = person[i].name
}, 8000);

