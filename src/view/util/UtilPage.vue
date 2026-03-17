<template>
  <div>
    <el-upload
      ref="updateUpload"
      class="upload-demo"
      action="/back/uploadPic"
      :on-success="handleSuccess"
      :on-remove="handleRemove"
      :on-preview="handlePreview"
      :file-list="picUrl"
      :on-error="handleErr"
      :limit="1"
      list-type="picture">
      <el-button size="small" type="primary">点击上传</el-button>
      <div slot="tip" class="el-upload__tip">上传图片文件</div>
    </el-upload>
    <el-input v-model="url" placeholder="请上传图片,上传后将显示图片地址"></el-input>
  </div>
</template>

<script>
  import axios from 'axios'

  export default {
    name: "UtilPage",
    data(){
      return{
        picUrl: [],
        url: ''
      }
    },
    methods: {
      handleRemove(file) {
        let tag = file.url
        let str = tag.substr(tag.lastIndexOf('/') + 1, tag.length)
        let params = {key: str}
        let that = this
        // 图片不进行真删除
        // axios.delete('/back/uploadPic', {params: params}).then(res => {
        //   that.$refs.updateUpload.clearFiles()
        // })
      },
      handleSuccess(file) {
        let url = file.data
        this.url = url
        let tag = {name: '', url: url}
        let arr = new Array()
        arr.push(tag)
        this.picUrl = arr
      },
      handlePreview(file){
        console.log(file)
        this.$refs.updateUpload.clearFiles()
      },
      handleErr(err){
        this.$refs.updateUpload.clearFiles()
      }
    }
  }
</script>

<style scoped>

</style>
