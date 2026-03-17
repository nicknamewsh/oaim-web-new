import axios from "axios"

// 使用element-ui 作提示消息
import {Message} from "element-ui"

//创建新的axios实例
const service = axios.create({
  baseURL: process.env.BASE_API,
  // 超时时间
  timeout: 3 * 1000
})

http.interceptors.request.use(config => {
  // 发请求前做一些处理，数据转化，配置请求头，设置token，设置loading等，根据需求添加
  config.data = JSON.stringify(config)
  config.headers = {
    'Content-Type':'application/x-www-form-urlencoded' //配置请求头
  }
  return config
},error => {
  Promise.reject(error)
})

export default service
