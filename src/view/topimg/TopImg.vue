<template>
  <div>
    <el-row>
      <el-input
        type="textarea"
        :rows="30"
        placeholder="请输入内容"
        v-model="html">
      </el-input>
    </el-row>
    <el-row>
      <br/>
    </el-row>
    <el-row>
      <el-button @click="updateOrSave" type="primary" round>确认修改</el-button>
    </el-row>
    <footer class="foot_container" style="border: 2px solid black;">
      <div class="margin_foot" v-html="html">

      </div>
    </footer>
  </div>
</template>

<script>
  export default {
    name: "TopImg",
    data() {
      return {
        html: ''
      }
    }, methods: {
      updateOrSave() {
        let html = this.html
        let data = {'id': 1, message: html}
        let that = this
        this.$http.post('/back/img/img',data).then(res => {
          that.getSupplyData()
          this.$message({
            showClose: true,
            message: '更新完成',
            type: 'success'
          });
        })
      },
      getSupplyData() {
        let that = this
        this.$http.get('/back/img/img').then(res => {
          let data = res.data.data.message
          console.log(data)
          that.html = data
        })
      }
    },
    mounted() {
      this.getSupplyData()
    }
  }
</script>

<style scoped>
  * {
    margin: 0;
    padding: 0;
    font-family: acumin-pro, Noto Sans Japanese, sans-serif !important;
  }

  .main {
    width: 100% !important;
    height: auto;
    box-sizing: border-box;
  }

  img {
    -webkit-user-select: none !important;
    -moz-user-select: none !important;
    -ms-user-select: none !important;
    user-select: none !important;
  }

  .foot_left_btn img {
    width: 100%;
    height: auto;
  }

  .col_layout > img {
    display: inline;
    margin-left: 10px;
  }

  .col_layout > img:first-of-type {
    margin-bottom: 10px;
  }

  #app {
    font-family: acumin-pro, Noto Sans Japanese, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-align: center;
    font-size: 18px;
    font-weight: 400;
    color: black;
  }

  .btn_icon > p {
    padding: 2px;
  }

  .header_main {
    transform: translateY(2mm);
  }

  .logo {
    transform: translateX(5mm);
  }

  .logo > img {
    width: 110px;
    height: auto;
  }

  .logo > img:hover {
    cursor: pointer;
    -webkit-user-select: none;
    user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
  }

  .container {
    transform: translateX(-15px);
  }

  .foot_container {
    background-color: rgba(245, 245, 245, 0.9);
  }

  .foot {
    width: 100%;
    height: 130px;
    display: flex;
    display: -webkit-flex;
    display: -moz-flex;
    justify-content: space-between;
    align-items: flex-start;
    align-content: flex-start;
    box-sizing: border-box;
    font-size: 17px;
  }

  .foot_left {
    display: -moz-flex;
    display: -webkit-flex;
    display: flex;
    justify-content: flex-start;
    align-content: flex-start;
    align-items: flex-start;
    flex-wrap: wrap;
    transform: translateX(10mm) translateY(10px);
  }

  .foot_left_left {
    box-sizing: border-box;
    /*border: 1px solid red;*/
    width: 100px;
    transform: translateY(10px);
  }

  .foot_left_right {
    transform: translateY(10px) translateX(15px);
  }

  .foot_right_btn {
    transform: translateY(15px);
  }

  .foot_right_top img {
    width: 110%;
    height: auto;
  }

  .foot_right_btn img {
    width: 100%;
    height: auto;
  }

  .foot_mid {
    text-align: left;
    transform: translateY(70%);
  }

  .foot_right {
    text-align: left;
    transform: translateY(400%) translateX(-30%);
  }

  .mb_header {
    display: none;
  }

  .header {
    display: block;
  }

  .contact_left_left img {
    width: 20%;
    height: auto;
  }

  @media (min-width: 100px) and (max-width: 1000px) {
    .mb_header {
      display: block !important;
      position: fixed;
      top: 0;
      z-index: 1000;
      width: 100%;
    }

    .mb_top {
      display: flex;
      display: -webkit-flex;
      display: -moz-flex;
      justify-content: space-between;
      margin-top: 2% !important;
      margin-right: 2% !important;
      margin-left: 2% !important;
    }

    .mb_clear {
      /*transform: translateX(-50%) translateY(-5%);*/
      /*margin-right: 2% !important;*/
      display: -moz-flex;
      display: -webkit-flex;
      display: flex;
      align-items: flex-start;
      align-content: flex-start;
      flex-wrap: wrap;
      width: 30px;
      box-sizing: border-box;
      cursor: pointer;
      /*border: 1px solid red;*/
    }

    .mb_clear div {
      width: 25px;
      height: 4px;
      border-top: 2px solid black !important;
    }

    .mb_logo {
      display: flex;
      /*margin-left: 3% !important;*/
      /*transform: translateX(-28%);*/
    }

    .mb_logo > img {
      display: block;
      width: 90px;
    }

    .mb_main {
      height: 100%;
      position: fixed;
      width: 100%;
      background-color: rgb(255, 140, 0);
    }

    .mb_main ul {
      list-style: none;
      display: -webkit-flex;
      display: -moz-flex;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      align-content: center;
    }

    .mb_main ul li {
      display: flex;
      display: -moz-flex;
      display: -webkit-flex;
      justify-content: center;
      align-content: center;
      align-items: center;
      width: 100%;
      height: 120px;
      font-size: 30px;
      /*border: 1px solid red;*/
      /*background-image: linear-gradient(to top,rgba(255,140,0,0.6),rgba(210,105,30,0.6));*/
    }

    .header {
      display: none !important;
    }

    .mb_main {
      display: none;
    }

    /* 底部联系信息样式 */
    .foot {
      display: -moz-flex;
      display: -webkit-flex;
      display: flex;
      justify-content: space-between;
      flex-direction: column;
      width: 100%;
      height: 220px;
      align-items: flex-start;
      align-content: flex-start;
      font-size: 10px;
    }

    .foot_left {
      transform: translateX(8mm);
    }

    .foot_mid {
      transform: translateX(10mm) translateY(10px);
    }

    .foot_right {
      transform: translateX(10mm) translateY(-25px) !important;
    }
  }
</style>
