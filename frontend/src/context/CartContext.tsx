import React, { createContext, useContext, useReducer } from 'react'

type Item = { id: string; name: string; price: number; qty: number }
type State = { items: Item[] }
type Action = { type: 'add'|'remove'|'setQty', payload: any }

const CartContext = createContext<{ state: State; dispatch: React.Dispatch<Action> } | undefined>(undefined)

function reducer(state: State, action: Action): State {
  switch(action.type) {
    case 'add': {
      const it = action.payload as Item
      const exists = state.items.find(i=>i.id===it.id)
      if (exists) return { items: state.items.map(i=> i.id===it.id ? { ...i, qty: i.qty + it.qty } : i) }
      return { items: [...state.items, it] }
    }
    case 'remove':
      return { items: state.items.filter(i=>i.id !== action.payload) }
    case 'setQty':
      return { items: state.items.map(i=> i.id===action.payload.id ? {...i, qty: action.payload.qty} : i) }
    default:
      return state
  }
}

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, { items: [] })
  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
