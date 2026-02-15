import { useIntersectionObserver } from '@vueuse/core'
// 定义懒加载插件

export const lazyPlugin = {
  install(app) {
    // 定义全局指令
    app.directive('img-lazy', {
      mounted(el, binding) {
        // el：指令绑定的元素
        // binding：一个对象，包含指令的相关信息

        // console.log(el, binding.value);
        const { stop } = useIntersectionObserver(
          el,
          ([{ isIntersecting }]) => {
            if (isIntersecting) {
              // 元素进入视口区域
              el.src = binding.value
              stop() // 停止监听
            }

          }
        )

      }
    })
  }
}
