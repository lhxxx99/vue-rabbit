// 封装购物车模块
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // 定义state
  const cartList = ref([])
  // 定义action
  const addCart = (goods) => {
    // 添加购物车操作
    const item = cartList.value.find(item => item.skuId === goods.skuId)
    if (item) {
      // 已存在该商品
      item.count += goods.count
    } else {
      // 不存在该商品
      cartList.value.push(goods)
    }
  }
  return {
    cartList,
    addCart
  }
}, { persist: true })
