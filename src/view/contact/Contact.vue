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
    <div>
      <div class="contact_container" style="border: 2px solid black" v-html="html">
        <div class="contact">
          <p class="cooperating" style="font-size: 80px;">
            我们期待与您合作。
          </p>
          <p>
            欢迎咨询。
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: "Contact",
    data() {
      return {
        html: ''
      }
    }, methods: {
      updateOrSave() {
        let html = this.html
        let data = {'id': 1, message: html}
        let that = this
        this.$http.post('/back/contact/contact',data).then(res => {
          that.getContactData()
          this.$message({
            showClose: true,
            message: '更新完成',
            type: 'success'
          });
        })
      },
      getContactData() {
        let that = this
          this.$http.get('/back/contact/contact').then(res => {
            let data = res.data.data[0].message
            that.html = data
          })
      }
    },
    mounted() {
      this.getContactData()
    }
  }
</script>

<style>
  .contact{
    font-size: 80px;
    text-align: center;
    /*border: 1px solid red;*/
    /*display: flex;*/
    /*display: -webkit-flex;*/
    /*display: -moz-flex;*/
    /*flex-direction: column;*/
    /*align-content: flex-start;*/
    /*align-items: flex-start;*/
    margin: 14% auto;
    /*margin: 16% 10% 16% 32%;*/
    height: auto;
    min-height: 300px;
  }

  /*.cooperating{*/
  /*  width: 100%;*/
  /*  height: 100%;*/
  /*  display: flex;*/
  /*  display: -webkit-flex;*/
  /*  display: -moz-flex;*/
  /*  flex-direction: row;*/
  /*  align-items: center;*/
  /*  align-content: center;*/
  /*}*/

  .contact_container{
    width: 100%;
    height: 100%;
  }

  .contact_container > img{
    width: 100%;
    height: 100%;
  }

  .contact p {
    /*border: 1px solid red;*/

  }
  @media (min-width: 100px) and (max-width: 800px) {
    .contact{
      font-size: 60px;
      text-align: center;
      /*border: 1px solid red;*/
      /*display: flex;*/
      /*display: -webkit-flex;*/
      /*display: -moz-flex;*/
      /*flex-direction: column;*/
      /*align-content: flex-start;*/
      /*align-items: flex-start;*/
      margin: 14% auto;
      /*margin: 16% 10% 16% 32%;*/
      height: auto;
      min-height: 300px;
      /*font-size: 40px !important;*/
      /*text-align: left;*/
      /*display: flex;*/
      /*display: -webkit-flex;*/
      /*display: -moz-flex;*/
      /*flex-direction: column;*/
      /*align-content: flex-start;*/
      /*align-items: flex-start;*/
      /*margin: 16% 10% 16% 32%;*/
      /*height: auto;*/
      /*min-height: 300px;*/
    }
  }
  @media (min-width: 100px) and (max-width: 1000px) {
    .contact{
      font-size: 40px;
      text-align: center;
      /*border: 1px solid red;*/
      /*display: flex;*/
      /*display: -webkit-flex;*/
      /*display: -moz-flex;*/
      /*flex-direction: column;*/
      /*align-content: flex-start;*/
      /*align-items: flex-start;*/
      margin: 14% auto;
      /*margin: 16% 10% 16% 32%;*/
      height: auto;
      min-height: 300px;
      /*font-size: 40px !important;*/
      /*text-align: left;*/
      /*display: flex;*/
      /*display: -webkit-flex;*/
      /*display: -moz-flex;*/
      /*flex-direction: column;*/
      /*align-content: flex-start;*/
      /*align-items: flex-start;*/
      /*margin: 16% 10% 16% 32%;*/
      /*height: auto;*/
      /*min-height: 300px;*/
    }
  }
</style>
