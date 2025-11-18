const articles = [
  {
    id: 'auric-drape',
    title: 'Palais Layers: Real Paris Street Tailoring 2025',
    date: '2025-01-12',
    category: 'Clothing & Accessories',
    categories: ['Clothing & Accessories'],
    excerpt:
      'Street snaps outside Palais de Tokyo prove Toteme scarf coats, metallic bikers, and pleated skirts are the real uniform of AW25.',
    url: 'articles/artwear-capsule.html',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
    tags: ['modular', 'artisanal', 'sustainable']
  },
  {
    id: 'bio-glow',
    title: 'Bio-Glow Rituals: Health Intelligence for Skin',
    date: '2025-03-03',
    category: 'Health & Beauty',
    categories: ['Health & Beauty'],
    excerpt:
      'Sensorial skincare merges adaptogenic serums with guided breathing micro-practices to rebuild the skin barrier.',
    url: 'articles/bioglow-rituals.html',
    image:
      'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1200&q=80',
    tags: ['skincare', 'biotech', 'ritual']
  },
  {
    id: 'terrarium-living',
    title: 'Living Terrariums: Home & Garden on One Canvas',
    date: '2025-04-22',
    category: 'Home & Garden',
    categories: ['Home & Garden'],
    excerpt:
      'Mist-ready moss walls, micro-hydroponic rails, and sculptural planters bring garden respiration indoors.',
    url: 'articles/living-terrariums.html',
    image:
      'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=1200&q=80',
    tags: ['biophilic', 'hydroponic', 'decor']
  },
  {
    id: 'aurora-rails',
    title: 'Northern Reverie: Slow Rail Residences in Scandinavia',
    date: '2025-06-15',
    category: 'Travel & Accommodation',
    categories: ['Travel & Accommodation', 'Food & Beverage'],
    excerpt:
      'Vy’s Arctic Circle Night Train and Inlandsbanan charter now run as roaming residences with chef residencies and sauna layovers.',
    url: 'articles/aurora-rails.html',
    image:
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80',
    tags: ['slow travel', 'luxury rail', 'immersion']
  },
  {
    id: 'gilded-yield',
    title: 'Gilded Yield: Boutique Finance for Creative Households',
    date: '2025-08-02',
    category: 'Finance & Insurance',
    categories: ['Finance & Insurance'],
    excerpt:
      'Micro-insurance vaults, art-secured lines, and AI risk companions redefine how multi-hyphenate families insulate wealth.',
    url: 'articles/gilded-yield.html',
    image:
      'https://images.unsplash.com/photo-1488998527040-85054a85150e?auto=format&fit=crop&w=1200&q=80',
    tags: ['micro-insurance', 'fintech', 'family office']
  }
];

const products = [
  {
    name: 'Chromatic Drift Coat',
    category: 'Clothing & Accessories',
    description: 'Hand-painted satin shell with modular magnetic panels for instant silhouette shifts.',
    price: '$980',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    link: '#'
  },
  {
    name: 'LumenPulse Serum Kit',
    category: 'Health & Beauty',
    description: 'Tri-phase adaptogenic serum pods with guided breath cards for each application moment.',
    price: '$220',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
    link: '#'
  },
  {
    name: 'Terratek Halo Planter',
    category: 'Home & Garden',
    description: 'Self-watering planter with hidden mist halo lighting to mimic dawn humidity.',
    price: '$360',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
    link: '#'
  },
  {
    name: 'Aurora Rail Overnight',
    category: 'Travel & Accommodation',
    description: 'Two-night curated rail stay with analog journaling kit and cabin tasting menu.',
    price: '$1,450',
    image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80',
    link: '#'
  },
  {
    name: 'Vaulted Canvas Policy',
    category: 'Finance & Insurance',
    description: 'Modular insurance stack covering art, travel, and remote studio equipment.',
    price: 'Custom Quote',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
    link: '#'
  },
  {
    name: 'Nocturne Cold Brew Set',
    category: 'Food & Beverage',
    description: 'Slow-drip apparatus with smoked glass chambers and cacao cedar tasting journal.',
    price: '$185',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    link: '#'
  }
];

const perPage = 3;
let currentPage = 1;
let activeCategory = 'all';
let searchQuery = '';

const articleGrid = document.getElementById('articleGrid');
const paginationWrapper = document.getElementById('paginationControls');
const filterButtons = document.querySelectorAll('[data-category]');
const searchInput = document.getElementById('searchInput');
const productCapsuleArea = document.getElementById('homeProductCapsules');
const productGallery = document.getElementById('productGallery');

const formatDate = (isoDate) =>
  new Date(isoDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

function applyFilters() {
  return articles.filter((article) => {
    const articleCategories = article.categories || [article.category];
    const matchCategory = activeCategory === 'all' || articleCategories.includes(activeCategory);
    const matchQuery =
      article.title.toLowerCase().includes(searchQuery) ||
      article.excerpt.toLowerCase().includes(searchQuery) ||
      article.tags.some((tag) => tag.toLowerCase().includes(searchQuery));
    return matchCategory && matchQuery;
  });
}

function renderArticles() {
  if (!articleGrid) return;
  const filtered = applyFilters();
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  if (currentPage > totalPages) currentPage = totalPages;
  const start = (currentPage - 1) * perPage;
  const currentItems = filtered.slice(start, start + perPage);

  articleGrid.innerHTML = currentItems
    .map(
      (article) => `
        <article class="article-card">
          <figure>
            <img src="${article.image}" alt="${article.title}" loading="lazy" />
          </figure>
          <div class="content">
            <div class="meta">
              <span>${article.category}</span>
              <time datetime="${article.date}">${formatDate(article.date)}</time>
            </div>
            <div class="divider"></div>
            <h3>${article.title}</h3>
            <p class="excerpt">${article.excerpt}</p>
            <a class="cta" href="${article.url}">Explore</a>
          </div>
        </article>
      `
    )
    .join('');

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  if (!paginationWrapper) return;
  paginationWrapper.innerHTML = '';
  for (let i = 1; i <= totalPages; i++) {
    const button = document.createElement('button');
    button.textContent = i;
    button.classList.toggle('active', i === currentPage);
    button.addEventListener('click', () => {
      currentPage = i;
      renderArticles();
    });
    paginationWrapper.append(button);
  }
}

function initFilters() {
  if (!filterButtons.length) return;
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      currentPage = 1;
      renderArticles();
    });
  });
}

function initSearch() {
  if (!searchInput) return;
  searchInput.addEventListener('input', (event) => {
    searchQuery = event.target.value.trim().toLowerCase();
    currentPage = 1;
    renderArticles();
  });
}

function renderHomeProducts() {
  if (!productCapsuleArea) return;
  productCapsuleArea.innerHTML = products
    .slice(0, 3)
    .map(
      (product) => `
        <div class="product-frame">
          <span class="tag">${product.category}</span>
          <div class="frame-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
          </div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <span>${product.price}</span>
          <a class="learn-more" href="products.html">View Capsule</a>
        </div>
      `
    )
    .join('');
}

function renderProductGallery() {
  if (!productGallery) return;
  productGallery.innerHTML = products
    .map(
      (product) => `
        <div class="product-frame">
          <span class="tag">${product.category}</span>
          <div class="frame-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
          </div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <strong>${product.price}</strong>
          <a class="learn-more" href="${product.link}">Inquire</a>
        </div>
      `
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderArticles();
  initFilters();
  initSearch();
  renderHomeProducts();
  renderProductGallery();
});

