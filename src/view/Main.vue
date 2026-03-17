<template>
  <div>
    <el-container>
      <el-header class="header"><!--style="font-weight: bold; font-size: 25px;border: 1px solid red"-->
        <div class="left">oaim design后台管理系统</div>
        <div class="right">
          <el-button type="warning" @click="logout" round>登出</el-button>
        </div>
      </el-header>
      <el-container>
        <el-aside width="400px">
          <el-row class="tac">
            <el-col :span="12">
              <h2 class="logo-info">oaim design</h2>
              <el-menu
                default-active="2"
                class="el-menu-vertical-demo"
                @open="handleOpen"
                @close="handleClose">
                <!--                <el-menu-item index="13" @click="toVideo">-->
                <!--                  <i class="el-icon-menu"></i>-->
                <!--                  <span slot="title">首页页面</span>-->
                <!--                </el-menu-item>-->
                <el-menu-item index="1" @click="toVideo">
                  <i class="el-icon-menu"></i>
                  <span slot="title">视频</span>
                </el-menu-item>
                <el-menu-item index="15" @click="toVideoText">
                  <i class="el-icon-menu"></i>
                  <span slot="title">视频文字</span>
                </el-menu-item>
                <el-menu-item index="2" @click="toBanner">
                  <i class="el-icon-menu"></i>
                  <span slot="title">banner轮播图</span>
                </el-menu-item>
                <el-menu-item index="3" @click="toCases">
                  <i class="el-icon-document"></i>
                  <span slot="title">cases案例</span>
                </el-menu-item>
                <el-menu-item index="4" @click="toAbout">
                  <i class="el-icon-document"></i>
                  <span slot="title">about关于</span>
                </el-menu-item>
                <el-menu-item index="14" @click="toMessage">
                  <i class="el-icon-document"></i>
                  <span slot="title">message留言</span>
                </el-menu-item>

                <!--                <el-menu-item index="14" @click="toBusiness">-->
                <!--                  <i class="el-icon-document"></i>-->
                <!--                  <span slot="title">business业务</span>-->
                <!--                </el-menu-item>-->

<!--                <el-menu-item index="5" @click="toContact">-->
<!--                  <i class="el-icon-document"></i>-->
<!--                  <span slot="title">contact联系</span>-->
<!--                </el-menu-item>-->
                <el-menu-item index="6" @click="toSupply">
                  <i class="el-icon-document"></i>
                  <span slot="title">新闻</span>
                </el-menu-item>
                <el-menu-item index="7" @click="toFooter">
                  <i class="el-icon-document"></i>
                  <span slot="title">底部样式</span>
                </el-menu-item>
                <el-menu-item index="8" @click="uploadPic">
                  <i class="el-icon-document"></i>
                  <span slot="title">图片上传</span>
                </el-menu-item>
                <el-menu-item index="9" @click="toUser">
                  <i class="el-icon-document"></i>
                  <span slot="title">user用户相关</span>
                </el-menu-item>
                <el-menu-item index="10" @click="toImgPic">
                  <i class="el-icon-document"></i>
                  <span slot="title">首页图片</span>
                </el-menu-item>
                <el-menu-item index="12" @click="toPics">
                  <i class="el-icon-document"></i>
                  <span slot="title">图片信息</span>
                </el-menu-item>
              </el-menu>
            </el-col>
          </el-row>
        </el-aside>
        <el-main>
          <router-view/>
        </el-main>
      </el-container>

      <!--      <el-footer>-->
      <!--        备案号：苏ICP备案16347377号-->
      <!--      </el-footer>-->
    </el-container>
  </div>
</template>

<script>
export default {
  name: "Main",
  methods: {
    handleOpen(key, keyPath) {
      console.log(key, keyPath);
    },
    handleClose(key, keyPath) {
      console.log(key, keyPath);
    },
    toBanner() {
      this.$router.push({path: '/index/banner'})
    },
    toCases() {
      this.$router.push({path: '/index/case'})
    },
    toAbout() {
      this.$router.push({path: '/index/about'})
    },
    toBusiness() {
      this.$router.push({path: '/index/business'})
    },
    uploadPic() {
      this.$router.push({path: '/index/utilPage'})
    },
    toContact() {
      this.$router.push({path: '/index/contact'})
    },
    toSupply() {
      this.$router.push({path: '/index/supply'})
    },
    toFooter() {
      this.$router.push({path: '/index/footer'})
    },
    logout() {
      this.$http.get('/back/logout')
    },
    toUser() {
      this.$router.push({path: '/index/user'})
    },
    toImgPic() {
      this.$router.push({path: '/index/topImg'})
    },
    toPics() {
      this.$router.push({path: '/index/pics'})
    },
    toVideo() {
      this.$router.push({path: '/index/video'})
    },
    toVideoText() {
      this.$router.push({path: '/index/videoText'})
    },
    toMessage(){
      this.$router.push({path: "/index/message"})
    }
  }
}
</script>

<style scoped>
.header {
  display: flex;
  display: -moz-flex;
  display: -webkit-flex;
  justify-content: flex-start;
}

.left {
  width: 90%;
  font-size: 28px;
  font-weight: bolder;
}

.right {
  width: 10%;
}

.tac {
  text-align: left;
}
.logo-info{
  text-align: center;
}
</style>
