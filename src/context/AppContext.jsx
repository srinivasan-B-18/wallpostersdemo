
'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'
import { products } from '@/data/products'
import { supabase } from '@/lib/supabase'

const AppContext = createContext(null)

const AppProvider = ({ children }) => {
  const [productsList, setProductsList] = useState(products || [])
  const [posters, setPosters] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [cartItems, setCartItems] = useState([])
  const [cartLoaded, setCartLoaded] = useState(false)

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('poster-universe-cart')

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart)
        setCartItems(Array.isArray(parsedCart) ? parsedCart : [])
      }
    } catch (error) {
      console.error('CART LOAD ERROR:', error)
      setCartItems([])
    } finally {
      setCartLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (!cartLoaded) return

    try {
      localStorage.setItem(
        'poster-universe-cart',
        JSON.stringify(cartItems)
      )
    } catch (error) {
      console.error('CART SAVE ERROR:', error)
    }
  }, [cartItems, cartLoaded])

  const getProducts = useCallback(async () => {
    const { data, error } = await supabase
      .from('posters')
      .select('*')
      .order('id', { ascending: true })

    if (error) {
      console.error('POSTERS FETCH ERROR:', error.message)
      return
    }

    setPosters(data || [])
    setProductsList(data || [])
  }, [])

  const getCategories = useCallback(async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('id', { ascending: true })

    if (error) {
      console.error('CATEGORIES FETCH ERROR:', error.message)
      return
    }

    setCategories(data || [])
  }, [])

  const getPosterById = useCallback(async (id) => {
    const { data, error } = await supabase
      .from('posters')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.error('POSTER FETCH ERROR:', error.message)
      return null
    }

    return data
  }, [])

  const addToCart = useCallback((poster, selectedSize) => {
    if (!poster || !selectedSize) return

    const image = Array.isArray(poster.images)
      ? poster.images[0]
      : poster.images || poster.image || ''

    const newItem = {
      id: poster.id,
      name: poster.name,
      slug: poster.slug,
      category: poster.category,
      image,
      size: selectedSize.size,
      price: Number(selectedSize.price),
      quantity: 1,
    }

    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) =>
          String(item.id) === String(newItem.id) &&
          item.size === newItem.size
      )

      if (existingItem) {
        return previousItems.map((item) =>
          String(item.id) === String(newItem.id) &&
          item.size === newItem.size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previousItems, newItem]
    })
  }, [])

  const increaseQuantity = useCallback((id, size) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        String(item.id) === String(id) && item.size === size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }, [])

  const decreaseQuantity = useCallback((id, size) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          String(item.id) === String(id) && item.size === size
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }, [])

  const removeFromCart = useCallback((id, size) => {
    setCartItems((previousItems) =>
      previousItems.filter(
        (item) =>
          !(String(item.id) === String(id) && item.size === size)
      )
    )
  }, [])

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const cartCount = cartItems.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  )

  const cartTotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 0),
    0
  )

  useEffect(() => {
    const fetchData = async () => {
      try {
        await Promise.all([
          getProducts(),
          getCategories(),
        ])
      } catch (error) {
        console.error('SUPABASE FETCH ERROR:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [getProducts, getCategories])

  const value = {
    productsList,
    setProductsList,
    posters,
    setPosters,
    categories,
    setCategories,
    loading,
    getProducts,
    getCategories,
    getPosterById,
    cartItems,
    setCartItems,
    cartCount,
    cartTotal,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppProvider = () => {
  const context = useContext(AppContext)

  if (!context) {
    throw new Error('useAppProvider must be used within AppProvider')
  }

  return context
}

export default AppProvider
