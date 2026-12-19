# Blog personnel (frontend)

Application React pour un blog personnel. On crée un compte, on écrit des articles publics ou privés, on ajoute des amis et on commente leurs articles.

Site en ligne : https://momod0u.github.io/blog-frontend/

Le backend est dans un autre dépôt : https://github.com/Momod0u/blog-backend

## Fonctionnalités

- Inscription et connexion.
- Tableau de bord avec mes articles et les articles publics de mes amis, avec une recherche par titre.
- Création, modification et suppression de mes articles. Un article privé n'est visible que par son auteur.
- Page de lecture d'un article.
- Recherche d'utilisateurs par nom d'utilisateur, ajout et retrait d'amis.
- Commentaires sur mes articles et sur les articles publics de mes amis. Chacun peut supprimer ses propres commentaires.

## Technologies

React avec Vite, React Router (HashRouter pour fonctionner sur GitHub Pages), Bootstrap et un peu de CSS personnalisé. L'état de connexion est géré avec un contexte React et le token est gardé dans le localStorage.

## Lancer le projet en local

Il faut que le backend tourne d'abord. Ensuite :

    npm install
    npm run dev

Le site est alors sur http://localhost:5173/blog-frontend/

L'adresse de l'API se règle avec la variable VITE_API_URL, dans le fichier .env.development pour le local et .env.production pour la version en ligne. Elle se termine par /api, par exemple http://localhost:5000/api.

## Déploiement

Le site est publié sur GitHub Pages avec :

    npm run deploy

Le backend tourne sur Render, dans sa version gratuite. Après quelques minutes sans visite il s'endort, donc la première requête peut prendre environ une minute.
