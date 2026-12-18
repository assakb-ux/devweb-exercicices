# Trois requêtes HTTP observées

Site étudié : https://keyacosmetics.store

| N° | Ressource | Méthode | URL complète | Code de statut | Type |
|---|---|---|---|---|---|
| 1 | chunk.css_C57eXPtf.esm.js | GET | https://cdn.shopify.com/shopifycloud/shop-js/modules/v2/chunk.css_C57eXPtf.esm.js | 200 | script |
| 2 | base.css | GET | https://keyacosmetics.store/cdn/shop/t/3/assets/base.css?v=71261884479907765911781739526 | 200 | stylesheet |
| 3 | IMG_0802.png | GET | https://keyacosmetics.store/cdn/shop/files/IMG_0802.png?v=1786296229 | 200 | webp |

Q1 : La page a généré 362 requêtes, une seule page déclenche autant car il doit charger plusieurs informations.

Q2 : Je n'ai pas vu de code commençant par 3 ou 4, un code 404 signifie que l'erreur vient de l'utilisateur et que ce qu'il demande n'existe pas.

Q3 :
- localhost : est l'ordinateur
- 3000 : le port
- /api/produits : est le chemin, la ressource demandée
- q=mil : est le paramètre

