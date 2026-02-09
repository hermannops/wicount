# On utilise une image Node.js légère
FROM node:20-alpine

WORKDIR /app

# On copie les fichiers de dépendances
COPY package*.json ./

# On installe les dépendances
RUN npm install

# On copie le reste du projet
COPY . .

# On expose le port de Next.js
EXPOSE 3000

# Commande par défaut pour le développement
CMD ["npm", "run", "dev"]