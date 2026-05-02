<template>
  <div class="follow-page">
    <div class="content-box">
      <div class="page-header">
        <h1 class="page-title">我的关注</h1>
        <p class="page-desc">查看所有已关注的标签和专题</p>
      </div>

      <div class="follow-nav">
        <div class="nav-tabs">
          <div class="tab-item" :class="{ active: activeTab === 'tags' }" @click="switchTab('tags')">
            <i class="el-icon-price-tag"></i> 关注的标签
          </div>
          <div class="tab-item" :class="{ active: activeTab === 'authors' }" @click="switchTab('authors')">
            <i class="el-icon-user"></i> 关注的作者
          </div>
        </div>
      </div>

      <div class="follow-content">
        <div class="tab-content" v-show="activeTab === 'tags'">
          <div class="empty-state" v-if="followedTags.length === 0">
            <i class="el-icon-price-tag empty-icon"></i>
            <p>暂无关注的标签</p>
            <router-link to="/" class="link-btn">去首页发现感兴趣的标签</router-link>
          </div>
          <div class="tags-grid" v-else>
            <div class="tag-card" v-for="(tag, index) in followedTags" :key="index">
              <div class="tag-card-header" @click="goToTagDetail(tag.name)">
                <img :src="tag.img" :alt="tag.name" class="tag-avatar" />
                <div class="tag-info">
                  <h3 class="tag-name">{{ tag.name }}</h3>
                  <p class="tag-desc">{{ tag.description || '探索更多精彩内容' }}</p>
                </div>
              </div>
              <div class="tag-card-actions">
                <el-button size="small" type="text" class="action-btn" @click="unfollowTag(tag.name)">
                  <i class="el-icon-minus"></i> 取消关注
                </el-button>
              </div>
            </div>
          </div>
        </div>

        <div class="tab-content" v-show="activeTab === 'authors'">
          <div class="empty-state" v-if="followedAuthors.length === 0">
            <i class="el-icon-user empty-icon"></i>
            <p>暂无关注的作者</p>
            <router-link to="/" class="link-btn">去首页发现有趣的作者</router-link>
          </div>
          <div class="authors-grid" v-else>
            <div class="author-card" v-for="(author, index) in followedAuthors" :key="index">
              <div class="author-card-header" @click="goToAuthor(author.name)">
                <img :src="author.img" :alt="author.name" class="author-avatar" />
                <div class="author-info">
                  <h3 class="author-name">{{ author.name }}</h3>
                  <p class="author-desc">{{ author.description }}</p>
                </div>
              </div>
              <div class="author-card-actions">
                <el-button size="small" type="text" class="action-btn" @click="unfollowAuthor(author.name)">
                  <i class="el-icon-minus"></i> 取消关注
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import { Message } from 'element-ui'

export default {
  name: 'Follow',
  data() {
    return {
      activeTab: 'tags'
    }
  },
  computed: {
    ...mapState({
      userInfo: state => state.Users.user,
      followedTags: state => state.Users.followedTags || [],
      followedAuthors: state => state.Users.followedAuthors || []
    })
  },
  mounted() {
    this.$store.dispatch('getUserInfo')
  },
  methods: {
    switchTab(tab) {
      this.activeTab = tab
    },
    goToTagDetail(tagName) {
      this.$router.push({
        path: '/tagDetail',
        query: {
          name: tagName
        }
      })
    },
    goToAuthor(authorName) {
      this.$store.dispatch('confirmAuthor', authorName)
      this.$router.push('/author')
    },
    unfollowTag(tagName) {
      this.$store.dispatch('unfollowTag', tagName)
      Message.success('已取消关注该标签')
    },
    unfollowAuthor(authorName) {
      this.$store.dispatch('unfollowAuthor', authorName)
      Message.success('已取消关注该作者')
    }
  }
}
</script>

<style scoped>
.follow-page {
  width: 100%;
  min-height: 100%;
  background-color: #f9f9f9;
}

.content-box {
  max-width: 960px;
  margin: 0 auto;
  padding: 30px 20px 60px;
}

.page-header {
  margin-bottom: 20px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin: 0 0 8px 0;
}

.page-desc {
  font-size: 14px;
  color: #969696;
  margin: 0;
}

.follow-nav {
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

.follow-content {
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

.tags-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.tag-card {
  width: calc(50% - 10px);
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  transition: all 0.3s ease;
  overflow: hidden;
}

.tag-card:hover {
  border-color: #ea6f5a;
  box-shadow: 0 4px 12px rgba(234, 111, 90, 0.15);
}

.tag-card-header {
  display: flex;
  align-items: center;
  padding: 20px;
  cursor: pointer;
}

.tag-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 15px;
}

.tag-info {
  flex: 1;
}

.tag-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 6px 0;
  transition: color 0.3s ease;
}

.tag-card:hover .tag-name {
  color: #ea6f5a;
}

.tag-desc {
  font-size: 13px;
  color: #969696;
  margin: 0;
}

.tag-card-actions {
  padding: 10px 20px;
  border-top: 1px solid #f0f0f0;
  display: flex;
  justify-content: flex-end;
}

.action-btn {
  color: #969696;
}

.action-btn:hover {
  color: #ea6f5a;
}

.authors-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.author-card {
  width: calc(50% - 10px);
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  transition: all 0.3s ease;
  overflow: hidden;
}

.author-card:hover {
  border-color: #ea6f5a;
  box-shadow: 0 4px 12px rgba(234, 111, 90, 0.15);
}

.author-card-header {
  display: flex;
  align-items: center;
  padding: 20px;
  cursor: pointer;
}

.author-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 15px;
}

.author-info {
  flex: 1;
}

.author-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 6px 0;
  transition: color 0.3s ease;
}

.author-card:hover .author-name {
  color: #ea6f5a;
}

.author-desc {
  font-size: 13px;
  color: #969696;
  margin: 0;
}

.author-card-actions {
  padding: 10px 20px;
  border-top: 1px solid #f0f0f0;
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 768px) {
  .nav-tabs {
    overflow-x: auto;
  }

  .tab-item {
    white-space: nowrap;
    padding: 12px 20px;
  }

  .tag-card,
  .author-card {
    width: 100%;
  }
}
</style>
