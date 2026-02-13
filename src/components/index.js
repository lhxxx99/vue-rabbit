// 把components中的组件进行全局注册
// 通过插件的方式进行注册
import ImageView from './ImageView/index.vue'
import Sku from './XtxSku/index.vue'

export const componentPlugin = {
  install(app) {
    // app.component('组件名', 组件对象)
    app.component('XtxImageView', ImageView)
    app.component('XtxSku', Sku)
  }
}
