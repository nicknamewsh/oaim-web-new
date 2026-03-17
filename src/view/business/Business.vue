<template>
  <div>
    <el-row>
      <el-input
        type="textarea"
        :rows="50"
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
    <div class="about">
      <div v-html="html"></div>
    </div>
  </div>
</template>

<script>
  export default {
    name: "business",
    data() {
      return {
        html: ''
      }
    },
    methods: {
      getAboutData() {
        let that = this
        this.$http.get('/back/oaimBusiness/business').then(res => {
          let data = res.data.data[0].business
          that.html = data
        })
      },
      updateOrSave(){
        let html = this.html
        let data = {'id': 1, business: html}
        let that = this
        this.$http.post('/back/oaimBusiness/business',data).then(res => {
          that.getAboutData()
          this.$message({
            showClose: true,
            message: '更新完成',
            type: 'success'
          });
        })
      }
    }, mounted() {
      this.getAboutData()
    }
  }
</script>

<style>
  .about{
    border: 2px solid black;
  }
  .c-body > img {
    width: 100%;
    height: 100%;
  }

  .message_one {
    margin-left: 16.5%;
    margin-right: 16.5%;
    margin-top: 22mm;
  }

  .message_one > p {
    /*white-space: pre-wrap;*/
    text-align: left;
    line-height: 12mm;
    font-size: 15px;
  }

  .message_two {
    margin: 0 16.5%;
  }

  .logos > p:first-of-type {
    margin-top: 11.5mm;
    margin-bottom: 10mm;
    font-size: 15px;
  }

  .message_two > p:first-of-type {
    /*white-space: pre-wrap;*/
    text-align: left;
    font-weight: bold;
    font-size: 30px;
    margin-top: 22mm;
    margin-bottom: 11.5mm;
    /*background-color: rgb(213,213,213)*/
  }

  .message_two > p:last-of-type {
    /*border: 1px solid red;*/
    text-align: left;
    /*white-space: pre-wrap;*/
    font-size: 15px;
    line-height: 12mm;
    /*margin-bottom: 35mm;*/
  }

  .logos > img {
    width: 100%;
    height: auto;
    /*border: 1px solid green;*/
  }

  .logos > p {
    text-align: left;
  }

  .message_three {
    margin: 30mm 5% 0 5%;
    line-height: 12mm;
    /*margin-top: 35mm;*/
  }

  .message_three > p {
    text-align: left;
    font-weight: bold;
    font-size: 30px;
    /*background-color: rgb(213,213,213)*/
  }

  .p_color {
    color: rgb(80, 80, 80);
    text-align: left;
    word-break: break-word;
  }

  .p_logo {
    color: rgb(16, 16, 16);
  }

  .log_btn {
    margin-bottom: 140px;
  }
</style>
