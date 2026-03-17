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
        <div class="text">
          <div>实践是检验真理的唯一标准</div>
          <div>进入官网</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "VideoText",
  data() {
    return {
      html: ''
    }
  }, methods: {
    updateOrSave() {
      let html = this.html
      let data = {'id': 1, showText: html}
      let that = this
      this.$http.post('/back/showText/showText',data).then(res => {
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
      this.$http.get('/back/showText/showText').then(res => {
        let data = res.data.data.showText
        console.log(data)
        that.html = data
      })
    }
  },
  mounted() {
    this.getContactData()
  }
}
</script>

<style scoped>

</style>
