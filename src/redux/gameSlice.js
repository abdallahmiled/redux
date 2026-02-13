import { createSlice } from '@reduxjs/toolkit'
import GameList from '../components/GameList'

const initialState = {
  gamelist: [
  {
    id: Math.random(),
    name: "Evil Dead",
    description: "The Game - Game of the Year Edition",
    img: "https://upload.wikimedia.org/wikipedia/en/1/1b/Evil_Dead_The_Game_Cover_Art.jpg"
  },
  {
    id: Math.random(),
    name: "GTA V",
    description: "The Game - Game of the Year Edition",
    img: "https://media-rockstargames-com.akamaized.net/rockstargames-newsite/img/global/games/fob/1280/V.jpg"
  },
  {
    id: Math.random(),
    name: "Formula 1",
    description: "The Game - Game of the Year Edition",
    img: "https://m.media-amazon.com/images/M/MV5BMDdiYjJiMmUtODQ3OC00ZmFmLWE0Y2ItMjJkYzg4ZWZkMDc4XkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg"
  },
  {
    id: Math.random(),
    name: "Super Mario",
    description: "The Game - Game of the Year Edition",
    img: "https://fs-prod-cdn.nintendo-europe.com/media/images/10_share_images/portals_3/2x1_SuperMarioHub.jpg"
  },
  {
    id: Math.random(),
    name: "Call of Duty",
    description: "Modern Warfare Edition",
    img: "https://upload.wikimedia.org/wikipedia/en/8/87/Call_of_Duty_Infinite_Warfare_cover.jpg"
  },
  {
    id: Math.random(),
    name: "FIFA 24",
    description: "Ultimate Edition",
    img: "https://image.api.playstation.com/vulcan/ap/rnd/202408/0817/4248a0d1a669210e5caf5174eda176c7883be2c9089fa106.png"
  },
  {
    id: Math.random(),
    name: "Red Dead Redemption 2",
    description: "Ultimate Edition",
    img: "https://upload.wikimedia.org/wikipedia/en/4/44/Red_Dead_Redemption_II.jpg"
  },
  {
    id: Math.random(),
    name: "Cyberpunk 2077",
    description: "Phantom Liberty Edition",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg"
  },
  {
    id: Math.random(),
    name: "Assassin's Creed Valhalla",
    description: "Complete Edition",
    img: "https://upload.wikimedia.org/wikipedia/en/f/ff/Assassin%27s_Creed_Valhalla_cover.jpg"
  },
  {
    id: Math.random(),
    name: "Fortnite",
    description: "Battle Royale Edition",
    img: "https://assets-prd.ignimgs.com/2025/04/02/nintendoswitch2-fortnite-keyart-square-1743635675429.jpg?crop=1%3A1%2Csmart&format=jpg&auto=webp&quality=80"
  },
  {
    id: Math.random(),
    name: "The Witcher 3",
    description: "Wild Hunt Complete Edition",
    img: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0c/Witcher_3_cover_art.jpg/250px-Witcher_3_cover_art.jpg"
  },
  {
    id: Math.random(),
    name: "Minecraft",
    description: "Java & Bedrock Edition",
    img: "https://upload.wikimedia.org/wikipedia/en/b/b6/Minecraft_2024_cover_art.png"
  },
  {
    id: Math.random(),
    name: "Resident Evil 4",
    description: "Remake Edition",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg"
  },
  {
    id: Math.random(),
    name: "Need for Speed",
    description: "Heat Deluxe Edition",
    img: "https://image.api.playstation.com/cdn/EP0006/CUSA01866_00/HGC5Mv190QypRgFuPeUpRLhqsLwW08YF.png?w=440"
  }
]
}

export const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
  addgame: (state, action) => {
      state.gamelist.push(action.payload)
    },
    deletegame: (state, action) => {
    state.gamelist=state.gamelist.filter((el)=>el.id!==action.payload.id)
    },
     editegame: (state, action) => {
    let i=state.gamelist.findIndex((el)=>el.id===action.payload.id)
    state.gamelist[i]=action.payload.Edited
    },
  },
})

// Action creators are generated for each case reducer function
export const { addgame ,deletegame,editegame} = gameSlice.actions

export default gameSlice.reducer