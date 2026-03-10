// Pagination Module (Infinite Scroll)

const scrollSentinel = document.getElementById('scroll-sentinel');
const loadingIndicator = document.getElementById('loading-indicator');

let observer = null;
let onLoadMore = null;
let isLoading = false;

function setLoadMoreHandler(handler) {
  onLoadMore = handler;
}

function initPagination() {
  observer = new IntersectionObserver(
    (entries) => {
      const sentinel = entries[0];
      if (sentinel.isIntersecting && !isLoading && onLoadMore) {
        isLoading = true;
        showLoading(true);
        
        onLoadMore().finally(() => {
          isLoading = false;
          showLoading(false);
        });
      }
    },
    {
      root: null,
      rootMargin: '100px',
      threshold: 0
    }
  );

  observer.observe(scrollSentinel);
}

function showLoading(show) {
  if (show) {
    loadingIndicator.classList.remove('hidden');
  } else {
    loadingIndicator.classList.add('hidden');
  }
}

function disconnectObserver() {
  if (observer) {
    observer.disconnect();
  }
}

function reconnectObserver() {
  if (observer) {
    observer.observe(scrollSentinel);
  }
}

export { initPagination, setLoadMoreHandler, showLoading, disconnectObserver, reconnectObserver };
