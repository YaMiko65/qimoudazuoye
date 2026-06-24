<template>
  <div class="stores-page">
    

    <div class="container-fluid py-4 my-3">
      <div class="row g-4 match-height-container">
        
        <div class="col-md-4 d-flex flex-column" style="max-height: 75vh;">
          <div class="card p-3 shadow-sm mb-3 border-0 bg-light">
            <h5 class="fw-bold mb-3" style="color: #004E9F;">
              <i class="fas fa-search-location me-2"></i>查找附近门店
            </h5>
            <div class="input-group">
              <input 
                v-model="searchQuery"
                type="text" 
                class="form-control" 
                placeholder="输入城市、门店名称或地址..."
                @keyup.enter="handleSearch"
              >
              <button class="btn btn-primary" @click="handleSearch">
                <i class="fas fa-search"></i> 搜索
              </button>
            </div>
          </div>

          <div class="store-list-wrapper flex-grow-1 overflow-auto pe-1">
            <div v-if="displayedStores.length === 0" class="text-center text-muted py-5">
              <i class="fas fa-store-slash fa-2x mb-2"></i>
              <p>没有找到相关门店</p>
            </div>
            
            <div 
              v-for="store in displayedStores" 
              :key="store.id"
              class="store-item p-3 mb-2 border rounded transition-all"
              :class="activeStoreId === store.id ? 'bg-primary text-white border-primary shadow' : 'bg-white text-dark'"
              @click="selectStore(store)"
            >
              <div class="d-flex justify-content-between align-items-start mb-2">
                <h6 class="fw-bold mb-0 flex-grow-1 pe-2" :class="activeStoreId === store.id ? 'text-white' : 'text-dark'">{{ store.name }}</h6>
                <span 
                  class="badge city-tag px-2 py-1 small"
                  :class="activeStoreId === store.id ? 'bg-light text-primary' : 'bg-secondary text-white'"
                >
                  {{ store.city }}
                </span>
              </div>
              <p class="mb-1 small" :class="activeStoreId === store.id ? 'text-white-50' : 'text-secondary'">
                <i class="fas fa-map-marker-alt me-2" :class="{'text-primary': activeStoreId !== store.id}"></i>
                {{ store.address }}
              </p>
              <p class="mb-0 small" :class="activeStoreId === store.id ? 'text-white-50' : 'text-secondary'">
                <i class="fas fa-phone me-2" :class="{'text-primary': activeStoreId !== store.id}"></i>
                {{ store.phone }}
              </p>
            </div>
          </div>
        </div>

        <div class="col-md-8">
          <div id="mapContainer" class="rounded shadow-sm border"></div>
        </div>

      </div>
    </div>

    <footer class="bg-dark text-light py-5 mt-5">
      <div class="container">
        <div class="row">
          <div class="col-md-6 mb-4">
            <h5 class="text-white fw-bold mb-3">GIANT BICYCLES</h5>
            <p class="text-secondary small">如果您对产品、保修或骑行活动有任何疑问，欢迎前往各大授权门店咨询，或通过服务支持页面与我们取得联系。</p>
          </div>
          <div class="col-md-2 mb-4">
            <h6 class="text-white fw-bold">车款探索</h6>
            <ul class="list-unstyled small text-secondary">
              <li class="mb-1"><router-link to="/bikes" class="text-secondary text-decoration-none">公路车</router-link></li>
              <li class="mb-1"><router-link to="/bikes" class="text-secondary text-decoration-none">山地车</router-link></li>
              <li class="mb-1"><router-link to="/bikes" class="text-secondary text-decoration-none">Gravel</router-link></li>
            </ul>
          </div>
          <div class="col-md-2 mb-4">
            <h6 class="text-white fw-bold">支持</h6>
            <ul class="list-unstyled small text-secondary">
              <li class="mb-1"><router-link to="/support" class="text-secondary text-decoration-none">车主手册</router-link></li>
              <li class="mb-1"><router-link to="/support" class="text-secondary text-decoration-none">保修政策</router-link></li>
            </ul>
          </div>
          <div class="col-md-2 mb-4">
            <h6 class="text-white fw-bold">关注我们</h6>
            <div class="fs-5 text-secondary">
              <a href="#" class="text-secondary me-3"><i class="fab fa-weixin"></i></a>
              <a href="#" class="text-secondary me-3"><i class="fab fa-weibo"></i></a>
              <a href="#" class="text-secondary"><i class="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>
        <div class="row mt-4 pt-4 border-top border-secondary">
          <div class="col-12 text-center small text-secondary">
            &copy; 2026 Giant Bicycles. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

const storesData = [
  { id: 1, city: "北京", name: "捷安特北京旗舰店", address: "北京市朝阳区建国路88号", phone: "010-12345678", lng: 116.473128, lat: 39.911145 },
  { id: 2, city: "上海", name: "捷安特上海浦东体验店", address: "上海市浦东新区世纪大道100号", phone: "021-87654321", lng: 121.473701, lat: 31.230416 },
  { id: 3, city: "广州", name: "捷安特广州天河精品店", address: "广州市天河区天河路228号", phone: "020-11223344", lng: 113.264434, lat: 23.129162 },
  { id: 4, city: "成都", name: "捷安特成都春熙路店", address: "成都市锦江区红星路三段1号", phone: "028-55667788", lng: 104.065735, lat: 30.659462 },
  { id: 5, city: "武汉", name: "捷安特武汉光谷概念店", address: "武汉市洪山区珞瑜路1037号", phone: "027-99887766", lng: 114.305339, lat: 30.593081 },
  { id: 6, city: "西安", name: "捷安特西安大雁塔店", address: "西安市雁塔区广场东路1号", phone: "029-44556677", lng: 108.940174, lat: 34.341561 }
];

const searchQuery = ref('');
const displayedStores = ref([...storesData]);
const activeStoreId = ref(null);

let map = null;
let markers = [];
let currentInfoWindow = null;

onMounted(() => {
  window._AMapSecurityConfig = {
    securityJsCode: 'ed1026ba6e87e4324576e111f4fa04cf', 
  };

  if (!window.AMap) {
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://webapi.amap.com/maps?v=2.0&key=afd98a7c0175a0adf01aee85b858d40b';
    script.onload = () => {
      initAMapInstance();
    };
    document.head.appendChild(script);
  } else {
    initAMapInstance();
  }
});

onBeforeUnmount(() => {
  if (map) map.destroy();
});

const initAMapInstance = () => {
  if (!window.AMap) return;

  map = new window.AMap.Map('mapContainer', {
    zoom: 11,
    center: [116.397428, 39.90923],
    viewMode: '2D'
  });

  map.on('complete', () => {
    updateMapMarkers();
  });
};

const handleSearch = () => {
  const query = searchQuery.value.trim().toLowerCase();
  if (!query) {
    displayedStores.value = [...storesData];
  } else {
    displayedStores.value = storesData.filter(store => 
      store.name.toLowerCase().includes(query) || 
      store.address.toLowerCase().includes(query) ||
      store.city.toLowerCase().includes(query)
    );
  }
  activeStoreId.value = null;
  if (currentInfoWindow) currentInfoWindow.close();
  updateMapMarkers();
};

const updateMapMarkers = () => {
  if (!map || !window.AMap) return;

  markers.forEach(m => m.instance.setMap(null));
  markers = [];

  displayedStores.value.forEach(store => {
    const markerInstance = new window.AMap.Marker({
      position: [store.lng, store.lat],
      title: store.name,
      map: map
    });

    markerInstance.on('click', () => {
      selectStore(store, markerInstance);
    });

    markers.push({ id: store.id, instance: markerInstance });
  });

  if (markers.length > 0) {
    map.setFitView(markers.map(m => m.instance));
  }
};

const selectStore = (store, markerInstance = null) => {
  activeStoreId.value = store.id;
  if (!map || !window.AMap) return;

  const targetMarker = markerInstance || markers.find(m => m.id === store.id)?.instance;
  map.setCenter([store.lng, store.lat]);
  if (!markerInstance) {
    map.setZoom(14);
  }
  openStoreInfoWindow(store, targetMarker);
};

const openStoreInfoWindow = (store, marker) => {
  if (currentInfoWindow) currentInfoWindow.close();

  currentInfoWindow = new window.AMap.InfoWindow({
    content: `
      <div style="padding: 5px; min-width: 200px; font-family: sans-serif;">
        <h6 style="font-weight: bold; color: #004E9F; margin-bottom: 6px; font-size: 14px;">${store.name}</h6>
        <p style="margin: 0 0 4px 0; font-size: 12px; color: #666;">
          <i class="fas fa-map-marker-alt" style="color:#004E9F; margin-right:4px;"></i>${store.address}
        </p>
        <p style="margin: 0; font-size: 12px; color: #666;">
          <i class="fas fa-phone" style="color:#004E9F; margin-right:4px;"></i>${store.phone}
        </p>
      </div>
    `,
    offset: new window.AMap.Pixel(0, -30)
  });

  if (marker) {
    currentInfoWindow.open(map, marker.getPosition());
  } else {
    currentInfoWindow.open(map, [store.lng, store.lat]);
  }
};
</script>

<style scoped>
/* ⬇️ 核心修复：内聚引入外部依赖 CSS 库 */
@import url("https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css");
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css");

/* 布局高度微调，确保左右两侧在桌面端完美等高对齐 */
.match-height-container {
  min-height: 75vh;
}

#mapContainer {
  width: 100%;
  height: 100%;
  min-height: 65vh; /* 确保地图在任何状态下都有保底高度撑开 */
}

@media (max-width: 767.98px) {
  #mapContainer {
    height: 400px !important;
    min-height: 400px;
  }
}

/* 隐藏滚动条样式但保持滚动功能 */
.store-list-wrapper::-webkit-scrollbar {
  width: 5px;
}
.store-list-wrapper::-webkit-scrollbar-thumb {
  background-color: #ccc;
  border-radius: 4px;
}

/* 列表悬停与过渡动画 */
.store-item {
  cursor: pointer;
  border-color: #e0e0e0 !important;
}
.store-item:hover {
  border-color: #004E9F !important;
  transform: translateX(2px);
}
.transition-all {
  transition: all 0.25s ease-in-out;
}

.city-tag {
  font-size: 0.75rem;
}

.navbar-brand {
  letter-spacing: -1px;
}
footer a:hover {
  color: #fff !important;
}
</style>