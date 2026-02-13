// 封装分类页面相关数据和方法
// 获取数据
import { getCategoryAPI } from '@/apis/category.js'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { onBeforeRouteUpdate } from 'vue-router'
export function useCategory() {
  const categoryData = ref({})
  const route = useRoute()
  const getCategory = async (id = route.params.id) => {
    const res = await getCategoryAPI(id)
    categoryData.value = res.result
  }
  onMounted(() => {
    getCategory()
  })
  // 当路由发生变化时，重新获取数据
  onBeforeRouteUpdate((to) => {

    getCategory(to.params.id)
  })
  return {
    categoryData
  }
}
