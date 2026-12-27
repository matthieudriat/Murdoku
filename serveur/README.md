# Murdoku avec classement partagé

Dans serveur, utiliser Node.js 24 et lancer `npm run build && npm test` puis `npm start`. En local ouvrir http://127.0.0.1:8790.

Pour publier, déployer ce dossier sur une instance Docker unique derrière HTTPS. Définir PUBLIC_URL avec l’origine HTTPS publique sans chemin. Monter un disque persistant accessible en écriture à l’utilisateur node sur /data, sauvegarder la base SQLite et limiter les requêtes et les téléversements au niveau du proxy. Le port par défaut est 8790.

Chaque navigateur possède ses profils via un cookie de session valable un an. Effacer ce cookie fait perdre l’accès. Les pseudonymes et les meilleurs temps des cinq enquêtes communes sont publics. Les photos et les enquêtes personnelles restent réservées à la session. Le classement se recharge à chaque ouverture. Les parties de GitHub Pages ne sont pas importées.
