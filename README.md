# React Native Movie App – Backend

Ovaj projekat predstavlja **backend deo mobilne aplikacije za ocenjivanje i deljenje filmova**, razvijene u React Native okruženju.  
Backend je implementiran korišćenjem **Node.js**, **Express.js** i **MongoDB**, sa podrškom za autentifikaciju korisnika i upload slika putem Cloudinary servisa.

## Tehnologije

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (JSON Web Token)
- Cloudinary (upload slika)
- bcryptjs (hashovanje lozinki)
- dotenv
- CORS

##  Funkcionalnosti

### Autentifikacija
- Registracija korisnika
- Prijava korisnika
- JWT token za autentifikaciju
- Zaštita ruta pomoću middleware-a

### Filmovi
- Dodavanje filma (naziv, opis, ocena, slika)
- Upload slike filma na Cloudinary
- Prikaz svih filmova (sa paginacijom)
- Prikaz filmova prijavljenog korisnika
- Brisanje filma (samo autor može da obriše)
- Automatsko brisanje slike sa Cloudinary-ja

## Struktura projekta

src/
├── lib/
│ ├── cloudinary.js # Cloudinary konfiguracija
│ └── db.js # Konekcija sa MongoDB bazom
│
├── middleware/
│ └── auth.middleware.js # JWT zaštita ruta
│
├── models/
│ ├── User.js # User schema
│ └── Movie.js # Movie schema
│
├── routes/
│ ├── authRoutes.js # Register / Login rute
│ └── movieRoutes.js # CRUD rute za filmove
│
└── server.js # Glavna ulazna tačka servera


##  Modeli

### User
- username
- email
- password (hashovan)
- profileImage (automatski generisan avatar)

### Movie
- title
- caption
- image (Cloudinary URL)
- rating (1–5)
- user (referenca na User)

##  Autentifikacija

Zaštićene rute zahtevaju JWT token koji se šalje kroz HTTP header:
Authorization: Bearer <token>

##  Pokretanje projekta

1. Instalirati zavisnosti:
```bash
npm install

.env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
2. Kreirati .env fajl:

PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret


3. Pokrenuti server:

npm start


Server će biti dostupan na:

http://localhost:3000

 API Rute
Auth

POST /api/auth/register

POST /api/auth/login

Movies

POST /api/movies – dodavanje filma

GET /api/movies?page=1&limit=5 – svi filmovi

GET /api/movies/user – filmovi prijavljenog korisnika

DELETE /api/movies/:id – brisanje filma


