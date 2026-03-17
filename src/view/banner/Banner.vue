<template>
  <div>
    <!--弹出框信息-->
    <el-dialog title="添加轮播图" :visible.sync="dialogTableVisible">
      <el-form :model="oaimCarousel">
        <el-form-item label="排序标识符" prop="name">
          <el-input v-model="oaimCarousel.remark"></el-input>
        </el-form-item>
        <el-form-item label="上传图片">
          <el-upload
            drag
            class="avatar-uploader"
            action="/back/uploadPic"
            :show-file-list="false"
            :limit="limit"
            :on-error="errorFunc"
            :on-success="handleAvatarSuccess"
            :before-upload="beforeAvatarUpload">
            <img style="width: 100%;height: auto" v-if="imageUrl" :src="imageUrl" class="avatar">
            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
          </el-upload>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSubmit">确定</el-button>
          <el-button @click="abort">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <!--修改图片-->
    <el-dialog title="修改顺序" :visible.sync="updateVisible">
      <el-form :model="oaimCarousel">
        <el-form-item label="排序标识符" prop="name">
          <el-input v-model="oaimCarousel.remark"></el-input>
        </el-form-item>
        <el-form-item label="图片id" prop="name">
          <el-input :disabled="true" v-model="id"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="updateRemark">确定</el-button>
          <el-button @click="abort">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>


    <el-row>
      <el-col :span="24">
        <el-button type="primary" @click="putBanner" round>添加轮播图</el-button>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="24">
        <el-table
          :data="tableData"
          style="width: 100%">
          <el-table-column
            v-if="false"
            prop="id"
            label="索引"
            width="180">
          </el-table-column>
          <el-table-column
            prop="remark"
            label="排序"
            width="180">
          </el-table-column>
          <el-table-column
            prop="picUrl"
            label="图片地址"
            width="180">
          </el-table-column>
          <el-table-column
            prop="picUrl"
            width="180"
            label="图片">
            <template slot-scope="scope">
              <img :src="scope.row.picUrl" min-width="70" height="70">
            </template>
          </el-table-column>
          <el-table-column>
            <template slot-scope="scope">
              <el-button @click="openPic(scope.row)" type="primary" icon="el-icon-edit" circle></el-button>
              <el-button @click="deleteCol(scope.row)" type="danger" icon="el-icon-delete" circle></el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-col>
    </el-row>


  </div>
</template>

<script>

  export default {
    name: "Banner",
    data() {
      return {
        tableData: [],
        dialogTableVisible: false,   // 控制弹出框是否显示
        updateVisible: false,
        oaimCarousel: {
          remark: ''
        },
        id: 0,
        formdata: null,
        limit: 1,
        imageUrl: '',
      }
    },
    methods: {
      // 获取数据
      getBannerList() {
        let that = this
        // 请求后台数据
        this.$http.get('/back/carousel/list').then(function (res) {
          that.tableData = res.data.data
          // console.log(res.data.data)
        }).catch(err => {
          this.$message({
            message: '服务器异常',
            type: 'error',
            showClose: true
          })
        })
      },
      errorFunc(err){
        console.log(err)
      },
      updateRemark(){
        let param = {
          id: this.id,
          remark: this.oaimCarousel.remark
        }
        this.$http.post('/back/carousel/carousel',param).then(res => {
          let that = this
          if (res.data.code === "200"){
            that.$message({
              message: '更新成功',
              type: 'success',
              showClose: true
            })
            that.getBannerList()
          }
        }).catch(err => {
          this.$message({
            message: '更新失败',
            type: 'error',
            showClose: true
          })
        })
        this.updateVisible = false
      },
      openPic(scope){
        this.id = scope.id
        this.updateVisible = true
      },
      // 删除banner
      deleteCol(scope) {
        let param = {id: scope.id}
        this.$http.delete('/back/carousel/carousel', {params: param}).then(data => {
          // 刷新数据
          this.getBannerList()
          let code = data.data.code
          if (code !== '200') {
            this.$message({
              message: '删除失败',
              type: 'error',
              showClose: true
            })
          } else {
            // 刷新数据
            this.getBannerList()
            this.$message({
              message: '删除成功',
              type: 'success',
              showClose: true
            })
          }
        }).catch(err => {
          console.log(err)
          this.$message({
            message: '删除失败，系统异常，请联系管理员',
            type: 'error',
            showClose: true
          })
        })
      },
      // 添加轮播图
      putBanner() {
        this.imageUrl = null
        this.oaimCarousel.remark = null
        this.dialogTableVisible = true
      },
      // 上传成功
      handleAvatarSuccess(file) {
        this.imageUrl = file.data
        this.$message({
          message: '图片上传成功',
          type: 'success',
          showClose: true
        })
      },
      //上传之前
      beforeAvatarUpload(file) {
        this.formdata = file
      },
      abort() {
        this.dialogTableVisible = false
        this.updateVisible = false
      },
      onSubmit() {
        let forms = new FormData
        let config = {
          headers:{'Content-Type':'multipart/form-data'}
        }
        let mData = this.oaimCarousel.remark
        forms.append('file', this.formdata)
        forms.append('remark',mData)
        this.$http.put('/back/carousel/banners', forms,config).then(res => {
          let code = res.data.code
          if (code !== '200') {
            this.$message({
              message: '添加失败',
              type: 'error',
              showClose: true
            })
          } else {
            // 刷新数据
            this.getBannerList()
            this.$message({
              message: '添加成功',
              type: 'success',
              showClose: true
            })
          }
          // 数据清空
          this.formdata = null
          this.imageUrl = null
          this.dialogTableVisible = false
        }).catch(err => {
          // 数据清空
          this.formdata = null
          this.imageUrl = null
          this.getBannerList()
          this.dialogTableVisible = false
          this.$message({
            message: '服务器异常',
            type: 'warning',
            showClose: true
          })
        })
      }
    },
    mounted() {
      this.getBannerList()
    }
  }
</script>

<style scoped>
  .avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }

  .avatar-uploader .el-upload:hover {
    border-color: #409EFF;
  }

  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    line-height: 178px;
    text-align: center;
  }

  .avatar {
    width: 178px;
    height: 178px;
    display: block;
  }
</style>
