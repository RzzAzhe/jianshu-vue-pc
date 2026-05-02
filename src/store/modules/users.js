import * as types from '../mutation-types'


const state = {
  user: null,
  collectionBooks: [],
  readingHistory: [],
  followedTags: [],
  followedAuthors: []
};

const mutations = {

  [types.GET_USER_INFO](state,str){
    let user = JSON.parse(localStorage.getItem('userInfo'));
    if(!user){
      user = JSON.parse(sessionStorage.getItem('userInfo'))
    }
    state.user = user
  },
  [types.CHANGE_USER_INFO](state,payload){
    if(payload.isChecked){
      localStorage.setItem('userInfo',JSON.stringify(payload))
    }else{
      sessionStorage.setItem('userInfo',JSON.stringify(payload))
    }
    state.user = payload
  },
  [types.SIGN_UP_USER](state,payload){
    const userInfo = {
      username: payload.username,
      uid: 'user-' + Date.now(),
      token: 'mock-token-' + Date.now(),
      isChecked: payload.login
    }
    if(payload.login){
      localStorage.setItem('userInfo',JSON.stringify(userInfo))
    }else{
      sessionStorage.setItem('userInfo',JSON.stringify(userInfo))
    }
    state.user = userInfo
  },
  [types.LOGOUT](state,payload){
    localStorage.removeItem('userInfo')
    sessionStorage.removeItem('userInfo')
    localStorage.removeItem('token')
    localStorage.removeItem('userCollections')
    localStorage.removeItem('userReadingHistory')
    localStorage.removeItem('userFollowedTags')
    localStorage.removeItem('userFollowedAuthors')
    state.user = null
    state.collectionBooks = []
    state.readingHistory = []
    state.followedTags = []
    state.followedAuthors = []
  },
  [types.GET_USER_COLLECTIONS](state) {
    const userId = (state.user && state.user.uid) || 'guest';
    const savedCollections = localStorage.getItem(`collections_${userId}`);
    const savedHistory = localStorage.getItem(`readingHistory_${userId}`);
    const savedTags = localStorage.getItem(`followedTags_${userId}`);
    const savedAuthors = localStorage.getItem(`followedAuthors_${userId}`);
    
    if (savedCollections) {
      state.collectionBooks = JSON.parse(savedCollections);
    } else {
      state.collectionBooks = [];
    }
    
    if (savedHistory) {
      state.readingHistory = JSON.parse(savedHistory);
    } else {
      state.readingHistory = [];
    }
    
    if (savedTags) {
      state.followedTags = JSON.parse(savedTags);
    } else {
      state.followedTags = [];
    }
    
    if (savedAuthors) {
      state.followedAuthors = JSON.parse(savedAuthors);
    } else {
      state.followedAuthors = [];
    }
  },
  [types.ADD_TO_COLLECTION](state, book) {
    const exists = state.collectionBooks.some(b => b.title === book.title);
    if (!exists) {
      state.collectionBooks.unshift(book);
      const userId = (state.user && state.user.uid) || 'guest';
      localStorage.setItem(`collections_${userId}`, JSON.stringify(state.collectionBooks));
    }
  },
  [types.REMOVE_FROM_COLLECTION](state, book) {
    const index = state.collectionBooks.findIndex(b => b.title === book.title);
    if (index > -1) {
      state.collectionBooks.splice(index, 1);
      const userId = (state.user && state.user.uid) || 'guest';
      localStorage.setItem(`collections_${userId}`, JSON.stringify(state.collectionBooks));
    }
  },
  [types.ADD_TO_READING_HISTORY](state, book) {
    const historyItem = {
      book: book,
      readTime: Date.now()
    };
    const existingIndex = state.readingHistory.findIndex(item => item.book.title === book.title);
    if (existingIndex > -1) {
      state.readingHistory.splice(existingIndex, 1);
    }
    state.readingHistory.unshift(historyItem);
    const userId = (state.user && state.user.uid) || 'guest';
    localStorage.setItem(`readingHistory_${userId}`, JSON.stringify(state.readingHistory));
  },
  [types.REMOVE_FROM_HISTORY](state, index) {
    if (index > -1 && index < state.readingHistory.length) {
      state.readingHistory.splice(index, 1);
      const userId = (state.user && state.user.uid) || 'guest';
      localStorage.setItem(`readingHistory_${userId}`, JSON.stringify(state.readingHistory));
    }
  },
  [types.FOLLOW_TAG](state, tag) {
    const exists = state.followedTags.some(t => t.name === tag.name);
    if (!exists) {
      state.followedTags.unshift(tag);
      const userId = (state.user && state.user.uid) || 'guest';
      localStorage.setItem(`followedTags_${userId}`, JSON.stringify(state.followedTags));
    }
  },
  [types.UNFOLLOW_TAG](state, tagName) {
    const index = state.followedTags.findIndex(t => t.name === tagName);
    if (index > -1) {
      state.followedTags.splice(index, 1);
      const userId = (state.user && state.user.uid) || 'guest';
      localStorage.setItem(`followedTags_${userId}`, JSON.stringify(state.followedTags));
    }
  },
  [types.FOLLOW_AUTHOR](state, author) {
    const exists = state.followedAuthors.some(a => a.name === author.name);
    if (!exists) {
      state.followedAuthors.unshift(author);
      const userId = (state.user && state.user.uid) || 'guest';
      localStorage.setItem(`followedAuthors_${userId}`, JSON.stringify(state.followedAuthors));
    }
  },
  [types.UNFOLLOW_AUTHOR](state, authorName) {
    const index = state.followedAuthors.findIndex(a => a.name === authorName);
    if (index > -1) {
      state.followedAuthors.splice(index, 1);
      const userId = (state.user && state.user.uid) || 'guest';
      localStorage.setItem(`followedAuthors_${userId}`, JSON.stringify(state.followedAuthors));
    }
  }
};

const getters = {
  userInfo : state => state.user,
  collectionBooks: state => state.collectionBooks,
  readingHistory: state => state.readingHistory,
  followedTags: state => state.followedTags,
  followedAuthors: state => state.followedAuthors
};
export default {
  state,
  getters,
  mutations
}

