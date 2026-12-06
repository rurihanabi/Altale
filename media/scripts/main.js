new Vue({
  el: '#app',
  data() {
    return {
      scrolled: false,
      showToc: false,
      showMenu: false,
    } 
  },
  computed: {
    text() {
      return encodeURIComponent(document.title) 
    },
    url() {
      return encodeURIComponent(window.location.href)
    }
  },
  mounted() {
    window.addEventListener('scroll', this.navOnScroll)
    this.buildToc()
  },
  methods: {
    oepnUrl(url) {
      window.open(url, '_blank')
    },
    navOnScroll() {
      if (window.scrollY > 20) {
        this.scrolled = true
      } else {
        this.scrolled = false
      }
    },
    backToUp() {
      window.scrollTo(0, 0)
    },
    // Gridea Pro 的 post.toc 目前为空，这里基于正文标题在客户端生成目录作为兜底
    buildToc() {
      const box = document.getElementById('js-toc')
      if (!box) return
      const headings = document.querySelectorAll('.markdown h1[id], .markdown h2[id], .markdown h3[id], .markdown h4[id]')
      if (!headings.length) {
        box.style.display = 'none'
        return
      }
      const list = document.createElement('ul')
      headings.forEach((h) => {
        const li = document.createElement('li')
        li.className = 'toc-level-' + h.tagName.toLowerCase()
        const a = document.createElement('a')
        a.href = '#' + h.id
        a.textContent = h.textContent
        a.addEventListener('click', function (e) {
          e.preventDefault()
          h.scrollIntoView({ behavior: 'smooth' })
        })
        li.appendChild(a)
        list.appendChild(li)
      })
      box.appendChild(list)
    },
    shareToTwitter() {
      window.open(`https://twitter.com/share?text=${this.text}&url=${this.url}`, '_blank', 'width=615,height=505')
    },
    shareToWeibo() {
      window.open(`https://service.weibo.com/share/share.php?title=${this.text}&url=${this.url}`, '_blank', 'width=615,height=505')
    },
    shareToTelegram() {
      window.open(`https://telegram.me/share/url?text=${this.text}&url=${this.url}`, '_blank', 'width=615,height=505')
    },
  },
})