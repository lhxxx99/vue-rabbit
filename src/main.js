// 引入初始化样式文件
import '@/styles/common.scss'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { useIntersectionObserver } from '@vueuse/core'


const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
// 定义全局指令
app.directive('img-lazy', {
  mounted(el, binding) {
    // el：指令绑定的元素
    // binding：一个对象，包含指令的相关信息

    console.log(el, binding.value);
    useIntersectionObserver(
      el,
      ([{ isIntersecting }]) => {
        if (isIntersecting) {
          // 元素进入视口区域
          el.src = binding.value
        }

      }
    )

  }
})
