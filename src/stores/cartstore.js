// 封装购物车模块
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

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
  const delCart = (skuId) => {
    cartList.value = cartList.value.filter(item => item.skuId !== skuId)
  }
  // 单选功能
  const singleCheck = (skuId, selected) => {
    const item = cartList.value.find(item => item.skuId === skuId)
    item.selected = selected
  }
  // 全选功能
  const allCheck = (selected) => {
    cartList.value.forEach(item => item.selected = selected)
  }

  // 计算属性
  // 总数量
  const allCount = computed(() => {
    return cartList.value.reduce((prev, item) => prev + item.count, 0)
  })
  // 总价格
  const allPrice = computed(() => {
    return cartList.value.reduce((prev, item) => prev + (item.price * item.count), 0)
  })


  // 是否全选
  const isAll = computed(() => {
    return cartList.value.every(item => item.selected)
  })

  // 已选择数量
  const selectedCount = computed(() => {
    return cartList.value.reduce((prev, item) => prev + (item.selected ? item.count : 0), 0)
  })
  // 已选择商品价格
  const selectedPrice = computed(() => {
    return cartList.value.reduce((prev, item) => prev + (item.selected ? item.price * item.count : 0), 0)
  })
  return {
    cartList,
    allCount,
    allPrice,
    isAll,
    addCart,
    delCart,
    singleCheck,
    allCheck,
    selectedCount,
    selectedPrice
  }
}, { persist: true })
