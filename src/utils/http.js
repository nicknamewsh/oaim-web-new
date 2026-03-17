import request from './request'

const http = {
  /**
   * methods: 请求方式
   * @param url 请求地址
   * @param params 请求参数
   */
  get(url,params){
    const config = {
      method: 'get',
      url: url
    }

    if (params) config.params = params
    return request(config)
  },
  post(url,param){
    const config = {
      method: 'post',
      url: url
    }
    if (param) config.data = param
    return request(config)
  },
  put(url,param){
    const config = {
      method: 'put',
      url: url
    }
    if (param) config.data = param
    return request(config)
  },
  delete(url,param){
    const config = {
      method: 'delete',
      url: url
    }
    if(param) config.param = param
    return request(config)
  }
}

export default http
