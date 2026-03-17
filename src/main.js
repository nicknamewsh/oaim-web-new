// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import App from './App'
import router from './router'
import Element from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import axios from 'axios'
import moment from "moment"

axios.interceptors.response.use(function (request) {
  let code = request.data.code
  if (code === "0403") {
    router.replace({path: '/'})
    return Promise.reject(request.data)
  }
  if (code === "506"){
    Element.Message({
      message: '密码错误',
      type: 'error',
      showClose: true
    })
    router.replace({path: '/'})
    return Promise.reject(request.data)
  }
  if (code === "505"){
    Element.Message({
      message: '用户不存在',
      type: 'error',
      showClose: true
    })
    router.replace({path: '/'})
    return Promise.reject(request.data)
  }
  return request
}, function (err) {
  console.log('错误了')
  return Promise.reject(err)
})

axios.interceptors.request.use(function (response) {
  // console.log(response)
  return response
}, function (err) {

  return Promise.reject(err)
})

Vue.use(Element)

Vue.prototype.$http = axios

Vue.config.productionTip = false

/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  components: {App},
  template: '<App/>'
})
