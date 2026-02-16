// 管理用户数据相关
import { defineStore } from "pinia";
import { loginAPI } from '@/apis/user.js';
import { ref } from "vue";
import { useCartStore } from './cartstore'

export const useUserStore = defineStore('user', () => {
  const cartStore = useCartStore()
  // 定义管理用户数据的state
  const userInfo = ref({})
  // 定义获取接口数据的action
  const getUserInfo = async ({ account, password }) => {
    const res = await loginAPI({ account, password })
    userInfo.value = res.result
  }
  // 退出时清除用户数据
  const clearUserInfo = () => {
    userInfo.value = {}
    // 清除购物车数据

    cartStore.clearCart()
  }
  // 以对象的形式返回state和action
  return {
    userInfo,
    getUserInfo,
    clearUserInfo
  }

}
  , { persist: true })

