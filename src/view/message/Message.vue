<template>
  <div>
    <el-container>
      <el-main>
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
                prop="name"
                label="称呼"
                width="180">
              </el-table-column>
              <el-table-column
                prop="tel"
                label="电话"
                width="180">
              </el-table-column>

              <el-table-column
                prop="message"
                label="留言"
                width="180">
              </el-table-column>
              <el-table-column
                prop="createTime"
                label="创建时间"
                :formatter="dateFormat"
                width="180"
              >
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
        title="修改信息"
        :visible.sync="updateVisible"
        width="30%"
      >
        <el-form>
          <el-form-item label="主键id">
            <el-input disabled v-model="id"></el-input>
          </el-form-item>
          <el-form-item label="分组">
            <el-input v-model="sort"></el-input>
          </el-form-item>
          <el-form-item label="描述信息">
            <el-input type="textarea" v-model="remark"></el-input>
          </el-form-item>
          <el-form-item label="图片信息">
            <el-image :src="picUrl"></el-image>
          </el-form-item>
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
import moment from "moment"
export default {
  name: "Pics",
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
      caseDetailVisible: false,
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
      sort: '0',
      remark: '',
      id: 0,
      picUrl: '',
      picKey: '',
      html: '',
      caseId: 0,
      // 设置禁用按钮
      isAble: false
    }
  },
  methods: {
    //修改时，删除图片
    handleRemove(file) {
      this.oCase.picUrl = ''
      this.$refs.updateUpload.clearFiles()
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
      let data = {id: this.id, picUrl: this.picUrl, picKey: this.picKey, sort: this.sort, remark: this.remark}
      this.$http.post('/back/qiNiuPic/pic', data).then(res => {
        if (res.data.code === "200") {
          that.$message({
            type: 'success',
            message: '修改成功',
            showClose: true
          })
        }
        that.getCasePage()
      })
      that.getCasePage()
      this.updateVisible = false
    },
    // 点击页码查询数据
    page(pageValue) {
      console.log(pageValue);
      this.tableData.current = pageValue;
      this.getCasePage()
    },
    getCasePage() {
      this.$http.get('/back/leaving-message/messages', {
        params: {
          num: this.tableData.current
        }
      }).then(res => {
        console.log(res)
        this.tableData = res.data.data
      })
    },
    deleteCol(id) {
      let that = this
      console.log(id)
      let param = {picKey: id.picKey}
      this.$http.delete('/back/qiNiuPic/pic', {params: param}).then(res => {
        let re = res.data.code
        if (re === "200") {
          that.$message.success("删除成功")
        } else {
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
      this.sort = pic.sort
      this.remark = pic.remark
      this.picUrl = pic.picUrl
      this.picKey = pic.picKey
      this.updateVisible = true
    },
    // 删除图片
    delPic(pic) {
      let tag = pic.response.data
      let str = tag.substr(tag.lastIndexOf('/') + 1, tag.length)
      let params = {key: str}
      let that = this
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
            if (res.data.code === "200") {
              that.$message.success("添加成功")
            } else {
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
    handleClose() {
      this.caseDetailVisible = false
    },
    caseDetail(data) {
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
    saveOrUpdateDetail() {
      let that = this
      let data = {
        caseId: this.caseId,
        message: this.html
      }
      this.$http.post('/back/caseDetail/caseDetail', data).then(res => {
        if (res.data.code === "200") {
          that.$message.success("详情设置成功")
        } else {
          that.$message.warning("详情设置失败")
        }
        this.caseDetailVisible = false
      })
    },
    dateFormat(row,column){
      let date = row[column.property];
      if(date == undefined){return ''};
      return moment(date).format("YYYY-MM-DD")
    }
  },
  mounted() {
    this.getCasePage()
  }
}
</script>

<style scoped>

</style>
