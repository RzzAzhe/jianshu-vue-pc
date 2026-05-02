<template>
  <div class="profile-page">
    <div class="content-box">
      <div class="profile-header">
        <div class="user-avatar">
          <img :src="userInfo.header_url || require('../../assets/img/editor1.png')" :alt="userInfo.username" />
        </div>
        <div class="user-info">
          <h2 class="username">{{ userInfo.username || '用户' }}</h2>
          <p class="user-id">ID: {{ userInfo.uid || '未登录' }}</p>
          <div class="user-stats">
            <span class="stat-item">
              <strong>{{ collectionBooks.length }}</strong>
              <span class="label">收藏图书</span>
            </span>
            <span class="stat-item">
              <strong>{{ readingHistory.length }}</strong>
              <span class="label">阅读记录</span>
            </span>
            <span class="stat-item">
              <strong>{{ followedTags.length }}</strong>
              <span class="label">关注标签</span>
            </span>
          </div>
        </div>
      </div>

      <div class="profile-nav">
        <div class="nav-tabs">
          <div class="tab-item" :class="{ active: activeTab === 'collection' }" @click="switchTab('collection')">
            <i class="el-icon-star-on"></i> 收藏的图书
          </div>
          <div class="tab-item" :class="{ active: activeTab === 'history' }" @click="switchTab('history')">
            <i class="el-icon-time"></i> 阅读记录
          </div>
          <div class="tab-item" :class="{ active: activeTab === 'tags' }" @click="switchTab('tags')">
            <i class="el-icon-price-tag"></i> 关注的标签
          </div>
        </div>
      </div>

      <div class="profile-content">
        <div class="tab-content" v-show="activeTab === 'collection'">
          <div class="empty-state" v-if="collectionBooks.length === 0">
            <i class="el-icon-star-off empty-icon"></i>
            <p>暂无收藏的图书</p>
            <router-link to="/" class="link-btn">去首页发现好书</router-link>
          </div>
          <div class="book-list" v-else>
            <div class="book-item" v-for="book in collectionBooks" :key="book.title">
              <div class="book-content" @click="goToBookDetail(book)">
                <img :src="book.img" :alt="book.title" class="book-cover" />
                <div class="book-info">
                  <h4 class="book-title">{{ book.title }}</h4>
                  <p class="book-author">作者：{{ book.author }}</p>
                  <p class="book-desc">{{ book.description }}</p>
                </div>
              </div>
              <div class="book-actions">
                <el-button size="small" type="text" class="action-btn" @click="removeFromCollection(book)">
                  <i class="el-icon-star-on"></i> 取消收藏
                </el-button>
                <el-button size="small" type="primary" @click="startReading(book)">
                  <i class="el-icon-reading"></i> 开始阅读
                </el-button>
              </div>
            </div>
          </div>
        </div>

        <div class="tab-content" v-show="activeTab === 'history'">
          <div class="empty-state" v-if="readingHistory.length === 0">
            <i class="el-icon-time empty-icon"></i>
            <p>暂无阅读记录</p>
            <router-link to="/" class="link-btn">去首页开始阅读</router-link>
          </div>
          <div class="history-list" v-else>
            <div class="history-item" v-for="(item, index) in readingHistory" :key="index">
              <div class="history-content" @click="goToBookDetail(item.book)">
                <img :src="item.book.img" :alt="item.book.title" class="book-cover-small" />
                <div class="history-info">
                  <h4 class="book-title">{{ item.book.title }}</h4>
                  <p class="book-author">作者：{{ item.book.author }}</p>
                  <p class="read-time">阅读时间：{{ formatTime(item.readTime) }}</p>
                </div>
              </div>
              <div class="history-actions">
                <el-button size="small" type="primary" @click="startReading(item.book)">
                  <i class="el-icon-reading"></i> 继续阅读
                </el-button>
                <el-button size="small" type="text" class="action-btn" @click="removeFromHistory(index)">
                  <i class="el-icon-delete"></i> 删除
                </el-button>
              </div>
            </div>
          </div>
        </div>

        <div class="tab-content" v-show="activeTab === 'tags'">
          <div class="empty-state" v-if="followedTags.length === 0">
            <i class="el-icon-price-tag empty-icon"></i>
            <p>暂无关注的标签</p>
            <router-link to="/" class="link-btn">去首页发现感兴趣的标签</router-link>
          </div>
          <div class="tags-list" v-else>
            <div class="tag-item" v-for="(tag, index) in followedTags" :key="index">
              <div class="tag-info" @click="goToTagDetail(tag.name)">
                <img :src="tag.img" :alt="tag.name" class="tag-avatar" />
                <span class="tag-name">{{ tag.name }}</span>
              </div>
              <el-button size="small" type="text" class="action-btn" @click="unfollowTag(tag.name)">
                <i class="el-icon-minus"></i> 取消关注
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapState } from 'vuex'
import { Message } from 'element-ui'

export default {
  name: 'Profile',
  data() {
    return {
      activeTab: 'collection'
    }
  },
  computed: {
    ...mapState({
      userInfo: state => state.Users.user,
      collectionBooks: state => state.Users.collectionBooks || [],
      readingHistory: state => state.Users.readingHistory || [],
      followedTags: state => state.Users.followedTags || []
    })
  },
  mounted() {
    this.$store.dispatch('getUserInfo')
  },
  methods: {
    switchTab(tab) {
      this.activeTab = tab
    },
    goToBookDetail(book) {
      this.$router.push({
        path: '/bookDetail',
        query: {
          title: book.title,
          author: book.author,
          description: book.description
        }
      })
    },
    goToTagDetail(tagName) {
      this.$router.push({
        path: '/tagDetail',
        query: {
          name: tagName
        }
      })
    },
    removeFromCollection(book) {
      this.$store.dispatch('removeFromCollection', book)
      Message.success('已取消收藏')
    },
    removeFromHistory(index) {
      this.$store.dispatch('removeFromHistory', index)
      Message.success('已删除阅读记录')
    },
    unfollowTag(tagName) {
      this.$store.dispatch('unfollowTag', tagName)
      Message.success('已取消关注该标签')
    },
    startReading(book) {
      this.$store.dispatch('addToReadingHistory', book)
      Message.info('正在打开电子书阅读器...')
    },
    formatTime(timestamp) {
      const date = new Date(timestamp)
      return date.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }
}
</script>

<style scoped>
.profile-page {
  width: 100%;
  min-height: 100%;
  background-color: #f9f9f9;
}

.content-box {
  max-width: 960px;
  margin: 0 auto;
  padding: 30px 20px 60px;
}

.profile-header {
  display: flex;
  align-items: center;
  background-color: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  margin-bottom: 20px;
}

.user-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #f0f0f0;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-info {
  margin-left: 30px;
  flex: 1;
}

.username {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin: 0 0 8px 0;
}

.user-id {
  font-size: 13px;
  color: #969696;
  margin: 0 0 15px 0;
}

.user-stats {
  display: flex;
  gap: 30px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-item strong {
  font-size: 20px;
  font-weight: 700;
  color: #333;
}

.stat-item .label {
  font-size: 13px;
  color: #969696;
  margin-top: 4px;
}

.profile-nav {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  margin-bottom: 20px;
}

.nav-tabs {
  display: flex;
  border-bottom: 1px solid #f0f0f0;
}

.tab-item {
  padding: 16px 30px;
  font-size: 15px;
  color: #969696;
  cursor: pointer;
  transition: all 0.3s ease;
  border-bottom: 2px solid transparent;
}

.tab-item:hover {
  color: #333;
}

.tab-item.active {
  color: #ea6f5a;
  border-bottom-color: #ea6f5a;
  font-weight: 600;
}

.profile-content {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  padding: 20px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #969696;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 20px;
  color: #d0d0d0;
}

.empty-state p {
  font-size: 15px;
  margin: 0 0 20px 0;
}

.link-btn {
  display: inline-block;
  padding: 10px 25px;
  background-color: #ea6f5a;
  color: #fff;
  border-radius: 20px;
  font-size: 14px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.link-btn:hover {
  background-color: #ec6149;
}

.book-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.book-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 15px;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.book-item:hover {
  border-color: #ea6f5a;
  box-shadow: 0 2px 8px rgba(234, 111, 90, 0.1);
}

.book-content {
  display: flex;
  cursor: pointer;
  flex: 1;
}

.book-cover {
  width: 60px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  margin-right: 15px;
}

.book-info {
  flex: 1;
}

.book-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin: 0 0 6px 0;
  transition: color 0.3s ease;
}

.book-content:hover .book-title {
  color: #ea6f5a;
}

.book-author {
  font-size: 12px;
  color: #969696;
  margin: 0 0 6px 0;
}

.book-desc {
  font-size: 12px;
  color: #787878;
  margin: 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.book-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-left: 15px;
}

.action-btn {
  color: #969696;
}

.action-btn:hover {
  color: #ea6f5a;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.history-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 15px;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.history-item:hover {
  border-color: #ea6f5a;
  box-shadow: 0 2px 8px rgba(234, 111, 90, 0.1);
}

.history-content {
  display: flex;
  cursor: pointer;
  flex: 1;
}

.book-cover-small {
  width: 50px;
  height: 65px;
  object-fit: cover;
  border-radius: 4px;
  margin-right: 12px;
}

.history-info {
  flex: 1;
}

.read-time {
  font-size: 12px;
  color: #969696;
  margin: 4px 0 0 0;
}

.history-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-left: 15px;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.tag-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: calc(50% - 8px);
  padding: 15px;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.tag-item:hover {
  border-color: #ea6f5a;
  box-shadow: 0 2px 8px rgba(234, 111, 90, 0.1);
}

.tag-info {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.tag-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 12px;
}

.tag-name {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.tag-info:hover .tag-name {
  color: #ea6f5a;
}

@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    text-align: center;
  }

  .user-info {
    margin-left: 0;
    margin-top: 20px;
  }

  .nav-tabs {
    overflow-x: auto;
  }

  .tab-item {
    white-space: nowrap;
    padding: 12px 20px;
  }

  .tag-item {
    width: 100%;
  }
}
</style>
