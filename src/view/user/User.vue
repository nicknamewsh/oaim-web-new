<template>
  <div>
    <!--弹出框信息-->
<!--    <el-dialog title="添加用户" :visible.sync="dialogTableVisible">-->
<!--      <el-form :model="oaimCarousel">-->
<!--        <el-form-item label="排序标识符" prop="name">-->
<!--          <el-input v-model="oaimCarousel.remark"></el-input>-->
<!--        </el-form-item>-->

<!--        <el-form-item>-->
<!--          <el-button type="primary" @click="onSubmit">确定</el-button>-->
<!--          <el-button >取消</el-button>-->
<!--        </el-form-item>-->
<!--      </el-form>-->
<!--    </el-dialog>-->

    <!--修改用户信息-->
    <el-dialog title="用户信息" :visible.sync="updateVisible">
      <el-form :model="oaimCarousel">
        <el-form-item v-if="false" label="id" prop="name">
          <el-input
            placeholder="请输入内容"
            v-model="oaimCarousel.id"
            :disabled="true">
          </el-input>
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="oaimCarousel.userName"></el-input>
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="oaimCarousel.password"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="saveOrupdateUser">确定</el-button>
          <el-button @click="abort">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>


    <el-row>
      <el-col :span="24">
        <el-button type="primary" @click="updateVisible = true" round>添加信息</el-button>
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
            prop="userName"
            label="用户名"
            width="180">
          </el-table-column>
          <el-table-column
            prop="password"
            label="密码"
            width="180">
          </el-table-column>

          <el-table-column>
            <template slot-scope="scope">
              <el-button @click="updateCol(scope.row)" type="primary" icon="el-icon-edit" circle></el-button>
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
    name: "User",
    data() {
      return {
        tableData: [],
        dialogTableVisible: false,   // 控制弹出框是否显示
        updateVisible: false,
        oaimCarousel: {
          id: null,
          userName: '',
          password: '',
        },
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
        this.$http.get('/back/users/users').then(function (res) {
          that.tableData = res.data.data.records
          console.log(res.data.data)
        }).catch(err => {
          this.$message({
            message: '服务器异常',
            type: 'error',
            showClose: true
          })
        })
      },
      // 删除banner
      deleteCol(scope) {
        let param = {id: scope.id}
        this.$http.delete('/back/users/users', {params: param}).then(data => {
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
      updateCol(scope) {
        let param = {id: scope.id}
        this.oaimCarousel.id = scope.id
        this.oaimCarousel.password = scope.password
        this.oaimCarousel.userName = scope.userName
        this.updateVisible = true
      },

      abort(){
        this.id = null
        this.oaimCarousel.password = ''
        this.oaimCarousel.userName = ''
        this.updateVisible = false
      },
      // 修改用户信息
      saveOrupdateUser() {
        let param = {
          userName: this.oaimCarousel.userName,
          password: this.oaimCarousel.password,
          id: this.oaimCarousel.id
        }
        this.$http.post('/back/users/users',param).then(res => {
          this.oaimCarousel.id = null
          this.oaimCarousel.password = null
          this.oaimCarousel.userName = null
          if (res.data.code === "507"){
            this.getBannerList()
            this.$message.error("用户信息已存在")
            this.updateVisible = false
            return
          }
          if (res.data.code === "200"){
            this.getBannerList()
            this.$message.success("用户信息已完善")
            this.updateVisible = false
          }else {
            this.getBannerList()
            this.$message.error("用户信息设置失败")
            this.updateVisible = false
          }
        })
      },
      onSubmit() {
        let forms = new FormData
        let config = {
          headers: {'Content-Type': 'multipart/form-data'}
        }
        let mData = this.oaimCarousel.remark
        console.log(mData)
        forms.append('file', this.formdata)
        forms.append('remark', mData)
        this.$http.put('/back/carousel/banners', forms, config).then(res => {
          let code = data.data.code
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
        }).catch(err => {
          this.getBannerList()
          this.dialogTableVisible = false
          // this.$message({
          //   message: '服务器异常',
          //   type: 'warning',
          //   showClose: true
          // })
        })
      }
    },
    mounted() {
      this.getBannerList()
    }
  }
</script>

<style scoped>

</style>
