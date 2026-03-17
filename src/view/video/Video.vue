<template>
  <div>
    <el-form ref="form" :model="videoData" label-width="80px">
      <el-form-item label="视频地址:">
        <el-input v-model="videoData.videoAddress"></el-input>
      </el-form-item>
      <el-form-item label="id信息:">
        <el-input v-model="videoData.id" :disabled="true"></el-input>
      </el-form-item>
      <el-form-item label="视频开关:">
        <el-switch v-model="videoData.videoAble"></el-switch>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="updateVideo">修改</el-button>
        <el-button>取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
  export default {
    name: "Video",
    data() {
      return {
        videoData:{
          videoAddress: '',
          videoAble: true,
          id: 1
        }
      }
    },
    methods: {
        getVideo(){
          let that = this
          this.$http.get('/back/video/video').then(res => {
            that.videoData = res.data.data
          })
        },
      updateVideo(){
          let oaimVideo = this.videoData
          console.log(oaimVideo)
          this.$http.post('/back/video/video',{
            videoAddress:oaimVideo.videoAddress,
            videoAble: oaimVideo.videoAble,
            id: oaimVideo.id
          }).then(res => {
              console.log(res)
            if (res.data.success){
              this.$message({
                message: '更新成功',
                type: 'success',
                showClose: true
              })
            }else {
              this.$message({
                message: '更新失败',
                type: 'error',
                showClose: true
              })
            }
          })
      }
    },
    mounted() {
      this.getVideo()
    }
  }
</script>

<style scoped>

</style>
