import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "@appwrite.io/pink-icons";
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <img src={"https://scontent.fsgn2-4.fna.fbcdn.net/v/t39.30808-6/573056958_2067913047079250_1254673068244465095_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=oKgiZ5U2NPMQ7kNvwEsBqAg&_nc_oc=AdktugKFiUk1p3TP8swmxcfxTSrrlUp1CmrPtXI9t343pO11ulDIV42YZHyMLJQNJkI&_nc_zt=23&_nc_ht=scontent.fsgn2-4.fna&_nc_gid=3Q-rSBwW0338E-Lmm9dnCw&oh=00_AflhMImj7rC8MsPLwsiFh7Sj_ktRKpgTh1aBsHNCfWrB9g&oe=694249EC"} alt="Appwrite" />
  </StrictMode>,
)
