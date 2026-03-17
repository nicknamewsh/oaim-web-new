<template>
  <div>
    <el-container>
      <el-main>
        <el-row>
          <el-col :span="8"></el-col>
          <el-col :span="8"></el-col>
          <el-col :span="12">
            <div>
              <el-button type="primary" round @click="open">添加案例</el-button>
            </div>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-table
              :data="tableData.records"
              style="width: 100%">
              <el-table-column
                v-if="false"
                prop="id"
                label="序号"
                width="10">
              </el-table-column>
              <el-table-column
                prop="picUrl"
                label="图片展示"
                width="180">
                <template slot-scope="scope">
                  <img :src="scope.row.picUrl" min-width="70" height="70">
                </template>
              </el-table-column>
              <el-table-column
                prop="picUrl"
                label="图片地址"
                v-if="false"
                width="180">
              </el-table-column>

              <el-table-column
                prop="details"
                label="描述信息"
                width="180">
              </el-table-column>

              <el-table-column
                prop="orderNum"
                label="排序"
                width="180"
              >
              </el-table-column>
              <el-table-column>
                <template slot-scope="scope">
                  <el-button @click="updateCol(scope.row)" type="primary" icon="el-icon-edit" circle></el-button>
                  <el-button @click="deleteCol(scope.row)" type="danger" icon="el-icon-delete" circle></el-button>
                  <el-button @click="caseDetail(scope.row)" type="success">案例详情</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
        </el-row>
        <el-row>
          <el-col>
            <br/>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-pagination
              background
              layout="prev, pager, next"
              @current-change="page"
              :total="tableData.total">
            </el-pagination>
          </el-col>
        </el-row>
      </el-main>

      <!--案例详情 开始-->
      <el-dialog
        title="案例详情信息"
        :visible.sync="caseDetailVisible"
        width="80%"
        :before-close="handleClose">
        <el-input
          placeholder="请输入内容"
          v-model="caseId"
          v-if="false"
          clearable>
        </el-input>
        <el-input
          type="textarea"
          :rows="50"
          placeholder="详情信息"
          v-model="html">
        </el-input>
        <span slot="footer" class="dialog-footer">
          <el-button @click="caseDetailVisible = false">取 消</el-button>
          <el-button type="primary" @click="saveOrUpdateDetail">确 定</el-button>
        </span>
        <div class="detail" style="border: 2px solid black" v-html="html">

        </div>
      </el-dialog>
      <!--案例详情 结束-->

      <el-dialog
        title="案例信息"
        :visible.sync="dialogVisible"
        width="30%"
      >
        <el-form :model="oCase" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="序号" prop="orderNum">
            <el-input type="number" :min="0" v-model="oCase.orderNum"></el-input>
          </el-form-item>
          <el-form-item label="描述信息" prop="details">
            <el-input type="textarea" v-model="oCase.details"></el-input>
          </el-form-item>
          <el-form-item label="pic" prop="name">
            <el-upload
              class="upload-demo"
              drag
              action="/back/uploadPic"
              :on-success="uploadPic"
              :on-remove="delPic"
              ref="upload"
            >
              <i class="el-icon-upload"></i>
              <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
              <div class="el-upload__tip" slot="tip">只能上传图片文件</div>
            </el-upload>
          </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
    <el-button @click="dialogVisible = false">取 消</el-button>
    <el-button type="primary" @click="addCase">确 定</el-button>
  </span>
      </el-dialog>

      <!--修改内容-->
      <el-dialog
        title="修改case"
        :visible.sync="updateVisible"
        width="30%"
      ><!--:before-close="handleClose"   /back/uploadPic-->

        <el-form>
          <el-form-item label="主键id">
            <el-input disabled v-model="id"></el-input>
          </el-form-item>
          <el-form-item label="排序字段">
            <el-input v-model="orderNum"></el-input>
          </el-form-item>
          <el-form-item label="描述信息">
            <el-input type="textarea" v-model="details"></el-input>
          </el-form-item>
          <el-upload
            ref="updateUpload"
            class="upload-demo"
            action="/back/uploadPic"
            :on-preview="handlePreview"
            :on-remove="handleRemove"
            :on-success="updatePic"
            :file-list="fileList"
            :limit="1"
            :on-exceed="handleExceed"
            list-type="picture">
            <el-button size="small" type="primary">点击上传</el-button>
            <div slot="tip" class="el-upload__tip">只能上传jpg/png文件</div>
          </el-upload>
        </el-form>

        <span slot="footer" class="dialog-footer">
    <el-button @click="updateVisible = false">取 消</el-button>
    <el-button type="primary" @click="updateCase">确 定</el-button>
  </span>
      </el-dialog>
    </el-container>
  </div>
</template>

<script>
  export default {
    name: "Case",
    data() {
      return {
        rules: {
          orderNum: [
            {required: true, message: '请输入有效数字', trigger: 'blur'},
            {min: 0, message: '请输入有效数字', trigger: 'blur'}
          ],
          details: [{
            required: true, message: '请输入描述信息', trigger: 'blur'
          }]
        },
        tableData: {
          current: 1,
          pages: 1,
          records: [],
          size: 10,
          total: 1,
        },
        // 案例详情
        caseDetailVisible:false,
        dialogVisible: false,
        // 修改框
        updateVisible: false,
        oCase: {
          orderNum: 1,
          picUrl: '',
          details: ''
        },
        //修改时，临时展示字段
        fileList: [],
        orderNum: 0,
        details: '',
        id: 0,
        html: '',
        caseId: 0
      }
    },
    methods: {
      //修改时，删除图片
      handleRemove(file) {
        this.oCase.picUrl = ''
        this.$refs.updateUpload.clearFiles()
        // console.log(file.url)
        // let res = file.url.substring(file.url.lastIndexOf('/') + 1,file.length);
        // let params = {key: res}
        // this.$http.delete('/back/uploadPic', {params: params}).then(res => {
        //   console.log(res)
        // })
      },
      handleExceed(file, fileList) {
        this.$message.warning(`只能上传一张图片，您可以选删除原来的图片再重新上传`)
      },
      // 修改是的handlePreview
      handlePreview(file, fileList) {
      },
      // 修改图片时成功操作
      updatePic(file) {
        let url = file.data
        let tag = {name: '', url: url}
        let arr = new Array()
        arr.push(tag)
        this.fileList = arr
      },
      //更新当前case
      updateCase() {
        let that = this
        let url = this.fileList[0].url
        let data = {id: this.id, picUrl: url, orderNum: this.orderNum, details: this.details}
        this.$http.post('/back/cases/case', data).then(res => {
          if (res.data.code === "200"){
            that.$message.success("更新成功")
          }
          that.getCasePage()
        }).catch(err => {

        })
        that.getCasePage()
        this.updateVisible = false
      },
      // 点击页码查询数据
      page(pageValue) {
        this.tableData.current = pageValue
        this.getCasePage()
      },
      open() {
        this.dialogVisible = true
      },
      getCasePage() {
        this.$http.get('/back/cases/case', {
          params: {
            num: this.tableData.current
          }
        }).then(res => {
          this.tableData = res.data.data
        })
      },
      deleteCol(id) {
        let that = this
        let param = {id: id.id}
        this.$http.delete('/back/cases/case', {params: param}).then(res => {
          let re = res.data.code
          if (re === "200"){
            that.$message.success("删除成功")
          }else {
            that.$message.warning("删除失败")
          }
          that.getCasePage()
        }).catch(err => {
          console.log(err)
        })
        that.getCasePage()
      },
      // 上传图片
      uploadPic(file) {
        this.oCase.picUrl = file.data
      },
      updateCol(pic) {
        this.id = pic.id
        this.orderNum = pic.orderNum
        this.details = pic.details
        let tag = {name: '', url: pic.picUrl}
        let arr = new Array()
        arr.push(tag)
        this.fileList = arr
        this.updateVisible = true
      },
      // 删除图片
      delPic(pic) {
        let tag = pic.response.data
        let str = tag.substr(tag.lastIndexOf('/') + 1, tag.length)
        let params = {key: str}
        let that = this
        // this.$http.delete('/back/uploadPic', {params: params}).then(res => {
        //   console.log(res)
        //   that.getCasePage()
        // })
        that.getCasePage()
      },
      // 添加case
      addCase() {
        let that = this
        this.$refs.ruleForm.validate((valid) => {
          if (valid) {
            this.$http.put('/back/cases/case', {
              'picUrl': this.oCase.picUrl,
              'orderNum': this.oCase.orderNum,
              'details': this.oCase.details
            }).then(res => {
              if(res.data.code === "200"){
                that.$message.success("添加成功")
              }else {
                that.$message.warning("添加失败")
              }
              that.getCasePage()
              that.dialogVisible = false
            }).catch(err => {
              console.log(err)
            })
          } else {
            this.$message.warning('请检查是否有未填写的参数')
          }
        })

        // 添加之后，清空数据
        this.$refs.upload.clearFiles()
        this.oCase.orderNum = null
        this.oCase.picUrl = null
      },
      handleClose(){
        this.caseDetailVisible = false
      },
      caseDetail(data){
        let caseId = data.id
        let param = {caseId: caseId}
        let that = this
        this.caseId = caseId
        this.$http({
          method: 'get',
          url: '/back/caseDetail/caseDetail',
          params: param
        }).then(res => {
          that.html = res.data.data.message
        })
        this.caseDetailVisible = true
      },
      saveOrUpdateDetail(){
        let that = this
        let data = {
          caseId:this.caseId,
          message: this.html
        }
        this.$http.post('/back/caseDetail/caseDetail',data).then(res => {
          if (res.data.code === "200"){
            that.$message.success("详情设置成功")
          }else {
            that.$message.warning("详情设置失败")
          }
          this.caseDetailVisible = false
        })

      }
    },
    mounted() {
      this.getCasePage()
    }
  }
</script>

<style>
  .c-body{
    text-align: left;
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
    margin-bottom: 25mm;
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
    margin: 30mm 16.5% 0 16.5%;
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
    font-weight: bold;
  }

  .log_btn {
    margin-bottom: 140px;
  }
</style>
