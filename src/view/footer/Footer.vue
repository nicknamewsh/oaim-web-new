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
        name: "Footer",
      data() {
        return {
          html: ''
        }
      }, methods: {
        updateOrSave() {
          let html = this.html
          let data = {'id': 1, message: html}
          let that = this
          this.$http.post('/back/footer/footer',data).then(res => {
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
          this.$http.get('/back/footer/footer').then(res => {
            let data = res.data.data[0].message
            that.html = data
          })
        }
      },
      mounted() {
        this.getSupplyData()
      }
    }
</script>

<style>
* {
  margin: 0;
  padding: 0;
  font-family: "oaimFont";
}

a {
  text-decoration: none;
  color: black;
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
  font-family: "oaimFont";
  /*font-family: "Arial","Microsoft YaHei","黑体","宋体",sans-serif;*/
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
  transform: translateY(10mm);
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
  height: auto;
  box-sizing: border-box;
  font-size: 17px;
  text-align: center;
}

.foot_recognize{
  font-size: 35px;
  height: 150px;
}

.foot_recognize > p{
  padding-top: 80px;
}

.foot_pic{
  height: 100px;
}

.foot_pic img{
  width: 40px;
  height: 40px;
}

.foot_connect{
  height: 40px;
}

.foot_beian{
  height: 40px;
}

.foot_copyright{
  height: 40px;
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
    margin-top: 7% !important;
    margin-right: 3% !important;
    margin-left: 3% !important;
  }

  .mb_clear {
    transform: translateX(-25px);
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
    transform: translateX(20px);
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
    background-color: rgb(255, 255, 255);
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
    margin-top: 60px;
  }

  .mb_main ul li {
    display: flex;
    display: -moz-flex;
    display: -webkit-flex;
    justify-content: flex-start;
    margin-left: 10%;
    align-content: center;
    align-items: center;
    text-align: center;
    width: 100%;
    height: 90px;
    font-size: 23px;
    font-weight: 200;
  }

  .mb_main ul li > div {
    width: 30%;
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
}

</style>
