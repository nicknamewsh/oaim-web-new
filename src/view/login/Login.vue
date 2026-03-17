<template>
  <div class="my_main">
    <div class="my_title">
      oaim design 后台管理系统
    </div>
    <div class="my_body">
      <el-form :model="ruleForm" status-icon :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
        <el-form-item label="用户名：" prop="pass">
          <el-input type="text" placeholder="请输入用户名" v-model="ruleForm.username" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="密码：" prop="checkPass">
          <el-input placeholder="请输入密码" type="password" v-model="ruleForm.password" autocomplete="off"></el-input>
        </el-form-item>

        <el-form-item>
          <el-button @keyup.up.native="submitForm()" type="primary" @click="submitForm('ruleForm')">登录</el-button>
          <el-button @click="resetForm('ruleForm')">取消</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script>
  export default {
    name: "Login",
    data() {
      var validateUsername = (rule, value, callback) => {
        if (value === '') {
          callback(new Error('请输入用户名'));
        } else {
          if (this.ruleForm.username !== '') {
            this.$refs.ruleForm.validateField('username');
          }
          callback();
        }
      };
      var validatePass = (rule, value, callback) => {
        if (value === '') {
          callback(new Error('请输入密码'));
        } else {
          callback();
        }
      };
      return {
        ruleForm: {
          username: '',
          password: ''
        },
        rules: {
          username: [
            {validator: validateUsername, trigger: 'blur'}
          ],
          password: [
            {validator: validatePass, trigger: 'blur'}
          ]
        }
      };
    },
    methods: {
      submitForm(formName) {
        let data = {
          userName : this.ruleForm.username,
          password: this.ruleForm.password
        }
        this.$http.post('/back/login',data).then(res => {
          this.$router.push({path: '/index/banner'})
        })


      },
      resetForm(formName) {
        this.$refs[formName].resetFields();
      }
    }
  }
</script>

<style scoped>
  .my_main {
    display: -webkit-flex;
    display: -moz-flex;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    margin-top: 20%;
  }

  .demo-ruleForm {
    width: 50%;
  }

  .my_body{
    display: flex;
    justify-content: center;
    display: -moz-flex;
    display: -webkit-flex;
    width: 100%;
    margin-top: 1%;
  }

  .my_title{
    width: 100%;
    font-weight: bold;
    font-size: 30px;
    color: orange;
  }
</style>
