
'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'
import { supabase } from '@/lib/supabase'

const AppContext = createContext(null)

const AppProvider = ({ children }) => {
  const [posters, setPosters] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [cart,setCart] = useState([]);
  const [cartLoaded, setCartLoaded] = useState(false)
  const [selectedCategory,setSelectedCategory] = useState('All');

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('poster-cart')

      if (savedCart) {
        setCart(JSON.parse(savedCart))
      }
    } catch (error) {
      console.error('CART LOAD ERROR:', error)
    } finally {
      setCartLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (cartLoaded) {
      localStorage.setItem('poster-cart', JSON.stringify(cart))
    }
  }, [cart, cartLoaded])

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
    console.log(data,'cate')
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

  const addToCart = (poster) => {
    setCart((prevPoster) => {
      const currentPoster = prevPoster.find((item) => item.id === poster.id && item.selectedSize === poster.selectedSize);

      if(currentPoster) {
        return prevPoster.map((item) => item.id === poster.id && item.selectedSize === poster.selectedSize ? {...item,quantity: item.quantity + 1} : item)
      }
      return [...prevPoster,{...poster,quantity:1}]
    })
    console.log(cart)
  };

  const removeFromCart = (poster) => {
      setCart((prevCart) =>
        prevCart.filter(
          (item) =>
            !(
              String(item.id) === String(poster.id) &&
              item.selectedSize === poster.selectedSize
            )
        )
      )
  }

  const increaseQuantity = (posterId, posterSize) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        String(item.id) === String(posterId) &&
        item.selectedSize === posterSize
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  };

  const decreaseQuantity = (posterId, posterSize) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        String(item.id) === String(posterId) &&
        item.selectedSize === posterSize
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    )
  }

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
    posters,
    setPosters,
    categories,
    setCategories,
    loading,
    getProducts,
    getCategories,
    getPosterById,
    cart,
    setCart,
    addToCart,removeFromCart,increaseQuantity,decreaseQuantity,
    selectedCategory,setSelectedCategory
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
