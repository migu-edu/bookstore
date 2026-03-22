<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { getLoginUsername } from '../utils/auth'
import { getBooksBorrowedBy, returnBook, type Book } from '../utils/books'

const router = useRouter()

const borrowedList = ref<Book[]>([])

function loadBorrowed() {
  const username = getLoginUsername()
  if (username) borrowedList.value = getBooksBorrowedBy(username)
}

watch(
  () => router.currentRoute.value.path,
  (path) => {
    if (path === '/profile') loadBorrowed()
  },
  { immediate: true }
)

const onReturn = (book: Book) => {
  if (returnBook(book.id)) {
    loadBorrowed()
  }
}

const goBack = () => router.push('/home')
</script>

<template>
  <div>
    <div class="header">
      <div class="title">麋谷图书借阅管理系统</div>
      <button type="button" class="logout" @click="goBack">返回</button>
    </div>

    <div class="profile-section">
      <h2 class="profile-title">我的借阅</h2>
      <div v-if="borrowedList.length === 0" class="empty">暂无借阅图书</div>
      <div v-else class="book-list">
        <div
          v-for="book in borrowedList"
          :key="book.id"
          class="book-card"
        >
          <div v-if="book.imageUrl" class="book-card-image">
            <img :src="book.imageUrl" :alt="book.title" />
          </div>
          <div class="book-card-title">{{ book.title }}</div>
          <div class="book-card-desc">{{ book.description }}</div>
          <button type="button" class="book-card-return" @click="onReturn(book)">
            归还
          </button>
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
  background-color: #8585ff;
  color: #fff;
  padding-left: 12px;
  padding-right: 12px;
}

.header .title {
  font-size: 20px;
  font-family: 'Microsoft YaHei', sans-serif;
  font-weight: bold;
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

.profile-section {
  margin-top: 24px;
  margin-left: 60px;
  margin-right: 60px;
}

.profile-title {
  font-size: 20px;
  font-family: 'Microsoft YaHei', sans-serif;
  font-weight: bold;
  color: #000;
  margin-bottom: 20px;
}

.empty {
  font-size: 14px;
  color: #666;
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
  font-family: 'Microsoft YaHei', sans-serif;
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

.book-card-return {
  margin-top: 12px;
  width: 100%;
  height: 27px;
  line-height: 27px;
  text-align: center;
  font-size: 14px;
  background-color: #8585ff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.book-card-return:hover {
  background-color: #6868e8;
}
</style>
