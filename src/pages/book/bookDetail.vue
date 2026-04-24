<template>
  <div class="book-detail">
    <div class="content-box">
      <div class="book-header">
        <img :src="bookCover" :alt="bookInfo.title" class="book-cover-large">
        <div class="book-info-main">
          <h1 class="book-title">{{ bookInfo.title }}</h1>
          <p class="book-author">作者：{{ bookInfo.author }}</p>
          <div class="book-rating">
            <span class="rating-score">9.0</span>
            <span class="rating-count">12,345 人评价</span>
          </div>
          <p class="book-short-desc">{{ bookInfo.description }}</p>
        </div>
      </div>

      <div class="book-actions">
        <el-button type="primary" size="large" class="action-btn buy-btn" @click="handleBuy">
          <i class="el-icon-shopping-cart-full"></i>
          购买此书
        </el-button>
        <el-button type="success" size="large" class="action-btn read-btn" @click="handleRead">
          <i class="el-icon-reading"></i>
          开始阅读电子书
        </el-button>
        <el-button type="info" size="large" class="action-btn collect-btn" @click="handleCollect">
          <i class="el-icon-star-off"></i>
          加入收藏
        </el-button>
      </div>

      <div class="book-content">
        <div class="section">
          <h3 class="section-title">内容简介</h3>
          <div class="section-content">
            <p>{{ bookInfo.description }}</p>
            <p>这是一部深刻的文学作品，讲述了主人公在困境中展现出的人性光辉。通过细腻的笔触和生动的人物塑造，作者带领读者进入一个充满情感共鸣的世界。</p>
            <p>本书自出版以来，受到了广泛的好评，被翻译成多种语言，在全球范围内拥有大量读者。无论是文学爱好者还是普通读者，都能从这本书中获得深刻的阅读体验。</p>
          </div>
        </div>

        <div class="section">
          <h3 class="section-title">作者简介</h3>
          <div class="section-content">
            <p>{{ bookInfo.author }}，当代著名作家，曾获得多项国内外文学奖项。其作品以深刻的社会洞察力和独特的叙事风格著称，被广泛翻译并在全球发行。</p>
            <p>作者的其他代表作包括：《XXXX》、《XXXX》等，均获得了文坛的高度评价和读者的热烈追捧。</p>
          </div>
        </div>

        <div class="section">
          <h3 class="section-title">阅读方式</h3>
          <div class="section-content reading-options">
            <div class="option-card" @click="handleBuy">
              <div class="option-icon">
                <i class="el-icon-shopping-cart-full"></i>
              </div>
              <h4>购买实体书</h4>
              <p>立即购买，享受纸质阅读体验</p>
              <span class="price">¥ 49.00</span>
            </div>
            <div class="option-card" @click="handleRead">
              <div class="option-icon ebook">
                <i class="el-icon-reading"></i>
              </div>
              <h4>阅读电子书</h4>
              <p>随时随地，在线阅读</p>
              <span class="price">¥ 29.00</span>
            </div>
            <div class="option-card" @click="handleSample">
              <div class="option-icon sample">
                <i class="el-icon-document"></i>
              </div>
              <h4>免费试读</h4>
              <p>先读几章，再做决定</p>
              <span class="price">免费</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Message } from 'element-ui'

export default {
  name: 'BookDetail',
  data() {
    return {
      bookInfo: {
        title: '',
        author: '',
        description: ''
      },
      bookCovers: {
        '活着': require('../../assets/img/editor1.png'),
        '百年孤独': require('../../assets/img/editor2.jpg'),
        '追风筝的人': require('../../assets/img/editor3.jpg'),
        '解忧杂货店': require('../../assets/img/editor4.png')
      }
    }
  },
  computed: {
    bookCover() {
      return this.bookCovers[this.bookInfo.title] || require('../../assets/img/editor1.png')
    }
  },
  mounted() {
    const { title, author, description } = this.$route.query
    this.bookInfo = {
      title: title || '活着',
      author: author || '余华',
      description: description || '讲述一个人和他的命运之间的友情'
    }
  },
  methods: {
    handleBuy() {
      Message.info('正在跳转购买页面...')
    },
    handleRead() {
      Message.info('正在打开电子书阅读器...')
    },
    handleCollect() {
      Message.success('已加入收藏夹')
    },
    handleSample() {
      Message.info('正在打开试读章节...')
    }
  }
}
</script>

<style scoped>
.book-detail {
  width: 100%;
  min-height: 100%;
  background-color: #f9f9f9;
}

.content-box {
  max-width: 960px;
  margin: 0 auto;
  padding: 30px 20px 60px;
}

.book-header {
  display: flex;
  background-color: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  margin-bottom: 20px;
}

.book-cover-large {
  width: 180px;
  height: 240px;
  object-fit: cover;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.book-info-main {
  flex: 1;
  margin-left: 40px;
}

.book-title {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin: 0 0 15px 0;
}

.book-author {
  font-size: 16px;
  color: #969696;
  margin: 0 0 20px 0;
}

.book-rating {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.rating-score {
  font-size: 24px;
  font-weight: 600;
  color: #ea6f5a;
  margin-right: 15px;
}

.rating-count {
  font-size: 14px;
  color: #969696;
}

.book-short-desc {
  font-size: 15px;
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.book-actions {
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
}

.action-btn {
  flex: 1;
  border-radius: 25px;
  padding: 12px 0;
  font-size: 16px;
  font-weight: 500;
  border: none;
}

.buy-btn {
  background-color: #ea6f5a;
}

.buy-btn:hover {
  background-color: #ec6149;
}

.read-btn {
  background-color: #42c02e;
}

.read-btn:hover {
  background-color: #3db922;
}

.collect-btn {
  background-color: #a0a0a0;
}

.collect-btn:hover {
  background-color: #888;
}

.book-content {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  padding: 30px;
}

.section {
  margin-bottom: 35px;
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

.section-content {
  color: #666;
  line-height: 1.8;
  font-size: 15px;
}

.section-content p {
  margin: 0 0 15px 0;
}

.section-content p:last-child {
  margin-bottom: 0;
}

.reading-options {
  display: flex;
  gap: 20px;
  margin-top: 10px;
}

.option-card {
  flex: 1;
  padding: 25px 20px;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: #fafafa;
}

.option-card:hover {
  border-color: #ea6f5a;
  box-shadow: 0 4px 12px rgba(234, 111, 90, 0.15);
  transform: translateY(-2px);
}

.option-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 15px;
  border-radius: 50%;
  background-color: rgba(234, 111, 90, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.option-icon i {
  font-size: 28px;
  color: #ea6f5a;
}

.option-icon.ebook {
  background-color: rgba(66, 192, 46, 0.1);
}

.option-icon.ebook i {
  color: #42c02e;
}

.option-icon.sample {
  background-color: rgba(100, 100, 100, 0.1);
}

.option-icon.sample i {
  color: #666;
}

.option-card h4 {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.option-card p {
  font-size: 13px;
  color: #969696;
  margin: 0 0 10px 0;
}

.price {
  font-size: 18px;
  font-weight: 600;
  color: #ea6f5a;
}

@media (max-width: 768px) {
  .book-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .book-info-main {
    margin-left: 0;
    margin-top: 25px;
  }

  .book-actions {
    flex-direction: column;
  }

  .reading-options {
    flex-direction: column;
  }
}
</style>