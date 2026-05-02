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
      <div class="book-recommendations">
        <div class="section-title">图书推荐</div>
        <div class="book-list">
          <div class="book-item" v-for="book in bookRecommendations" :key="book.title" @click="goToBookDetail(book)">
            <img :src="book.img" :alt="book.title" class="book-cover">
            <div class="book-info">
              <h4 class="book-title">{{ book.title }}</h4>
              <p class="book-author">作者：{{ book.author }}</p>
              <p class="book-desc">{{ book.description }}</p>
            </div>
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
        ],
        bookRecommendations: [
          {img: require('../assets/img/editor1.png'), title: '活着', author: '余华', description: '讲述一个人和他的命运之间的友情'},
          {img: require('../assets/img/editor2.jpg'), title: '百年孤独', author: '加西亚·马尔克斯', description: '魔幻现实主义文学的代表作'},
          {img: require('../assets/img/editor3.jpg'), title: '追风筝的人', author: '卡勒德·胡赛尼', description: '关于友谊、背叛与救赎的感人故事'},
          {img: require('../assets/img/editor4.png'), title: '解忧杂货店', author: '东野圭吾', description: '一个关于时间、命运与温暖的故事'},
        ],
        articles:{
          rows:[],
          offset:0,
          limit:20,
        },
        moreButton: true,
        moreButtonLoading: false,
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
        this.$router.push({
          path: '/tagDetail',
          query: {
            name: theme
          }
        });
      },
      goToBookDetail(book) {
        this.$router.push({
          path: '/bookDetail',
          query: {
            title: book.title,
            author: book.author,
            description: book.description
          }
        });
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
    left: 670px;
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
  .book-recommendations {
    margin: 20px 0;
    padding: 15px;
    background-color: #fafafa;
    border-radius: 6px;
  }
  .book-recommendations .section-title {
    font-size: 15px;
    font-weight: 600;
    color: #333;
    margin-bottom: 15px;
    padding-bottom: 10px;
    border-bottom: 1px solid #f0f0f0;
  }
  .book-list {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
  }
  .book-item {
    display: flex;
    width: calc(50% - 10px);
    padding: 10px;
    background-color: #fff;
    border-radius: 4px;
    transition: all 0.3s ease;
    border: 1px solid transparent;
    cursor: pointer;
  }
  .book-item:hover {
    border-color: #f5e1dc;
    box-shadow: 0 2px 8px rgba(234, 111, 90, 0.1);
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
</style>
