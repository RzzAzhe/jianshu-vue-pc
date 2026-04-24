<template>
  <div class="homepage">
    <div class="home-main-left">
      <div class="homepageCarousel" @mouseover="clearTimer()" @mouseout="selfAdd()">
        <div class="carouselshow">
          <transition-group tag="ul" name="carousel">
            <li v-for="(img,index) in carouselImg" :key="index" v-show="mark === index">
              <a href="#"><img :src="img"/></a>
            </li>
          </transition-group>
        </div>
        <div class="carousel-bar">
          <span v-for="(item,index) in carouselImg" :key="index" :class="{active: mark === index}"
                @click="changeMark(index)"></span>
        </div>
      </div>
      <div class="hots">
        <a class="hot" @click="viewMore(hot.name)" v-for="hot in hots">
          <img :src="hot.src" alt=""><span class="name" v-text="hot.name"></span>
        </a>
        <a href="#" class="more-hot">更多热门主题<i class="iconfont ic-link"></i></a>
      </div>

      <div class="featured-section">
        <div class="section-title">
          <span class="title-text">📚 精选推荐</span>
          <span class="subtitle">为你精选优质内容</span>
        </div>
        
        <div class="recommended-books">
          <div class="section-header">
            <span class="section-name">热门图书</span>
            <a href="#" class="section-more">更多图书<i class="iconfont ic-link"></i></a>
          </div>
          <div class="book-list">
            <div class="book-item" v-for="book in recommendedBooks" :key="book.id">
              <div class="book-cover">
                <img :src="book.cover" :alt="book.title">
              </div>
              <div class="book-info">
                <h4 class="book-title">{{ book.title }}</h4>
                <p class="book-author">{{ book.author }}</p>
                <p class="book-desc">{{ book.description }}</p>
                <div class="book-meta">
                  <span class="book-rating">⭐ {{ book.rating }}</span>
                  <span class="book-readers">{{ book.readers }}人读过</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="recommended-articles">
          <div class="section-header">
            <span class="section-name">精选文章</span>
            <a href="#" class="section-more">更多文章<i class="iconfont ic-link"></i></a>
          </div>
          <div class="article-grid">
            <div class="article-card" v-for="article in featuredArticles" :key="article.id">
              <div class="article-cover" v-if="article.cover">
                <img :src="article.cover" :alt="article.title">
              </div>
              <div class="article-content">
                <h4 class="article-title">{{ article.title }}</h4>
                <p class="article-excerpt">{{ article.excerpt }}</p>
                <div class="article-footer">
                  <span class="article-author">{{ article.author }}</span>
                  <span class="article-stats">
                    <i class="iconfont ic-like"></i> {{ article.likes }}
                    <i class="iconfont ic-comments"></i> {{ article.comments }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="quick-links">
          <div class="section-header">
            <span class="section-name">快速入口</span>
          </div>
          <div class="links-grid">
            <a href="#" class="link-item" v-for="link in quickLinks" :key="link.id">
              <span class="link-icon">{{ link.icon }}</span>
              <span class="link-text">{{ link.name }}</span>
              <span class="link-arrow">›</span>
            </a>
          </div>
        </div>
      </div>

      <div class="split-line"></div>
      <!--按需加载文章-->
      <article-list :articleList="articles.rows"></article-list>
      <div class="more" v-show="articles.rows.length > 0 && moreButton">
        <el-button type="info" round @click="articleMore"><i class="el-icon-loading" v-show="moreButtonLoading"></i>阅读更多</el-button>
      </div>

    </div>
    <div class="home-main-right">
      <div class="board">
        <a href="#"><img src="../assets/img/banner.png" alt=""></a>
        <a href="#"><img src="../assets/img/banner2.png" alt=""></a>
        <a href="#"><img src="../assets/img/banner3.png" alt=""></a>
        <a href="#"><img src="../assets/img/banner4.png" alt=""></a>
        <a href="#"><img src="../assets/img/banner5.png" alt=""></a>
      </div>
      <a href="javascript:;" id="download-qrcode">
        <img src="../assets/img/qrcode.png" alt="" class="qrcode">
        <div class="info">
          <div class="title" @click="getArticleList">下载简书手机App<i class="iconfont ic-link"></i></div>
          <div class="description">随时随地发现和创作内容</div>
        </div>
      </a>
      <recommended-author></recommended-author>
    </div>
  </div>
</template>

<script>
  import {mapState} from 'vuex'
  import recommendedAuthor from '../components/recommendedAuthor'
  import ArticleList from './../pages/article/articleList'
  import {Message, MessageBox} from 'element-ui'

  export default {
    components: {
      recommendedAuthor,
      ArticleList
    },
    computed: {
      ...mapState({
        // articles: state => state.Author.authorInformation[0].articleLists.hots
      })
    },
    data() {
      return {
        timer: null,
        mark: 0,  //比对图片索引的变量
        carouselImg: [
          require('../assets/img/carousel1.jpg'),
          require('../assets/img/carousel2.jpg'),
          require('../assets/img/carousel3.jpg')
        ],
        hots: [
          {src: require('../assets/img/hot1.jpg'), name: '人文社科'},
          {src: require('../assets/img/hot2.jpg'), name: '@IT·互联网'},
          {src: require('../assets/img/hot3.jpg'), name: '读书'},
          {src: require('../assets/img/hot4.jpg'), name: '手绘'},
          {src: require('../assets/img/hot5.png'), name: '旅行·在路上'},
          {src: require('../assets/img/hot6.jpg'), name: '故事'},
          {src: require('../assets/img/hot7.jpg'), name: '历史'},
          {src: require('../assets/img/hot1.jpg'), name: '摄影'},
          {src: require('../assets/img/hot2.jpg'), name: '美食'},
          {src: require('../assets/img/hot3.jpg'), name: '设计'},
          {src: require('../assets/img/hot4.jpg'), name: '音乐'},
          {src: require('../assets/img/hot5.png'), name: '电影'},
          {src: require('../assets/img/hot6.jpg'), name: '动漫'},
          {src: require('../assets/img/hot7.jpg'), name: '体育'},
          {src: require('../assets/img/hot1.jpg'), name: '健康'},
          {src: require('../assets/img/hot2.jpg'), name: '职场'},
          {src: require('../assets/img/hot3.jpg'), name: '教育'},
          {src: require('../assets/img/hot4.jpg'), name: '科技'},
        ],
        articles:{
          rows:[],
          offset:0,
          limit:20,
        },
        moreButton: true,
        moreButtonLoading: false,
        recommendedBooks: [
          {
            id: 1,
            title: '活着',
            author: '余华',
            description: '讲述了一个人和他命运之间的友情，这是最为感人的友情，因为他们互相感激，同时也互相仇恨。',
            cover: require('../assets/img/hot1.jpg'),
            rating: '9.4',
            readers: '125,890'
          },
          {
            id: 2,
            title: '三体',
            author: '刘慈欣',
            description: '文化大革命如火如荼进行的同时，军方探寻外星文明的绝秘计划"红岸工程"取得了突破性进展。',
            cover: require('../assets/img/hot2.jpg'),
            rating: '9.3',
            readers: '210,456'
          },
          {
            id: 3,
            title: '百年孤独',
            author: '加西亚·马尔克斯',
            description: '《百年孤独》是魔幻现实主义文学的代表作，描写了布恩迪亚家族七代人的传奇故事。',
            cover: require('../assets/img/hot3.jpg'),
            rating: '9.2',
            readers: '89,234'
          }
        ],
        featuredArticles: [
          {
            id: 1,
            title: '如何写出令人难忘的故事',
            excerpt: '好的故事需要有引人入胜的开头、扣人心弦的情节和令人回味的结尾。本文将分享一些写作技巧...',
            author: '写作大师',
            cover: require('../assets/img/hot4.jpg'),
            likes: '2,345',
            comments: '156'
          },
          {
            id: 2,
            title: '程序员的自我修养：代码艺术',
            excerpt: '优秀的代码不仅仅是能够运行，更应该是优雅、可维护和高效的。让我们一起探讨代码的艺术...',
            author: '技术极客',
            cover: require('../assets/img/hot5.png'),
            likes: '3,890',
            comments: '324'
          },
          {
            id: 3,
            title: '旅行的意义：在路上寻找自己',
            excerpt: '旅行不仅是去看风景，更是一次心灵的洗礼。每一次出发，都是对未知的探索和对自我的发现...',
            author: '旅行达人',
            cover: require('../assets/img/hot6.jpg'),
            likes: '5,678',
            comments: '489'
          },
          {
            id: 4,
            title: '美食与生活：一道菜的故事',
            excerpt: '每一道美食背后都有一个故事。让我们一起品味那些承载着记忆与情感的美味佳肴...',
            author: '美食评论家',
            cover: require('../assets/img/hot7.jpg'),
            likes: '4,123',
            comments: '267'
          }
        ],
        quickLinks: [
          { id: 1, name: '新手写作指南', icon: '✍️' },
          { id: 2, name: '热门话题讨论', icon: '🔥' },
          { id: 3, name: '专题精选集', icon: '📋' },
          { id: 4, name: '作者排行榜', icon: '🏆' },
          { id: 5, name: '投稿须知', icon: '📝' },
          { id: 6, name: '社区规则', icon: '📏' }
        ]
      }
    },
    mounted() {
      this.getArticleList();
    },
    methods: {
      getArticleList() {
        this.$axios.get('/getArticleList',{params:{offset:this.articles.offset,limit:this.articles.limit}}).then(res => {
          this.moreButtonLoading = false;
          if(res.rows.length < this.articles.limit){
            this.moreButton = false
          }
          if(res.rows.length > 0){
            this.articles.offset = this.articles.offset + res.count;
          }else{
            this.moreButton = false
            Message.success('已经没有更多新的信息了')
            return false;
          }
          this.articles.rows.push(...res.rows);
        }).catch(err => {
        })
      },
      articleMore() {
        this.moreButtonLoading = true;
        setTimeout(()=>{
          this.getArticleList();
        },1000)

      },
      //自加1
      selfAdd() {
        var self = this;
        self.timer = setInterval(function () {
          self.mark++;
          if (self.mark === 3) {
            self.mark = 0;
          }
        }, 3500);
      },
      changeMark(index) {
        this.mark = index;
      },
      clearTimer() {
        clearInterval(this.timer);
      },
      viewMore(theme) {
        this.$store.dispatch('confirmAuthor', theme);
        this.$router.push('/author');
      }
    },
    created() {
      this.selfAdd();
    }
  }
</script>
<style scoped>

  .homepage {
    width: 960px;
    margin: 0 auto;
    padding: 20px 0 180px 30px;
    box-sizing: border-box;
    position: relative;
  }
  .homepage::before {
    content: '';
    position: absolute;
    left: 645px;
    top: 20px;
    bottom: 180px;
    width: 1px;
    background: linear-gradient(to bottom, transparent, #e8e8e8 10%, #e8e8e8 90%, transparent);
  }
  .home-main-left {
    width: 615px;
    float: left;
    padding-right: 30px;
  }
  .home-main-right {
    width: 280px;
    margin:0 0 0 35px;
    display: inline-block;
  }
  .homepage .homepageCarousel {
    border-radius: 6px;
    overflow: hidden;
    z-index: 1000;
    width: 615px;
    height: 270px;
    position: relative;
    border: 1px solid #eeeeee;
  }

  .homepage .homepageCarousel ul {
    overflow: hidden;
  }

  .homepage .homepageCarousel .carouselshow {
    width: 615px;
    height: 270px;
  }

  .homepage .homepageCarousel li {
    position: absolute;
  }

  .homepage .homepageCarousel img {
    width: 615px;
    height: 270px;
  }

  .homepage .homepageCarousel .carousel-bar {
    position: absolute;
    width: 100%;
    bottom: 10px;
    margin: 0 auto;
    z-index: 10;
    text-align: center;
  }

  .homepage .homepageCarousel .carousel-bar span {
    width: 20px;
    height: 5px;
    border: 1px solid hsla(0, 0%, 47%, .4);
    background-color: hsla(0, 0%, 47%, .4);
    display: inline-block;
    margin-right: 10px;
  }

  .homepage .homepageCarousel .active {
    background: white !important;
  }
  .more{
    width: 100%;
    padding: 30px 15px;
  }
  .more button{
    width: 100%;
  }
  .home-main-right .recommended-authors {
    margin-top: 30px;
  }
  .homepage .hots .hot:hover {
    background-color: #fff5f5;
    border-color: #ea6f5a;
    transition: all 0.3s ease;
  }
  .homepage .hots .hot:hover .name {
    color: #ea6f5a;
  }
  .homepage .more-hot:hover {
    color: #ea6f5a;
  }

  .featured-section {
    margin: 20px 0;
  }

  .featured-section .section-title {
    margin-bottom: 20px;
    padding: 15px 0;
    border-bottom: 2px solid #f0f0f0;
  }

  .featured-section .section-title .title-text {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin-right: 10px;
  }

  .featured-section .section-title .subtitle {
    font-size: 13px;
    color: #999;
  }

  .featured-section .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
  }

  .featured-section .section-header .section-name {
    font-size: 15px;
    font-weight: 600;
    color: #333;
    padding-left: 8px;
    border-left: 3px solid #ea6f5a;
  }

  .featured-section .section-header .section-more {
    font-size: 13px;
    color: #999;
    transition: color 0.3s ease;
  }

  .featured-section .section-header .section-more:hover {
    color: #ea6f5a;
  }

  .recommended-books {
    margin-bottom: 30px;
  }

  .recommended-books .book-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  .recommended-books .book-item {
    display: flex;
    padding: 15px;
    background-color: #fafafa;
    border-radius: 8px;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .recommended-books .book-item:hover {
    background-color: #fff5f5;
    box-shadow: 0 2px 12px rgba(234, 111, 90, 0.1);
    transform: translateX(5px);
  }

  .recommended-books .book-cover {
    width: 80px;
    height: 110px;
    flex-shrink: 0;
    border-radius: 4px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }

  .recommended-books .book-cover img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .recommended-books .book-info {
    flex: 1;
    margin-left: 15px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .recommended-books .book-title {
    font-size: 15px;
    font-weight: 600;
    color: #333;
    margin: 0 0 5px 0;
    transition: color 0.3s ease;
  }

  .recommended-books .book-item:hover .book-title {
    color: #ea6f5a;
  }

  .recommended-books .book-author {
    font-size: 13px;
    color: #666;
    margin: 0 0 8px 0;
  }

  .recommended-books .book-desc {
    font-size: 12px;
    color: #999;
    margin: 0 0 10px 0;
    line-height: 1.6;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .recommended-books .book-meta {
    display: flex;
    gap: 15px;
    font-size: 12px;
    color: #999;
  }

  .recommended-books .book-rating {
    color: #ffa62f;
    font-weight: 500;
  }

  .recommended-articles {
    margin-bottom: 30px;
  }

  .recommended-articles .article-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }

  .recommended-articles .article-card {
    background-color: #fff;
    border: 1px solid #f0f0f0;
    border-radius: 8px;
    overflow: hidden;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .recommended-articles .article-card:hover {
    border-color: #f5e1dc;
    box-shadow: 0 4px 12px rgba(234, 111, 90, 0.08);
    transform: translateY(-3px);
  }

  .recommended-articles .article-cover {
    width: 100%;
    height: 120px;
    overflow: hidden;
  }

  .recommended-articles .article-cover img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  .recommended-articles .article-card:hover .article-cover img {
    transform: scale(1.05);
  }

  .recommended-articles .article-content {
    padding: 12px;
  }

  .recommended-articles .article-title {
    font-size: 14px;
    font-weight: 600;
    color: #333;
    margin: 0 0 8px 0;
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    transition: color 0.3s ease;
  }

  .recommended-articles .article-card:hover .article-title {
    color: #ea6f5a;
  }

  .recommended-articles .article-excerpt {
    font-size: 12px;
    color: #999;
    margin: 0 0 10px 0;
    line-height: 1.6;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .recommended-articles .article-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    color: #b4b4b4;
  }

  .recommended-articles .article-stats {
    display: flex;
    gap: 10px;
  }

  .recommended-articles .article-stats i {
    margin-right: 3px;
  }

  .quick-links {
    margin-bottom: 10px;
  }

  .quick-links .links-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }

  .quick-links .link-item {
    display: flex;
    align-items: center;
    padding: 12px 15px;
    background-color: #fafafa;
    border-radius: 8px;
    text-decoration: none;
    transition: all 0.3s ease;
  }

  .quick-links .link-item:hover {
    background-color: #fff5f5;
    transform: scale(1.02);
  }

  .quick-links .link-icon {
    font-size: 18px;
    margin-right: 8px;
  }

  .quick-links .link-text {
    flex: 1;
    font-size: 13px;
    color: #333;
    transition: color 0.3s ease;
  }

  .quick-links .link-item:hover .link-text {
    color: #ea6f5a;
  }

  .quick-links .link-arrow {
    font-size: 14px;
    color: #ccc;
    transition: all 0.3s ease;
  }

  .quick-links .link-item:hover .link-arrow {
    color: #ea6f5a;
    transform: translateX(3px);
  }
</style>
