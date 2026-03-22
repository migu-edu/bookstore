<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { setLogin } from '../utils/auth'

const router = useRouter()

const formdata = ref({
  username: '',
  password: '',
})

const handleLogin = () => {
  if (formdata.value.username === '' || formdata.value.password === '') {
    alert('请输入用户名和密码')
    return
  }
  setLogin(formdata.value.username)
  router.push('/home')
}
</script>

<template>
  <div class="title">
    图书上传与借阅系统
  </div>

  <div class="container">
    <label for="username">用户名</label>
    <input class="h-input" type="text" placeholder="请输入用户名" id="username" v-model="formdata.username">

    <label for="password">密码</label>
    <input class="h-input" type="password" placeholder="请输入密码" id="password" v-model="formdata.password">

    <button @click="handleLogin" class="h-button">登录</button>
  </div>
</template>

<style scoped>

.title {
  font-size: 54px;
  font-weight: bold;
  color: rgb(27, 86, 145);
  text-align: center;
  margin-top: 120px;
}

.container {
  margin: auto;
  width: 300px;
  display: flex;
  flex-direction: column;
}

.container .h-input {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

.container .h-button {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
</style>
