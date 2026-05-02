<template>
  <div class="tag-detail-page">
    <div class="content-box">
      <div class="tag-header" v-if="tagInfo">
        <div class="tag-main">
          <img :src="tagInfo.img" :alt="tagInfo.name" class="tag-avatar-large" />
          <div class="tag-info">
            <h1 class="tag-name">{{ tagInfo.name }}</h1>
            <p class="tag-desc">{{ tagInfo.description }}</p>
            <el-button 
              :type="isFollowed ? 'info' : 'primary'" 
              size="large" 
              class="follow-btn"
              @click="toggleFollow"
            >
              <i :class="isFollowed ? 'el-icon-minus' : 'el-icon-plus'"></i>
              {{ isFollowed ? '已关注' : '关注' }}
            </el-button>
          </div>
        </div>
      </div>

      <div class="tag-content">
        <div class="section">
          <h3 class="section-title">相关图书推荐</h3>
          <div class="book-recommendations">
            <div class="book-list">
              <div class="book-item" v-for="book in relatedBooks" :key="book.title" @click="goToBookDetail(book)">
                <img :src="book.img" :alt="book.title" class="book-cover" />
                <div class="book-info">
                  <h4 class="book-title">{{ book.title }}</h4>
                  <p class="book-author">作者：{{ book.author }}</p>
                  <p class="book-desc">{{ book.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="section">
          <h3 class="section-title">热门文章</h3>
          <div class="articles-list">
            <div class="article-item" v-for="article in articles" :key="article.title">
              <a href="#" class="article-title">{{ article.title }}</a>
              <p class="article-abstract">{{ article.abstract }}</p>
              <div class="article-meta">
                <span class="author">{{ article.author }}</span>
                <span class="comments"><i class="iconfont ic-list-comments"></i> {{ article.comments }}</span>
                <span class="likes"><i class="iconfont ic-list-like"></i> {{ article.likes }}</span>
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
  name: 'TagDetail',
  data() {
    return {
      tagInfo: null,
      relatedBooks: [],
      articles: [
        {
          title: '如何深入理解文学作品中的象征意义',
          abstract: '文学作品中的象征主义是一种重要的创作手法，通过具体的意象来表达抽象的思想和情感...',
          author: '文学爱好者',
          comments: 128,
          likes: 456
        },
        {
          title: '阅读经典的正确姿势：从读懂到读透',
          abstract: '经典文学作品往往包含着深厚的文化底蕴和思想内涵，如何才能真正读懂这些作品呢...',
          author: '读书人',
          comments: 89,
          likes: 324
        },
        {
          title: '当代文学与传统文学的传承与创新',
          abstract: '当代文学在继承传统文学精华的同时，也在不断创新和发展，形成了独特的时代特色...',
          author: '文学评论家',
          comments: 56,
          likes: 213
        }
      ],
      allTags: [
        {
          name: '人文社科',
          img: require('../../assets/img/hot1.jpg'),
          description: '探索人文社会科学的魅力'
        },
        {
          name: '@IT·互联网',
          img: require('../../assets/img/hot2.jpg'),
          description: '科技改变生活，创新引领未来'
        },
        {
          name: '读书',
          img: require('../../assets/img/hot3.jpg'),
          description: '书中自有黄金屋，书中自有颜如玉'
        },
        {
          name: '手绘',
          img: require('../../assets/img/hot4.jpg'),
          description: '用画笔记录生活的美好'
        },
        {
          name: '旅行·在路上',
          img: require('../../assets/img/hot5.png'),
          description: '身体和灵魂，总有一个在路上'
        },
        {
          name: '故事',
          img: require('../../assets/img/hot6.jpg'),
          description: '每一个故事都是一段人生'
        },
        {
          name: '历史',
          img: require('../../assets/img/hot7.jpg'),
          description: '以史为鉴，可以知兴替'
        }
      ],
      bookCovers: {
        '活着': require('../../assets/img/editor1.png'),
        '百年孤独': require('../../assets/img/editor2.jpg'),
        '追风筝的人': require('../../assets/img/editor3.jpg'),
        '解忧杂货店': require('../../assets/img/editor4.png')
      }
    }
  },
  computed: {
    ...mapState({
      userInfo: state => state.Users.user,
      followedTags: state => state.Users.followedTags || []
    }),
    isFollowed() {
      if (!this.tagInfo) return false
      return this.followedTags.some(tag => tag.name === this.tagInfo.name)
    },
    isLogin() {
      return Boolean(this.userInfo)
    }
  },
  mounted() {
    this.initPage()
  },
  watch: {
    '$route'(to, from) {
      this.initPage()
    }
  },
  methods: {
    initPage() {
      const tagName = this.$route.query.name
      if (tagName) {
        this.tagInfo = this.allTags.find(tag => tag.name === tagName) || this.allTags[0]
        this.loadRelatedBooks()
      }
    },
    loadRelatedBooks() {
      const allBooks = [
        { title: '活着', author: '余华', description: '讲述一个人和他的命运之间的友情' },
        { title: '百年孤独', author: '加西亚·马尔克斯', description: '魔幻现实主义文学的代表作' },
        { title: '追风筝的人', author: '卡勒德·胡赛尼', description: '关于友谊、背叛与救赎的感人故事' },
        { title: '解忧杂货店', author: '东野圭吾', description: '一个关于时间、命运与温暖的故事' }
      ]
      
      this.relatedBooks = allBooks.map(book => ({
        ...book,
        img: this.bookCovers[book.title] || require('../../assets/img/editor1.png')
      }))
    },
    toggleFollow() {
      if (!this.isLogin) {
        this.$router.push({
          path: '/signIn',
          query: { redirect: this.$route.fullPath }
        })
        return
      }

      if (this.isFollowed) {
        this.$store.dispatch('unfollowTag', this.tagInfo.name)
        Message.success('已取消关注')
      } else {
        this.$store.dispatch('followTag', this.tagInfo)
        Message.success('关注成功')
      }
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
    }
  }
}
</script>

<style scoped>
.tag-detail-page {
  width: 100%;
  min-height: 100%;
  background-color: #f9f9f9;
}

.content-box {
  max-width: 960px;
  margin: 0 auto;
  padding: 30px 20px 60px;
}

.tag-header {
  background-color: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  margin-bottom: 20px;
}

.tag-main {
  display: flex;
  align-items: center;
}

.tag-avatar-large {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #f0f0f0;
}

.tag-info {
  margin-left: 30px;
  flex: 1;
}

.tag-name {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin: 0 0 10px 0;
}

.tag-desc {
  font-size: 14px;
  color: #969696;
  margin: 0 0 20px 0;
}

.follow-btn {
  border-radius: 20px;
  padding: 10px 30px;
  font-size: 15px;
}

.tag-content {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  padding: 30px;
}

.section {
  margin-bottom: 40px;
}

.section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 20px 0;
  padding-bottom: 10px;
  border-bottom: 2px solid #f0f0f0;
}

.book-recommendations {
  margin-top: 10px;
}

.book-list {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.book-item {
  display: flex;
  width: calc(50% - 10px);
  padding: 15px;
  background-color: #fafafa;
  border-radius: 8px;
  transition: all 0.3s ease;
  border: 1px solid transparent;
  cursor: pointer;
}

.book-item:hover {
  border-color: #ea6f5a;
  box-shadow: 0 2px 8px rgba(234, 111, 90, 0.1);
  background-color: #fff;
}

.book-cover {
  width: 60px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  margin-right: 12px;
}

.book-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.book-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin: 0 0 4px 0;
  transition: color 0.3s ease;
}

.book-item:hover .book-title {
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

.articles-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.article-item {
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.article-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.article-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  text-decoration: none;
  transition: color 0.3s ease;
  display: block;
  margin-bottom: 8px;
}

.article-title:hover {
  color: #ea6f5a;
}

.article-abstract {
  font-size: 13px;
  color: #969696;
  margin: 0 0 10px 0;
  line-height: 1.6;
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 15px;
  font-size: 12px;
  color: #b4b4b4;
}

.article-meta .author {
  color: #333;
}

.article-meta .comments,
.article-meta .likes {
  display: flex;
  align-items: center;
  gap: 4px;
}

.article-meta i {
  font-size: 12px;
}

@media (max-width: 768px) {
  .tag-main {
    flex-direction: column;
    text-align: center;
  }

  .tag-info {
    margin-left: 0;
    margin-top: 20px;
  }

  .book-item {
    width: 100%;
  }
}
</style>
