import { createContext, useContext } from 'react'

export const ShopContext = createContext(null)

export default function useShop() {
  return useContext(ShopContext)
}
