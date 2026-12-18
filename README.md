# blog-frontend

Interface du blog personnel, réalisée avec React et Vite, avec Bootstrap pour le style.

Site en ligne : https://momod0u.github.io/blog-frontend/
API utilisée : https://blog-backend-fnxe.onrender.com
Dépôt de l'API : https://github.com/Momod0u/blog-backend

L'API est hébergée gratuitement et se met en veille quand personne ne la visite. La première action sur le site peut donc prendre environ une minute.

## Ce que fait le site

On peut créer un compte et se connecter. Le tableau de bord affiche ses propres articles et les articles publics de ses amis. La page Mes articles permet d'en écrire, d'en modifier et d'en supprimer, en les rendant privés ou publics. La page Amis permet de chercher un utilisateur par son nom d'utilisateur et de l'ajouter.

## Lancer le projet chez soi

Il faut Node.js, et l'API du projet blog-backend doit tourner sur le port 5000.

    npm install
    npm run dev

Le site s'ouvre sur http://localhost:5173. L'adresse de l'API se règle dans le fichier .env.development, avec la variable VITE_API_URL.

## Mise en ligne

Le site est publié sur GitHub Pages avec la commande :

    npm run deploy

## Organisation

Le dossier src/pages contient les pages. Le dossier src/components contient les éléments réutilisés, comme la barre de navigation. Le dossier src/context contient la connexion de l'utilisateur, partagée entre toutes les pages.
