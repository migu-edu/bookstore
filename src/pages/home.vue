<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { clearLogin, getLoginUsername } from '../utils/auth'
import { getBooks, borrowBook, type Book } from '../utils/books'

const router = useRouter()

const bookList = ref<Book[]>([])

watch(
  () => router.currentRoute.value.path,
  (path) => {
    if (path === '/home') bookList.value = getBooks()
  },
  { immediate: true }
)

const onBorrow = (book: Book) => {
  const username = getLoginUsername()
  if (!username) return
  if (borrowBook(book.id, username)) {
    bookList.value = getBooks()
  } else {
    alert('该书已被借出')
  }
}

const handleLogout = () => {
  clearLogin()
  router.push('/')
}

const goUpload = () => router.push('/upload')
const goProfile = () => router.push('/profile')
</script>

<template>
  <div>
    <div class="header">
      <div class="title">麋谷图书借阅管理系统</div>
      <div class="header-actions">
        <button type="button" class="header-btn" @click="goProfile">个人中心</button>
        <button type="button" class="logout" @click="handleLogout">退出</button>
      </div>
    </div>

    <div class="cover">
      <div class="title">欢迎登录~</div>
      <button type="button" class="upload" @click="goUpload">上传图书</button>
    </div>

    <div class="book-list-section">
      <h2 class="book-list-title">图书列表</h2>
      <div class="book-list">
        <div
          v-for="book in bookList"
          :key="book.id"
          class="book-card"
        >
          <div v-if="book.imageUrl" class="book-card-image">
            <img :src="book.imageUrl" :alt="book.title" />
          </div>
          <div class="book-card-title">{{ book.title }}</div>
          <div class="book-card-desc">{{ book.description }}</div>
          <button
            v-if="book.status !== 'borrowed'"
            class="book-card-borrow"
            @click="onBorrow(book)"
          >
            借阅
          </button>
          <div v-else class="book-card-borrowed">已借出</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  line-height: 60px;
  background-color: #8585FF;
  color: #fff;
  padding-left: 12px;
  padding-right: 12px;
}

.header .title {
  font-size: 20px;
  font-family: 'Microsoft YaHei';
  font-weight: bold;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-btn {
  height: 40px;
  padding: 0 16px;
  line-height: 40px;
  text-align: center;
  font-size: inherit;
  color: inherit;
  background-color: transparent;
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 20px;
  cursor: pointer;
}

.header-btn:hover {
  background-color: rgba(255, 255, 255, 0.15);
}

.header .logout {
  width: 100px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  font-size: inherit;
  color: inherit;
  background-color: #6868e8;
  border: none;
  border-radius: 20px;
  cursor: pointer;
}

.header .logout:hover {
  background-color: #5a5ad4;
}

.book-card-borrowed {
  margin-top: 12px;
  width: 100%;
  height: 27px;
  line-height: 27px;
  text-align: center;
  font-size: 14px;
  color: #666;
  background-color: #e0e0e0;
  border-radius: 4px;
}

.cover {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  background-color: #B6EDFF;
  color: #000;
  margin-top: 20px;
  margin-left: 60px;
  margin-right: 60px;
  padding: 30px;
}

.cover .upload {
  width: 100px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  font-size: inherit;
  background-color: transparent;
  border: 1px #000 solid;
  border-radius: 20px;
  cursor: pointer;
}

.cover .upload:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.book-list-section {
  margin-top: 24px;
  margin-left: 60px;
  margin-right: 60px;
}

.book-list-title {
  font-size: 20px;
  font-family: 'Microsoft YaHei';
  font-weight: bold;
  color: #000;
  margin-bottom: 20px;
}

.book-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 140px));
  gap: 18px;
}

.book-card {
  width: 140px;
  min-height: 181px;
  padding: 18px;
  background-color: #e8e8e8;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
}

.book-card-image {
  width: 100%;
  height: 100px;
  margin-bottom: 12px;
  border-radius: 6px;
  overflow: hidden;
  background-color: #ddd;
  flex-shrink: 0;
}

.book-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.book-card-title {
  font-size: 16px;
  font-weight: bold;
  font-family: 'Microsoft YaHei';
  color: #000;
  margin-bottom: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.book-card-desc {
  font-size: 14px;
  color: #333;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
}

.book-card-borrow {
  margin-top: 12px;
  width: 100%;
  height: 27px;
  line-height: 27px;
  text-align: center;
  font-size: 14px;
  background-color: #ccc;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.book-card-borrow:hover {
  background-color: #bbb;
}
</style>
