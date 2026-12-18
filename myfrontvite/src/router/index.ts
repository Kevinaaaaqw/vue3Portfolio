import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
import Article from '@/views/Article.vue'
import NotFoundPage from '@/views/forum/notFoundPage.vue'

// 論壇（/forum）與舊版待辦清單（/toDoList）需要後端，線上沒有資料，2026-12-18 拿掉路由；頁面程式仍保留
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'homePortfolioSelf',
      meta: { title: '履歷空間 - 首頁' },
      component: () => import('../views/portfolioSelf/index.vue')
    },
    {
      path: '/AboutMe',
      name: 'homePortfolioAboutMe',
      component: () => import('../views/portfolioSelf/aboutMe.vue')
    },
    {
      path: '/WorkExperience',
      name: 'homePortfolioWorkExperience',
      meta: { title: '履歷空間 - 工作與技能' },
      component: () => import('../views/portfolioSelf/workExperience.vue')
    },
    {
      path: '/projects',
      name: 'homeProjects',
      meta: { title: '履歷空間 - 作品介紹' },
      component: () => import('../views/portfolioSelf/projects.vue')
    },
    {
      path: '/Article/:page',
      name: 'Article',
      component: Article,
      children: [
        {
          path: ':title',
          name: 'Article',
          component: Article
        }
      ],
      props: (route) => {
        return {
          // 在這邊觸發 route 再用 props 結合到元件上
          page: route.params.page,
          title: route.params.title
        }
      }
    },
    {
      // path: "*",
      path: "/:catchAll(.*)",
      // App.vue 依路由名稱是否含 home 決定套用履歷版面，名稱不含 home 會整頁空白
      name: "homeNotFound",
      component: NotFoundPage,
      meta: {
        requiresAuth: false
      }
    },
    //作品集-->toDoList 執行清單
    {
      path: '/project2/MyTasks',
      name: 'toDoListMyTasks',
      meta: { title: '代辦事項 - 所有事項' },
      component: () => import('../views/toDoList/MyTasksView.vue')
    },
    {
      path: '/project2/InProgress',
      name: 'toDoListInProgress',
      meta: { title: '代辦事項 - 進行中' },
      component: () => import('../views/toDoList/InProgress.vue')
    },
    {
      path: '/project2/Completed',
      name: 'toDoListCompleted',
      meta: { title: '代辦事項 - 已完成' },
      component: () => import('../views/toDoList/CompletedViews.vue')
    },
    // 作品集 --> 電影清單
    {
      path: '/project3/search',
      name: 'project3Search',
      meta: { title: 'OMDb電影清單 - 搜尋' },
      component: () => import('../views/project3MovieSearch/search.vue')
    },
    {
      path: '/project3/list',
      name: 'project3List',
      meta: { title: 'OMDb電影清單 - 收藏清單' },
      component: () => import('../views/project3MovieSearch/movieList.vue')
    },
  ]
})

router.beforeEach((to) => {
  const { title } = to.meta;
  const defaultTitle = '履歷空間';
  // const defaultDescription = '';

  document.title = (title || defaultTitle) as string

  // const descriptionElement = document.querySelector('head meta[name="description"]')

  // descriptionElement.setAttribute('content', description || defaultDescription)
})
export default router
